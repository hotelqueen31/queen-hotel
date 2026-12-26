(function () {
    var me = document.currentScript;
    if (!me) return;
    var part = me.getAttribute('data-part') || 'header';

    /* ===== بيانات التواصل في مكان واحد =====
       غيّر القيم هنا فقط حين تتوفر الأرقام والصفحات الحقيقية، وتتحدث كل الروابط تلقائياً.
       الروابط كلها HTTPS/tel/mailto القياسية: الجوال يفتح التطبيق المثبت من نفسه، وإلا يفتح الصفحة. */
    var CONTACT = {
        phoneIntl: '+249310000000',          // بصيغة دولية بدون مسافات
        phoneDisplay: '+249 31 000 0000',    // الشكل الظاهر للمستخدم
        email: 'info@queenhotel.example',
        whatsapp: '249310000000',            // رقم واتساب بالصيغة الدولية بدون + أو مسافات
        whatsappText: 'السلام عليكم، أرغب في الاستفسار عن الحجز في فندق Queen.',
        facebook: 'QueenHotelPortSudan',     // اسم الصفحة (facebook.com/اسم-الصفحة)
        x: 'QueenHotelPS',                   // اسم الحساب بدون @
        messenger: 'QueenHotelPortSudan'     // اسم صفحة فيسبوك لرابط m.me
    };
    var TEL_URL = 'tel:' + CONTACT.phoneIntl;
    var MAIL_URL = 'mailto:' + CONTACT.email + '?subject=' + encodeURIComponent('استفسار - Queen Hotel');
    var WA_URL = 'https://wa.me/' + CONTACT.whatsapp + '?text=' + encodeURIComponent(CONTACT.whatsappText);
    var FB_URL = 'https://www.facebook.com/' + CONTACT.facebook;
    var X_URL = 'https://x.com/' + CONTACT.x;
    var MSG_URL = 'https://m.me/' + CONTACT.messenger;

    /* روابط التواصل داخل محتوى الصفحات: <a data-contact="tel|wa|mail">. تُملأ هنا من مكان واحد. */
    var CONTACT_LINKS = { tel: TEL_URL, wa: WA_URL, mail: MAIL_URL };
    window.fillContactLinks = function () {
        var els = document.querySelectorAll('a[data-contact]');
        for (var k = 0; k < els.length; k++) {
            var u = CONTACT_LINKS[els[k].getAttribute('data-contact')];
            if (!u) continue;
            els[k].setAttribute('href', u);
            if (/^https?:/.test(u)) { els[k].setAttribute('target', '_blank'); els[k].setAttribute('rel', 'noopener noreferrer'); }
        }
    };

    var HEADER = '<header class="site-header">' +
        '<div class="header-in">' +
            '<a class="logo" href="index.html" aria-label="Queen Hotel">' +
                '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v13L4 14zM13 6l7 8-7 2zM3 18h18l-3 3H6z"/></svg><span>Queen</span>' +
            '</a>' +
            '<nav class="main-nav" id="mainNav" aria-label="القائمة الرئيسية">' +
                '<a href="index.html" data-i18n="nav-home">الرئيسية</a>' +
                '<a href="about.html" data-i18n="nav-about">عن الفندق</a>' +
                '<a href="rooms-halls.html" data-i18n="nav-rooms">الغرف والقاعات</a>' +
                '<a href="facilities.html" data-i18n="nav-facilities">المرافق والخدمات</a>' +
                '<a href="policies.html" data-i18n="nav-policies">السياسات</a>' +
                '<a href="faq.html" data-i18n="nav-faq">الأسئلة الشائعة</a>' +
            '</nav>' +
            '<div class="header-actions"><a class="btn hdr-book" href="booking.html" data-i18n="nav-book">احجز الآن</a><button class="lang-btn lang-toggle" type="button" aria-label="Switch language / تغيير اللغة">EN</button></div>' +
            '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="mainNav" aria-label="القائمة">' +
                '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>' +
            '</button>' +
        '</div>' +
    '</header>';

    var FOOTER = '<footer class="site-footer" id="siteFooter">' +
        '<div class="foot-in">' +
            '<div class="footer-main">' +
                '<div class="footer-about">' +
                    '<div class="logo-text">' + '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v13L4 14zM13 6l7 8-7 2zM3 18h18l-3 3H6z"/></svg>' + '<span>Queen</span></div>' +
                    '<p data-i18n="footer-tagline">بوابتك إلى بورتسودان ونسائم البحر الأحمر.</p>' +
                '</div>' +
                '<div>' +
                    '<div class="footer-title" data-i18n="footer-contact">تواصل معنا</div>' +
                    '<address>' +
                        '<p><a href="' + TEL_URL + '" class="foot-contact-link" aria-label="اتصل بفندق Queen">' + CONTACT.phoneDisplay + '</a></p>' +
                        '<p><a href="' + MAIL_URL + '" class="foot-contact-link" aria-label="راسل فندق Queen بالبريد الإلكتروني">' + CONTACT.email + '</a></p>' +
                        '<p data-i18n="footer-address">بورتسودان، السودان</p>' +
                    '</address>' +
                    '<div class="footer-social-icons">' +
                        '<a href="' + WA_URL + '" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><svg viewBox="0 0 24 24"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2m5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.19-1.18-1.57-1.18-3s.75-2.13 1.01-2.42c.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.83 2.02.9 2.17.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.58.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.69-.17 1.37Z"/></svg></a>' +
                        '<a href="' + FB_URL + '" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02Z"/></svg></a>' +
                        '<a href="' + X_URL + '" target="_blank" rel="noopener noreferrer" aria-label="X / Twitter"><svg viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>' +
                        '<a href="' + MSG_URL + '" target="_blank" rel="noopener noreferrer" aria-label="Messenger"><svg viewBox="0 0 24 24"><path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.44 3.14 7.17.16.13.26.35.27.57l.05 1.78c.04.57.61.94 1.13.71l1.98-.87c.17-.08.36-.1.55-.06.91.25 1.87.38 2.88.38 5.64 0 10-4.13 10-9.7C22 6.13 17.64 2 12 2zm6 7.46-2.93 4.67c-.47.73-1.47.92-2.17.4l-2.33-1.75a.6.6 0 0 0-.72 0l-3.15 2.4c-.42.32-.97-.18-.69-.63l2.93-4.67c.47-.73 1.47-.92 2.17-.4l2.33 1.75a.6.6 0 0 0 .72 0l3.15-2.4c.42-.32.97.18.69.63z"/></svg></a>' +
                    '</div>' +
                '</div>' +
                '<div class="footer-links" id="footerLinks">' +
                    '<div class="footer-title" data-i18n="footer-links-title">روابط سريعة</div>' +
                    '<a href="index.html" data-i18n="nav-home">الرئيسية</a>' +
                    '<a href="about.html" data-i18n="nav-about">عن الفندق</a>' +
                    '<a href="rooms-halls.html" data-i18n="nav-rooms">الغرف والقاعات</a>' +
                    '<a href="facilities.html" data-i18n="nav-facilities">المرافق والخدمات</a>' +
                    '<a href="policies.html" data-i18n="nav-policies">السياسات</a>' +
                    '<a href="faq.html" data-i18n="nav-faq">الأسئلة الشائعة</a>' +
                    '<a href="careers.html" data-i18n="nav-careers">التوظيف</a>' +
                '</div>' +
            '</div>' +
            '<div class="copy"><span>© 2026 Queen Hotel · <span data-i18n="footer-demo">نسخة تجريبية لفندق افتراضي</span></span><a class="legal-link" href="privacy.html" data-i18n="footer-privacy">سياسة الخصوصية</a></div>' +
        '</div>' +
    '</footer>' +
    '<button class="back-top" id="backTop" type="button" aria-label="العودة للأعلى">↑</button>';

    /* ===== اللغة المحفوظة =====
       إن كان الزائر اختار الإنجليزية سابقاً نضبط اللغة والاتجاه قبل أول رسم ونُخفي الصفحة لحظة قصيرة
       حتى تكتمل الترجمة (main.js)، فلا يرى وميض العربية ولا قفزة الاتجاه. صمام أمان: 1.5 ثانية. */
    if (part === 'header') {
        try {
            var rootEl = document.documentElement;
            if (localStorage.getItem('qh-lang') === 'en') {
                rootEl.lang = 'en'; rootEl.dir = 'ltr';
                rootEl.classList.add('i18n-pending');
                setTimeout(function () { rootEl.classList.remove('i18n-pending'); }, 1500);
            }
        } catch (err) { /* بلا إخفاء، والصفحة سليمة */ }
    }

    var html = part === 'footer' ? FOOTER : HEADER;
    me.insertAdjacentHTML('beforebegin', html);

    function norm(h) {
        return (h || '').toLowerCase().split('#')[0].split('?')[0].replace(/\.html?$/, '') || 'index';
    }
    var page = norm(location.pathname.split('/').pop());

    if (part === 'header') {
        /* ربط زر القائمة فور إضافة الهيدر، دون انتظار main.js */
        var btn = document.querySelector('.menu-btn'), nav = document.querySelector('.main-nav');
        if (btn && nav) {
            btn.addEventListener('click', function () {
                btn.setAttribute('aria-expanded', String(nav.classList.toggle('open')));
            });
            nav.addEventListener('click', function (e) {
                if (!e.target.closest('a')) return;
                nav.classList.remove('open');
                btn.setAttribute('aria-expanded', 'false');
            });
        }

        var links = document.querySelectorAll('.main-nav a');
        for (var i = 0; i < links.length; i++) {
            if (norm(links[i].getAttribute('href')) === page) {
                links[i].setAttribute('aria-current', 'page');
            }
        }
    }

    if (part === 'footer') {
        window.fillContactLinks();
        var footLinks = document.querySelectorAll('.footer-links a');
        for (var j = 0; j < footLinks.length; j++) {
            if (norm(footLinks[j].getAttribute('href')) === page) footLinks[j].setAttribute('aria-current', 'page');
        }

        // روابط التواصل تستخدم HTTPS الرسمي (Universal/App Links).
        // إذا كان التطبيق يدعم نطاق المنصة ومثبتاً، قد يفتحه النظام؛ وإلا تبقى الصفحة الرسمية هي المسار الاحتياطي.
        // لا نمنع السلوك الافتراضي ولا نستعمل مخططات تطبيقات مخصصة أو window.open مؤجلاً.
    }
})();

/* ===== سفينة التنقل: ثانية واحدة عند الوصول من صفحة داخلية، بلا تأخير للرابط وبلا حجب للمس ===== */
(function () {
    if (window.qhFx) return;
    window.qhFx = true;
    var arrived = false;
    try {
        arrived = !!sessionStorage.getItem('qh-nav');
        sessionStorage.removeItem('qh-nav');
        sessionStorage.setItem('qh-seen', '1');
    } catch (e) {}
    if (arrived && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        var box = document.createElement('div');
        box.className = 'qh-flash';
        box.setAttribute('aria-hidden', 'true');
        box.innerHTML = '<style>.qh-flash{position:fixed;inset:0;z-index:410;display:grid;place-items:center;background:#0F1E2E;pointer-events:none;animation:qhFlash 1s ease both}' +
            '.qh-flash svg{width:76px;height:76px;fill:#C4633A;animation:qhFlashShip 1s ease both}' +
            '@keyframes qhFlash{0%,70%{opacity:1}100%{opacity:0;visibility:hidden}}' +
            '@keyframes qhFlashShip{0%{opacity:0;transform:translateY(10px) scale(.85)}35%,65%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-8px)}}</style>' +
            '<svg viewBox="0 0 24 24"><path d="M12 3v13L4 14zM13 6l7 8-7 2zM3 18h18l-3 3H6z"/></svg>';
        document.documentElement.appendChild(box);
        setTimeout(function () { box.remove(); }, 1050);
    }
    document.addEventListener('click', function (e) {
        var a = e.target.closest && e.target.closest('a[href]');
        if (!a || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || a.target === '_blank') return;
        if (a.protocol !== location.protocol || a.host !== location.host || a.pathname === location.pathname) return;
        try { sessionStorage.setItem('qh-nav', '1'); } catch (err) {}
    });
})();
