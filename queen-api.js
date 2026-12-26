/* =============================================================================
   queen-api.js — ربط صفحة الحجز بخادم Google Apps Script
   -----------------------------------------------------------------------------
   كيف تستخدمينه في booking.html (4 تعديلات صغيرة):

   1) احذفي كتلة  const BookingAPI = (() => { ... })();  الموجودة داخل الصفحة،
      وأضيفي قبل سكربت الصفحة مباشرة:
          <script src="queen-api.js"></script>

   2) في معالج الإرسال (stage.addEventListener('submit', ...)) مرّري S واحمي من الأخطاء:
          try {
            if (isRoom()) { S.lockEnds = (await BookingAPI.lock(S)).lock_expires_at; go(2); }
            else { S.ref = (await BookingAPI.submit(S)).reference_code; go(3); }
          } catch (err) { await onBookingError(err); }

   3) في معالج زر التأكيد (confirmBtn):
          try { S.ref = (await BookingAPI.submit(S)).reference_code; go(3); }
          catch (err) { e.target.disabled = false; await onBookingError(err); }

   4) أضيفي هذه الدالة في الصفحة (تعرض الخطأ وتحدّث التوفر):
          async function onBookingError(err) {
            const code = err && err.code;
            if (code === 'unavailable') { alert(t(isRoom() ? 'roomNo' : 'hallNo')); await refreshAvail(); go(1); }
            else if (code === 'expired') { alert('انتهت مهلة القفل، أعيدي المحاولة.'); go(1); }
            else { alert('تعذّر الاتصال بالخادم. تحقق من الإنترنت وحاول مجدداً.'); }
          }

   بعد نشر السكربت: ضعي الرابط المنتهي بـ /exec في QUEEN_API_URL.
   ولو تُرك فارغاً تعمل الصفحة بوضع تجريبي (بيانات وهمية) كما كانت.
   ============================================================================= */

const QUEEN_API_URL = 'https://script.google.com/macros/s/AKfycbz8AOTQqpH0_Sh-1mEqAe0lu8yyYy1860wbCTPq7DgtNOrSseCeYGSKoAJ2Q8P3dxkO/exec'

const BookingAPI = (() => {
  const TIMEOUT_MS = 60000;
  const demo = !QUEEN_API_URL;

  const addDays = (iso, n) => {
    const [y, m, d] = iso.split('-').map(Number);
    const t = new Date(y, m - 1, d + n);
    return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
  };
  const nightsBetween = (from, to) => {
    const a = from.split('-').map(Number), b = to.split('-').map(Number);
    return Math.round((Date.UTC(b[0], b[1] - 1, b[2]) - Date.UTC(a[0], a[1] - 1, a[2])) / 86400000);
  };

  /* ---------- طلبات الشبكة ---------- */
  async function request(url, options) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(url, Object.assign({ signal: ctrl.signal }, options));
      const data = await res.json();
      if (!data || data.ok !== true) {
        const err = new Error((data && data.error) || 'server_error');
        err.code = (data && data.error) || 'server_error';
        throw err;
      }
      return data;
    } catch (e) {
      if (e.code) throw e;
      const err = new Error('network');
      err.code = 'network';
      throw err;
    } finally {
      clearTimeout(timer);
    }
  }
  const get = params => {
    const url = QUEEN_API_URL + '?' + new URLSearchParams(params);
    return request(url).catch(e => { if (e.code !== 'network') throw e; return request(url); });
  };
  /* لا نضع Content-Type: نترك text/plain الافتراضي حتى لا يطلب المتصفح preflight (غير مدعوم في Apps Script) */
  const post = body => request(QUEEN_API_URL, { method: 'POST', body: JSON.stringify(body) });

  const guestOf = S => ({ name: S.form.name, phone: S.form.phone, email: S.form.email, notes: S.form.notes });

  /* ---------- النسخة الحقيقية ---------- */
  const live = {
    addDays,
    async roomFree(type, from, nights) {
      const r = await get({ action: 'rooms', type, from, nights });
      return { free: r.free, total: r.total };
    },
    async hallBooked(hall, date) {
      return (await get({ action: 'hall', hall, date })).booked;
    },
    async lock(S) {
      const r = await post({ action: 'lock', unit: 'room', id: S.id, from: S.checkIn, to: S.checkOut, guests: S.guests });
      S.lockRef = r.reference_code;
      return { lock_expires_at: r.lock_expires_at, reference_code: r.reference_code };
    },
    async submit(S) {
      if (S.unit === 'hall') {
        const r = await post({ action: 'submit', unit: 'hall', id: S.id, date: S.date, guests: S.guests, layout: S.layout, guest: guestOf(S) });
        return { reference_code: r.reference_code };
      }
      const r = await post({ action: 'submit', unit: 'room', reference_code: S.lockRef, guest: guestOf(S), payment_method: S.pay });
      return { reference_code: r.reference_code };
    },
    /* اختياري: استدعيها عند زر "رجوع" لتحرير القفل فوراً */
    async release(S) {
      if (!S.lockRef) return;
      try { await post({ action: 'release', reference_code: S.lockRef }); } catch (e) { /* القفل سينتهي وحده */ }
      S.lockRef = '';
    }
  };

  /* ---------- النسخة التجريبية (بدون خادم) ---------- */
  const rnd = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967295; };
  const weekend = iso => { const [y, m, d] = iso.split('-').map(Number); const w = new Date(y, m - 1, d).getDay(); return w === 5 || w === 6; };
  const mock = {
    addDays,
    async roomFree(type, from, nights) {
      const total = UNITS.room[type].count; let min = total;
      for (let i = 0; i < nights; i++) {
        const date = addDays(from, i);
        const free = Math.max(0, total - Math.round(rnd(type + date) * total * (weekend(date) ? 1.2 : 0.85)));
        min = Math.min(min, free);
      }
      return { free: min, total };
    },
    async hallBooked(hall, date) { return rnd(hall + date) < (weekend(date) ? 0.55 : 0.2); },
    async lock() { return { lock_expires_at: Date.now() + (typeof LOCK_MINUTES === 'number' ? LOCK_MINUTES : 15) * 60000 }; },
    async submit() { const n = String(Math.floor(100 + Math.random() * 900)).padStart(5, '0'); return { reference_code: `QN-${new Date().getFullYear()}-${n}` }; },
    async release() {}
  };

  return demo ? mock : live;
})();
