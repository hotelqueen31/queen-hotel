document.addEventListener("DOMContentLoaded", () => {
  const previewData = [
    { image: "reception.jpg", title: "الاستقبال" },
    { image: "lobby.jpg", title: "البهو" },
    { image: "room.jpg", title: "الغرف" },
    { image: "sea-view.jpg", title: "إطلالة البحر" }
  ];

  const preview = document.getElementById("queenPreview");
  const openButton = document.getElementById("open-hotel-preview");
  const closeButton = document.getElementById("closePreview");
  const backdrop = document.getElementById("previewBackdrop");

  const image = document.getElementById("previewImage");
  const title = document.getElementById("previewTitle");
  const number = document.getElementById("previewNumber");
  const dots = document.getElementById("previewDots");

  const next = document.getElementById("previewNext");
  const prev = document.getElementById("previewPrev");

  if (preview && openButton && closeButton && backdrop && image && title && number && dots && next && prev) {
    let current = 0;

    function render() {
      const item = previewData[current];
      image.style.opacity = "0";

      setTimeout(() => {
        image.src = item.image;
        image.alt = item.title;
        title.textContent = item.title;
        number.textContent = `0${current + 1} / 0${previewData.length}`;
        image.style.opacity = "1";
      }, 180);

      dots.replaceChildren();

      previewData.forEach((slide, index) => {
        const dot = document.createElement("button");
        dot.className = "preview-dot";
        dot.type = "button";
        dot.setAttribute("aria-label", slide.title);
        if (index === current) dot.classList.add("active");
        dot.addEventListener("click", () => {
          current = index;
          render();
        });
        dots.appendChild(dot);
      });
    }

    openButton.addEventListener("click", (e) => {
      e.preventDefault();
      current = 0;
      render();
      preview.classList.add("active");
      document.body.style.overflow = "hidden";
    });

    const closePrev = () => {
      preview.classList.remove("active");
      document.body.style.overflow = "";
    };

    closeButton.addEventListener("click", closePrev);
    backdrop.addEventListener("click", closePrev);

    next.addEventListener("click", () => {
      current = (current + 1) % previewData.length;
      render();
    });

    prev.addEventListener("click", () => {
      current = (current - 1 + previewData.length) % previewData.length;
      render();
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && preview.classList.contains("active")) {
        closePrev();
      }
    });
  }
});

/* ===== نظام الترجمات الموحد ===== */
const translations = {
    ar: {
        'nav-home': 'الرئيسية',
        'nav-about': 'عن الفندق',
        'nav-rooms': 'الغرف والقاعات',
        'nav-facilities': 'المرافق والخدمات',
        'nav-policies': 'السياسات',
        'nav-faq': 'الأسئلة الشائعة',
        'nav-careers': 'التوظيف',
        'hero-title': 'بوابتك إلى بورتسودان',
        'hero-text': 'فندق Queen يجمع بين عبق التاريخ ونسائم البحر الأحمر.',
        'btn-book': 'استكشف الغرف والقاعات',
        'btn-story': 'اعرف قصتنا',
        'hero-note': 'ضيافة تنتمي إلى روح المدينة والبحر.',
        'window-caption': 'حكاية تبدأ من البحر',
        'scroll-text': 'اكتشف Queen',
        'about-title': 'عن فندق Queen',
        'about-text': 'فندق Queen هو بوابتكم إلى بورتسودان، مدينة الميناء التي تجمع بين عبق التاريخ ونسائم البحر الأحمر. نقدم إقامة تليق بضيوفنا من رجال الأعمال والعائلات، في مكان يجمع الراحة والموقع المتميز.',
        'read-more': 'اكتشف قصة الفندق',
        'discover-title': 'اكتشف تجربة Queen',
        'discover-text': 'ابدأ رحلتك بالتعرّف على خيارات الإقامة والمرافق التي يقدمها الفندق.',
        'rooms-title': 'الغرف والقاعات',
        'rooms-text': 'تعرّف على خيارات الإقامة والمساحات المتاحة للمناسبات والاجتماعات.',
        'rooms-link': 'استكشف الغرف والقاعات',
        'facilities-title': 'المرافق والخدمات',
        'facilities-text': 'تعرّف على مرافق الفندق والخدمات المتاحة لتجربة إقامة مريحة.',
        'facilities-link': 'اكتشف المرافق والخدمات',
        'closing-title': 'كل ميناء له حكاية، وهذه حكايتنا',
        'closing-text': 'هذه لمحة فقط... والقصة أعمق.',
        'closing-button': 'اعرف القصة كاملة',
        'stat-types': 'أنواع غرف',
        'stat-total': 'غرفة إجمالاً',
        'stat-airport': 'دقيقة من المطار',
        'types-title': 'أنواع الغرف',
        'types-sub': 'من 18 م² إلى 48 م²، وكل نوع أرحب من الذي قبله.',
        'types-link': 'شاهد كل الغرف والتفاصيل',
        'rt-single': 'غرفة مفردة',
        'rt-single-meta': '10 غرف · 18 م²',
        'rt-double': 'غرفة مزدوجة',
        'rt-double-meta': '14 غرفة · 24 م²',
        'rt-twin': 'غرفة توأم',
        'rt-twin-meta': '8 غرف · 26 م²',
        'rt-family': 'غرفة عائلية',
        'rt-family-meta': '5 غرف · 34 م²',
        'rt-suite': 'جناح',
        'rt-suite-meta': '3 أجنحة · 48 م²',
        'map-title': 'موقعنا',
        'location-text': 'بورتسودان، السودان — على ساحل البحر الأحمر.',
        'footer-tagline': 'بوابتك إلى بورتسودان ونسائم البحر الأحمر.',
        'footer-contact': 'تواصل معنا',
        'footer-address': 'بورتسودان، السودان',
        'footer-links-title': 'روابط سريعة',

        /* ترجمات صفحة المرافق والخدمات */
        'fac-eyebrow': 'FACILITIES & SERVICES',
        'fac-title': 'المرافق والخدمات',
        'srv-section-title': 'خدمات تضمن راحتك',
        'srv-section-desc': 'تفاصيل صغيرة نهتم بها يومياً لتكون إقامتك سلسة بلا أي عناء.'
    },
    en: {
        'nav-home': 'Home',
        'nav-about': 'About',
        'nav-rooms': 'Rooms & Halls',
        'nav-facilities': 'Facilities & Services',
        'nav-policies': 'Policies',
        'nav-faq': 'FAQ',
        'nav-careers': 'Careers',
        'hero-title': 'Your Gateway to Port Sudan',
        'hero-text': 'Queen Hotel blends rich history with the breezes of the Red Sea.',
        'btn-book': 'Explore Rooms & Halls',
        'btn-story': 'Our Story',
        'hero-note': 'Hospitality inspired by the city and the sea.',
        'window-caption': 'A story begins at sea',
        'scroll-text': 'Discover Queen',
        'about-title': 'About Queen Hotel',
        'about-text': 'Queen Hotel is your gateway to Port Sudan, a port city that blends rich history with Red Sea breezes. We offer a stay worthy of our guests, from business travelers to families, in a place that combines comfort and an excellent location.',
        'read-more': 'Discover the hotel story',
        'discover-title': 'Discover the Queen Experience',
        'discover-text': 'Start exploring the accommodation options and facilities offered by the hotel.',
        'rooms-title': 'Rooms & Halls',
        'rooms-text': 'Explore accommodation options and spaces available for events and meetings.',
        'rooms-link': 'Explore Rooms & Halls',
        'facilities-title': 'Facilities & Services',
        'facilities-text': 'Discover the hotel facilities and services available for a comfortable stay.',
        'facilities-link': 'Explore Facilities',
        'closing-title': 'Every port has a story, and this is ours',
        'closing-text': 'This is just a glimpse... the story runs deeper.',
        'closing-button': 'Read the full story',
        'stat-types': 'Room types',
        'stat-total': 'Rooms in total',
        'stat-airport': 'Minutes from the airport',
        'types-title': 'Room Types',
        'types-sub': 'From 18 m² to 48 m², each type more spacious than the last.',
        'types-link': 'See all rooms and details',
        'rt-single': 'Single Room',
        'rt-single-meta': '10 rooms · 18 m²',
        'rt-double': 'Double Room',
        'rt-double-meta': '14 rooms · 24 m²',
        'rt-twin': 'Twin Room',
        'rt-twin-meta': '8 rooms · 26 m²',
        'rt-family': 'Family Room',
        'rt-family-meta': '5 rooms · 34 m²',
        'rt-suite': 'Suite',
        'rt-suite-meta': '3 suites · 48 m²',
        'map-title': 'Our Location',
        'location-text': 'Port Sudan, Sudan — on the Red Sea coast.',
        'footer-tagline': 'Your gateway to Port Sudan and the Red Sea.',
        'footer-contact': 'Contact Us',
        'footer-address': 'Port Sudan, Sudan',
        'footer-links-title': 'Quick Links',
        'footer-demo': 'Demo site for a fictional hotel',

        /* Facilities page translations */
        'fac-eyebrow': 'FACILITIES & SERVICES',
        'fac-title': 'Facilities & Services',
        'fac-intro': 'Everything you need for a comfortable and complete stay in one place.',
        'srv-section-title': 'Services to Ensure Your Comfort',
        'srv-section-desc': 'Small details we care about daily to make your stay smooth and effortless.'
    }
};

/* ===== ترجمات إنجليزية لصفحات المرافق والأسئلة الشائعة والسياسات =====
   النص العربي يُؤخذ تلقائياً من الصفحة نفسها (انظر setLanguage)، لذلك نضيف الإنجليزية فقط. */
Object.assign(translations.en, {"pri-eyebrow": "PRIVACY POLICY", "pri-title": "Privacy Policy", "pri-updated": "Last updated: 22 December 2026", "pri-intro": "We respect your privacy and are committed to protecting the personal data you share with us while browsing this website or making a booking.", "pri-demo": "This is a demo website for a fictional hotel. This policy describes how data will be handled once the hotel is operating for real; no data is actually sent at this time.", "pri-note": "This text is a draft and should be reviewed by a legal adviser before real use.", "pri-s1": "Data we collect", "pri-1-1": "<strong>Contact details:</strong> name, phone number and email.", "pri-1-2": "<strong>Booking details:</strong> arrival and departure dates, room type, number of guests and any notes you add.", "pri-1-3": "<strong>Job applications:</strong> name, email and CV when you apply through the Careers page.", "pri-1-4": "<strong>Technical data:</strong> what a browser normally sends to any website, such as network address, browser type and device.", "pri-1-5": "<strong>ID documents:</strong> not requested through the website, only on arrival at the hotel under local regulations.", "pri-s2": "How we use your data", "pri-2-1": "We use your data to confirm and manage your booking, contact you about it, answer your enquiries, review job applications, and comply with hospitality regulations.", "pri-s3": "Payment", "pri-3-1": "The website does not ask for card numbers or bank account details. Accepted payment methods are cash on arrival or the Bankak and Fawry apps; payment happens inside those apps, not on this website.", "pri-s4": "Sharing data", "pri-4-1": "We do not sell or rent your data.", "pri-4-2": "When the site goes live, booking data may be processed by booking-management and hosting providers, solely to manage bookings.", "pri-4-3": "We may disclose guest data to official authorities where the law requires it.", "pri-4-4": "The site loads maps and fonts from Google, which may receive technical data about your visit.", "pri-s5": "Storage in your browser", "pri-5-1": "We store only your chosen language in your browser. We use no advertising files or tracking tools.", "pri-s6": "Security and retention", "pri-6-1": "We take reasonable measures to protect your data from unauthorised access, and keep it for as long as needed to manage the booking and meet legal obligations.", "pri-s7": "Your rights", "pri-7-1": "You may ask to see, correct or delete your data unless a legal obligation prevents it. Contact us using the details in section 10.", "pri-s8": "Children", "pri-8-1": "The site is intended for adults, and we do not knowingly collect data from anyone under 18.", "pri-s9": "Changes to this policy", "pri-9-1": "We may update this policy from time to time; the last-updated date appears at the top of the page.", "pri-s10": "Contact us", "pri-10-1": "<strong>Email:</strong> info@queenhotel.example", "pri-10-2": "<strong>Phone:</strong> +249 31 000 0000", "pri-10-3": "<strong>Address:</strong> Port Sudan, Sudan",'footer-privacy':'Privacy Policy','pol-nav-6':'Privacy policy',
    /* Facilities */
    'fac-meta-description': "Explore Queen Hotel's facilities and services in Port Sudan: restaurant, outdoor garden, playground and complete hotel services.",
    'fac-document-title': 'Facilities & Services | Queen Hotel',
    'fac-alt-dining': "A carefully set dining table at Queen Hotel's restaurant",
    'fac-alt-garden': 'The peaceful outdoor garden at Queen Hotel',
    'fac-alt-play': 'The playground and open space at Queen Hotel',
    'fac-alt-lobby': 'The reception lobby at Queen Hotel',
    'fac-tag-dining': 'Hospitality & Taste',
    'fac-title-dining': 'Restaurant & Café',
    'fac-desc-dining': 'Authentic local flavours and fresh seafood in a calm setting, with a menu for every taste.',
    'fac-dining-1': 'Varied morning breakfast',
    'fac-dining-2': 'Seafood and international dishes',
    'fac-dining-3': 'Room service',
    'fac-tag-garden': 'Calm & Relaxation',
    'fac-title-garden': 'Outdoor Garden',
    'fac-desc-garden': 'A quiet open-air green space, ideal for evening coffee or a relaxed break.',
    'fac-garden-1': 'Comfortable outdoor seating',
    'fac-garden-2': 'Soft evening lighting',
    'fac-garden-3': 'Family-friendly',
    'fac-tag-play': 'Activity & Vitality',
    'fac-title-play': 'Playground & Open Space',
    'fac-desc-play': 'An equipped playground and safe open space for light sports and good times for guests and families.',
    'fac-play-1': 'Equipped, safe surface',
    'fac-play-2': 'Full night lighting',
    'fac-tag-lobby': 'Always Welcoming',
    'fac-title-lobby': 'Inside the Hotel',
    'fac-desc-lobby': 'An elegant frontage and a spacious lobby that welcome you warmly from the first moment, with a team ready to ease your procedures.',
    'fac-lobby-1': '24-hour reception',
    'fac-lobby-2': 'Comfortable waiting areas',
    'srv-wifi-title': 'Fast Wireless Internet',
    'srv-wifi-desc': 'Free, stable Wi-Fi coverage in all rooms, halls and public areas.',
    'srv-parking-title': 'Secure Parking',
    'srv-parking-desc': 'Private, secured parking for guests and hall attendees throughout their stay.',
    'srv-security-title': '24/7 Security',
    'srv-security-desc': 'Continuous surveillance and guarding for the highest level of safety and privacy.',
    'srv-laundry-title': 'Laundry & Cleaning',
    'srv-laundry-desc': 'Daily housekeeping plus fast, careful laundry and pressing of clothes.',
    'srv-power-title': 'Continuous Power & Cooling',
    'srv-power-desc': 'Central air conditioning and backup generators for uninterrupted, cool comfort.',
    'srv-reception-title': 'Reception & Guest Service',
    'srv-reception-desc': 'A helpful team ready to assist with bookings and transport at any time.',
    'fac-closing-eyebrow': 'EXPERIENCE QUEEN',
    'fac-closing-title': 'Enjoy a complete stay',
    'fac-closing-text': 'Choose your room and leave the rest to us.',
    'fac-book': 'Book your stay now',

    /* FAQ */
    'faq-meta-description': 'Frequently asked questions about booking, payment, cancellation and check-in times at Queen Hotel.',
    'faq-document-title': 'FAQ | Queen Hotel',
    'faq-title': 'Frequently Asked Questions',
    'faq-intro': 'Quick answers about booking, payment, cancellation and check-in times.',
    'faq-q1': 'How can I book?',
    'faq-a1': 'You can book directly from the <a href="rooms-halls.html">Rooms &amp; Halls</a> page by choosing the type and date, then completing payment or confirming the booking depending on the unit type.',
    'faq-q2': 'What payment methods are available?',
    'faq-a2': 'We accept Visa, Bankak and Fawry, as well as payment on arrival at the hotel.',
    'faq-q3': 'What is the cancellation policy?',
    'faq-a3': 'Cancellation is free up to 48 hours before arrival; after that the first night is charged. See the <a href="policies.html#pol-cancel">full policies</a> for details.',
    'faq-q4': 'When can I check in and check out?',
    'faq-a4': 'Check-in is from 2:00 PM and check-out is until 12:00 PM.',
    'faq-q5': 'Can I book a meeting or event hall?',
    'faq-a5': 'Yes, through a preliminary booking request on the website; the hotel will contact you within 24 hours to confirm the details.',
    'faq-q6': 'Is airport transfer available?',
    'faq-a6': 'A hotel airport transfer is not currently available, but the hotel is about 20 minutes from the airport. You can ask us about the best way to get here through our <a href="#siteFooter">contact details</a>.',
    'faq-q7': 'How do I apply for a job at the hotel?',
    'faq-a7': 'Through the <a href="careers.html">Careers</a> page, by filling in the short form and attaching your CV.',
    'faq-note': 'Did not find your answer? <a href="#siteFooter">Our contact details are at the bottom of the page.</a>',

    /* Careers */
    'job-meta-description': 'Join the Queen Hotel team in Port Sudan: send your CV and we will contact you when a suitable opportunity arises.',
    'job-document-title': 'Careers | Queen Hotel',
    'job-title': 'Careers',
    'job-intro': 'We are always looking for talent to join the Queen Hotel team. If you are interested in joining us, we would be glad to receive your CV, and we will contact you when a suitable opportunity arises.',
    'job-form-title': 'Submit your CV',
    'job-form-sub': 'A simple form, and your CV goes to hotel management.',
    'job-name': 'Full name',
    'job-email': 'Email address',
    'job-cv': 'CV',
    'job-drop-title': 'Choose your CV file',
    'job-drop-hint': 'PDF or Word, up to 5 MB',
    'job-choose': 'Choose file',
    'job-remove': 'Remove',
    'job-submit': 'Send application',
    'job-done-title': 'Your application has been received',
    'job-done-text': 'Thank you for your interest in joining the Queen Hotel team. We will contact you when a suitable opportunity arises.',
    'job-home': 'Back to home',
    'job-again': 'Send another application',
    'job-steps-title': 'How does it work?',
    'job-step-1': 'Enter your full name and email address.',
    'job-step-2': 'Attach your CV as a PDF or Word file.',
    'job-step-3': 'We contact you by email when a suitable opportunity arises.',
    'job-note': 'Make sure your email address is correct, as it is our only way to reach you.',
    'job-demo': 'Demo version: your application is not actually sent at this time.',

    /* Policies */
    'pol-eyebrow': 'HOTEL POLICIES',
    'pol-meta-description': 'Hotel policies and general terms of stay and booking at Queen Hotel, Port Sudan.',
    'pol-document-title': 'Policies & Terms | Queen Hotel',
    'pol-title': 'Hotel Policies & Terms of Stay',
    'pol-intro': 'Clear procedures for your comfort and safety, in line with local regulations.',
    'pol-checkin-label': 'Check-in',
    'pol-checkin-time': 'From 2:00 PM',
    'pol-checkout-label': 'Check-out',
    'pol-checkout-time': 'Until 12:00 PM',
    'pol-docs-label': 'Required documents',
    'pol-docs-value': 'A valid ID',
    'pol-sec-1': 'Check-in Procedures & Local Regulations',
    'pol-li-1-1': '<strong>Proof of identity:</strong> In line with local hospitality and security regulations in Sudan, all guests must present a national ID or a valid passport at check-in.',
    'pol-li-1-2': '<strong>Family registration:</strong> Married guests are asked to provide a marriage certificate or family book, in compliance with the regulations in force.',
    'pol-li-1-3': '<strong>Early check-in and late check-out:</strong> These are subject to room availability, and additional fees may apply depending on the length of the extension.',
    'pol-sec-2': 'Booking & Payment Policy',
    'pol-li-2-1': '<strong>Booking confirmation:</strong> A booking is considered confirmed once you receive a confirmation notice from hotel management or the agreed deposit has been paid.',
    'pol-li-2-2': '<strong>Payment methods:</strong> The hotel accepts cash in local currency or approved bank transfers (such as Visa and the Bankak and Fawry apps), on arrival or in advance.',
    'pol-li-2-3': '<strong>Hall &amp; event bookings:</strong> Hall bookings require an advance deposit to secure the date and prepare the hall as requested.',
    'pol-sec-3': 'Cancellation & Rescheduling',
    'pol-li-3-1': '<strong>Free cancellation:</strong> Room bookings can be cancelled or changed free of charge at least <strong>48 hours</strong> before arrival.',
    'pol-li-3-2': '<strong>Late cancellation or no-show:</strong> If you cancel less than 48 hours before arrival, or do not show up, the hotel may charge the first night.',
    'pol-li-3-3': '<strong>Changing hall dates:</strong> Please notify hotel management at least <strong>5 days</strong> ahead to change or cancel meeting and event hall bookings.',
    'pol-sec-4': 'Children, Extra Beds & Visitors',
    'pol-li-4-1': '<strong>Children:</strong> Children of all ages are welcome, and one child under <strong>6 years</strong> stays free when using the existing beds in the room.',
    'pol-li-4-2': '<strong>Extra beds:</strong> Extra beds are available on advance request for a nominal nightly fee, depending on room capacity.',
    'pol-li-4-3': '<strong>Visitors:</strong> Visitors are welcome in the lobby, restaurant and outdoor garden; their details must be registered at reception before going up to the rooms.',
    'pol-sec-5': 'Safety, Quiet & Privacy',
    'pol-li-5-1': '<strong>Smoking:</strong> Smoking is strictly prohibited in rooms, corridors and enclosed halls for everyone\'s safety and comfort; designated areas are available in open spaces.',
    'pol-li-5-2': '<strong>Quiet hours:</strong> Please keep corridors and rooms quiet after <strong>11:00 PM</strong> out of respect for other guests.',
    'pol-li-5-3': '<strong>Personal belongings:</strong> Safes are available in the rooms and reception offers a valuables deposit service; the hotel is not responsible for valuables left unsecured.',
    'pol-li-5-4': '<strong>Data protection:</strong> Booking data is stored in cloud services run by third parties (such as Google) solely to manage bookings. It is not used for any other purpose, and it is never sold or shared with anyone else.',
    'pol-note': 'Queen Hotel management reserves the right to update these policies. For any question before booking, our reception team is available around the clock.',
    'pol-closing-eyebrow': 'READY TO STAY',
    'pol-closing-title': 'Is everything clear and suitable for you?',
    'pol-closing-text': 'We look forward to welcoming you and providing a calm, comfortable stay in Port Sudan.',
    'pol-book': 'Go to booking',

    /* ===== إضافات التحسين ===== */
    'nav-sections': 'Page sections',
    'footer-demo': 'Demo site for a fictional hotel',

    /* Facilities: jump nav */
    'fac-nav-dining': 'Restaurant', 'fac-nav-garden': 'Garden', 'fac-nav-play': 'Playground',
    'fac-nav-lobby': 'Inside', 'fac-nav-services': 'Services',

    /* Policies: jump nav + cancellation summary + how to cancel */
    'pol-nav-1': 'Check-in & ID', 'pol-nav-2': 'Booking & Payment', 'pol-nav-3': 'Cancellation',
    'pol-nav-4': 'Children & Visitors', 'pol-nav-5': 'Safety & Privacy',
    'pol-tl-free-t': 'More than 48 hours before arrival',
    'pol-tl-free-d': 'Free cancellation or change for room bookings',
    'pol-tl-late-t': 'Less than 48 hours, or no-show',
    'pol-tl-late-d': 'The hotel may charge the first night',
    'pol-li-3-4': '<strong>How to cancel or change:</strong> Contact the hotel by <a data-contact="tel" href="#">phone</a>, <a data-contact="wa" href="#">WhatsApp</a> or <a data-contact="mail" href="#">email</a> and quote your reference number (e.g. <bdi dir="ltr">QN-2026-00123</bdi>).',

    /* FAQ: new questions + help card */
    'faq-q8': 'How do I cancel or change my booking?',
    'faq-a8': 'Contact the hotel by <a data-contact="tel" href="#">phone</a>, <a data-contact="wa" href="#">WhatsApp</a> or <a data-contact="mail" href="#">email</a> and quote the reference number you received when booking. Cancellation is free at least 48 hours before arrival.',
    'faq-q9': 'Which documents do I need on arrival?',
    'faq-a9': 'Please bring a national ID or a valid passport for every guest at check-in. Details are in the <a href="policies.html#pol-checkin">policies</a>.',
    'faq-q10': 'Are children welcome?',
    'faq-a10': 'Yes, children of all ages are welcome, and one child under 6 years stays free when using the existing beds in the room. Details are in the <a href="policies.html#pol-kids">policies</a>.',
    'faq-help-title': 'Did not find your answer?',
    'faq-help-text': 'Get in touch and we will help.',
    'faq-help-book': 'Browse rooms & halls',
    'faq-help-wa': 'WhatsApp',
    'faq-help-call': 'Call',

    /* Careers */
    'job-eyebrow': 'CAREERS',
    'job-optional': '(optional)',
    'job-area': 'Area of interest',
    'job-area-any': 'Any area',
    'job-area-1': 'Reception & Guest Service',
    'job-area-2': 'Restaurant & Café',
    'job-area-3': 'Housekeeping & Laundry',
    'job-area-4': 'Maintenance',
    'job-area-5': 'Security',
    'job-areas-title': 'Where you could work',
    'job-consent': 'By sending your application you agree that your data is used for recruitment purposes only.'
});

Object.assign(translations.en, { 'fac-nav-parking': 'Parking', 'fac-alt-parking': 'Car parking at Queen Hotel', 'fac-tag-parking': 'Easy Arrival', 'fac-title-parking': 'Parking', 'fac-desc-parking': 'Private, secured parking for guests and hall attendees throughout their stay.', 'fac-parking-1': 'For guests and visitors', 'fac-parking-2': 'Secured during your stay' });

Object.assign(translations.ar, { 'in-title': 'من داخل الفندق', 'in-stairs': 'السلم والمصعد', 'in-corridor': 'ممر الغرف', 'in-reception': 'الاستقبال', 'ab-eye': 'عن الفندق' });
Object.assign(translations.en, { 'in-title': 'Inside the Hotel', 'in-stairs': 'Stairs and lift', 'in-corridor': 'Room corridor', 'in-reception': 'Reception', 'ab-eye': 'About Queen' });
Object.assign(translations.en, { 'ab-facade': 'Hotel façade', 'ab-reception': 'Reception', 'ab-alt-facade': 'Queen Hotel façade', 'ab-alt-reception': 'Queen Hotel reception', 'ab-vision-t': 'Our Vision', 'ab-vision': 'To be the first address for hospitality in Port Sudan, where the warmth of the city meets a comfortable stay.', 'ab-mission-t': 'Our Mission', 'ab-mission': 'We offer a comfortable, safe stay and sincere service to families and business travellers, caring for every detail from arrival to departure.' });

Object.assign(translations.en, { 'nav-book': 'Book now', 'cta-book': 'Book now' });

Object.assign(translations.en, {"pol-nav-6": "Privacy policy", "pol-nav-5": "Safety & quiet", "pol-sec-6": "Privacy Policy", "pol-li-6-1": "<strong>Data we collect:</strong> We collect what you enter in the booking form: name, phone number, email, stay dates, room type, number of guests, payment method and any notes you add. On the careers page: name, email and CV.", "pol-li-6-2": "<strong>How we use it:</strong> We use it only to confirm your booking and contact you about it, and to review job applications.", "pol-li-6-3": "<strong>Sharing with others:</strong> Booking data is processed by third-party cloud services to manage bookings. The site loads maps and fonts from Google, which may receive technical data about your visit. We never sell your data.", "pol-li-6-4": "<strong>Storage in your browser:</strong> We store only your chosen language in your browser. We use no ads or tracking tools.", "pol-li-6-5": "<strong>Retention and your rights:</strong> We keep data as long as needed to manage the booking and meet legal obligations. You can ask to see, correct or delete your data by contacting us through the details at the bottom of the page.", "pol-li-6-6": "<strong>Children:</strong> The site is intended for adults, and we do not knowingly collect data from anyone under 18."});

Object.assign(translations.en, {"pri-eyebrow": "PRIVACY POLICY", "pri-title": "Privacy Policy", "pri-updated": "Last updated: 22 December 2026", "pri-intro": "We respect your privacy and are committed to protecting the personal data you share with us while browsing this website or making a booking.", "pri-demo": "This is a demo website for a fictional hotel. This policy describes how data will be handled once the hotel is operating for real; no data is actually sent at this time.", "pri-note": "This text is a draft and should be reviewed by a legal adviser before real use.", "pri-s1": "Data we collect", "pri-1-1": "<strong>Contact details:</strong> name, phone number and email.", "pri-1-2": "<strong>Booking details:</strong> arrival and departure dates, room type, number of guests and any notes you add.", "pri-1-3": "<strong>Job applications:</strong> name, email and CV when you apply through the Careers page.", "pri-1-4": "<strong>Technical data:</strong> what a browser normally sends to any website, such as network address, browser type and device.", "pri-1-5": "<strong>ID documents:</strong> not requested through the website, only on arrival at the hotel under local regulations.", "pri-s2": "How we use your data", "pri-2-1": "We use your data to confirm and manage your booking, contact you about it, answer your enquiries, review job applications, and comply with hospitality regulations.", "pri-s3": "Payment", "pri-3-1": "The website does not ask for card numbers or bank account details. Accepted payment methods are cash on arrival or the Bankak and Fawry apps; payment happens inside those apps, not on this website.", "pri-s4": "Sharing data", "pri-4-1": "We do not sell or rent your data.", "pri-4-2": "When the site goes live, booking data may be processed by booking-management and hosting providers, solely to manage bookings.", "pri-4-3": "We may disclose guest data to official authorities where the law requires it.", "pri-4-4": "The site loads maps and fonts from Google, which may receive technical data about your visit.", "pri-s5": "Data transfer and where it is stored", "pri-5-1": "When the site goes live, data you submit through forms will travel from your browser to the hotel or its booking provider over an encrypted connection.", "pri-5-2": "Data may be stored on cloud servers outside Sudan depending on the provider, and we do not pass it to anyone beyond those named in the sharing section.", "pri-5-3": "The current demo version sends no data to anyone.", "pri-s6": "Storage in your browser", "pri-6-1": "We store only your chosen language in your browser. We use no advertising files or tracking tools.", "pri-s7": "Security and retention", "pri-7-1": "We take reasonable measures to protect your data from unauthorised access, and keep it for as long as needed to manage the booking and meet legal obligations.", "pri-s8": "Your rights", "pri-8-1": "You may ask to see, correct or delete your data unless a legal obligation prevents it. Contact us using the details in section 12.", "pri-s9": "Your responsibilities", "pri-9-1": "Enter accurate and correct data, and tell us if it changes.", "pri-9-2": "Do not enter another person's data without their knowledge.", "pri-9-3": "Keep your booking reference private and do not share it with anyone you do not trust.", "pri-s10": "Children", "pri-10-1": "The site is intended for adults, and we do not knowingly collect data from anyone under 18.", "pri-s11": "Changes to this policy", "pri-11-1": "We may update this policy from time to time; the last-updated date appears at the top of the page.", "pri-s12": "Contact us", "pri-12-1": "<strong>Email:</strong> info@queenhotel.example", "pri-12-2": "<strong>Phone:</strong> +249 31 000 0000", "pri-12-3": "<strong>Address:</strong> Port Sudan, Sudan"});

/* تحديث سياسة الخصوصية */
Object.assign(translations.en, {"pri-updated": "Last updated: 26 December 2026", "pri-demo": "This is a demo website for a fictional hotel, but the booking form really does send what you enter to Google services. Do not enter real data.", "pri-3-1": "The payment gateway is a demo and no real charge is made. Do not enter real card or account details. Card details are not sent; the payment method you choose is recorded with the booking.", "pri-4-2": "Booking data is sent to Google services (Google Apps Script) to store and manage the booking, and a confirmation email may be sent to you.", "pri-5-1": "When you use the booking form, booking data travels from your browser to Google services over an encrypted connection.", "pri-5-3": "In the current demo, the careers form does not send your details or your CV.", "pri-6-1": "We store in your browser your chosen language, an unfinished booking (temporarily) and the demo transaction numbers you have used. We use no advertising files or tracking tools."});

let currentLang = 'ar';
try { if (localStorage.getItem('qh-lang') === 'en') currentLang = 'en'; } catch (err) {}
try {
    const savedLang = localStorage.getItem('qh-lang');
    if (savedLang === 'ar' || savedLang === 'en') currentLang = savedLang;
} catch (err) {}

const langButton = document.querySelector('.lang-toggle');

/* النص العربي الأصلي يُحفظ من الصفحة نفسها قبل أول ترجمة، فلا نحتاج نسخة عربية مكررة في القاموس */
const originals = new WeakMap();
function firstTextNode(el) {
    for (const n of el.childNodes) {
        if (n.nodeType === 3 && n.nodeValue.trim()) return n;
    }
    return null;
}
function remember(el) {
    if (!originals.has(el)) {
        const node = firstTextNode(el);
        originals.set(el, {
            text: el.textContent,
            nodeText: node ? node.nodeValue : null,
            html: el.innerHTML,
            alt: el.getAttribute('alt'),
            content: el.getAttribute('content')
        });
    }
    return originals.get(el);
}
/* إذا كان داخل العنصر روابط أو أيقونات نغيّر نصه فقط ولا نمسح العناصر الداخلية */
function setText(el, value) {
    if (!el.children.length) { el.textContent = value; return; }
    const node = firstTextNode(el);
    if (node) node.nodeValue = value;
    else el.insertBefore(document.createTextNode(value), el.firstChild);
}

function setLanguage(lang) {
    currentLang = lang;
    try { localStorage.setItem('qh-lang', lang); } catch (err) {}
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    const dict = translations[lang];

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
        const orig = remember(el);
        const value = dict[el.dataset.i18n];
        if (value !== undefined) setText(el, value);
        else if (lang === 'ar') {
            if (el.children.length) {
                const node = firstTextNode(el);
                if (node && orig.nodeText !== null) node.nodeValue = orig.nodeText;
            } else el.textContent = orig.text;
        }
    });

    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
        const orig = remember(el);
        const value = dict[el.dataset.i18nHtml];
        if (value !== undefined) el.innerHTML = value;
        else if (lang === 'ar') el.innerHTML = orig.html;
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
        const orig = remember(el);
        const value = dict[el.dataset.i18nAlt];
        if (value !== undefined) el.setAttribute('alt', value);
        else if (lang === 'ar' && orig.alt !== null) el.setAttribute('alt', orig.alt);
    });

    document.querySelectorAll('[data-i18n-content]').forEach(function (el) {
        const orig = remember(el);
        const value = dict[el.dataset.i18nContent];
        if (value !== undefined) el.setAttribute('content', value);
        else if (lang === 'ar' && orig.content !== null) el.setAttribute('content', orig.content);
    });

    const btnToggle = document.querySelector('.lang-toggle');
    if (btnToggle) {
        btnToggle.textContent = lang === 'ar' ? 'EN' : 'AR';
    }
    const nav = document.querySelector('.main-nav');
    if (nav) {
        nav.setAttribute('aria-label', lang === 'ar' ? 'القائمة الرئيسية' : 'Main navigation');
    }
    const menu = document.querySelector('.menu-btn');
    if (menu) {
        menu.setAttribute('aria-label', lang === 'ar' ? 'القائمة' : 'Menu');
    }
    document.querySelectorAll('[data-i18n-label]').forEach(function (el) {
        const value = dict[el.dataset.i18nLabel];
        const orig = remember(el);
        if (!el.hasAttribute('data-label-ar')) el.setAttribute('data-label-ar', el.getAttribute('aria-label') || '');
        if (value !== undefined) el.setAttribute('aria-label', value);
        else if (lang === 'ar') el.setAttribute('aria-label', el.getAttribute('data-label-ar'));
    });
    document.documentElement.classList.remove('i18n-pending');
    if (window.fillContactLinks) window.fillContactLinks();
    document.dispatchEvent(new CustomEvent('qh:lang', { detail: { lang: lang } }));
}

if (langButton) {
    langButton.addEventListener('click', function () {
        setLanguage(currentLang === 'ar' ? 'en' : 'ar');
    });
}

function registerTranslations(ar, en) {
    Object.assign(translations.ar, ar);
    Object.assign(translations.en, en);
    setLanguage(currentLang);
}

setLanguage(currentLang);

/* ===== زر العودة للأعلى ===== */
const backTop = document.getElementById('backTop');
if (backTop) {
    window.addEventListener('scroll', function () {
        backTop.classList.toggle('show', window.scrollY > 500);
    }, { passive: true });
    backTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* ===== مراقب الظهور =====
   المحتوى الظاهر عند فتح الصفحة لا يُخفى أبداً (لا ينتظر JavaScript). نُخفي فقط ما هو أسفل الشاشة
   لنُظهره بحركة خفيفة عند الوصول إليه. */
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.remove('pre');
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    const vh = window.innerHeight || 800;
    revealItems.forEach(function (el) {
        if (el.getBoundingClientRect().top < vh * 0.95) { el.classList.add('visible'); }
        else { el.classList.add('pre'); observer.observe(el); }
    });
} else {
    revealItems.forEach(function (el) { el.classList.add('visible'); });
}

document.querySelectorAll('.stat-item h2').forEach(function (el) {
    const target = parseInt(el.textContent, 10);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isNaN(target) || reduce || !('IntersectionObserver' in window)) return;

    el.textContent = '0';
    const io = new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting) return;
        io.disconnect();

        const start = performance.now();
        const duration = 1600;

        function tick(now) {
            const p = Math.min((now - start) / duration, 1);
            el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
            if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    }, { threshold: 0.6 });

    io.observe(el);
});

/* ===== حركة شريط التمرير، الجسيمات، والسفينة في الواجهة ===== */
(function () {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const bar = document.createElement('div');
    bar.className = 'scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);

    let ticking = false;
    function onScroll() {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            bar.style.setProperty('--p', max > 0 ? window.scrollY / max : 0);
            ticking = false;
        });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();

    const hero = document.querySelector('.hero');
    if (!hero) return;


    const SPEED_FRONT = 80;
    const SPEED_BACK = 48;
    const SPEED_SHIP = 28;
    const TILE = 1200;
    const HALF = 300;
    const FRONT_H = 48;

    const ship = document.createElement('div');
    ship.className = 'sail-ship';
    ship.setAttribute('aria-hidden', 'true');
    ship.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 3v13L4 14zM13 6l7 8-7 2zM3 18h18l-3 3H6z"/></svg>';
    hero.appendChild(ship);
    hero.classList.add('js-waves');

    function surface(x, offset) {
        const p = (((x + offset) % TILE) + TILE) % TILE;
        const rising = (p % (2 * HALF)) < HALF;
        const t = (p % HALF) / HALF;
        const k = t * (1 - t);
        const yv = rising ? 30 - 60 * k : 30 + 60 * k;
        const scale = FRONT_H / 60;
        const slope = (rising ? -1 : 1) * 0.2 * (1 - 2 * t) * scale;
        return { h: (FRONT_H - 1) - yv * scale, a: Math.atan(slope) * 180 / Math.PI };
    }

    let clock = 0, last = performance.now(), visible = true;
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; }).observe(hero);
    }
    setTimeout(function () { ship.style.opacity = 1; },
        (document.body.classList.contains('home') && !document.documentElement.classList.contains('skip-intro')) ? 3200 : 500);

    function frame(now) {
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        if (visible) {
            clock += dt;
            const front = (clock * SPEED_FRONT) % TILE;
            const back = (clock * SPEED_BACK) % TILE;
            hero.style.setProperty('--wf', front.toFixed(1));
            hero.style.setProperty('--wb', back.toFixed(1));

            const W = hero.clientWidth;
            const span = W + 160;
            const tx = 80 - ((clock * SPEED_SHIP) % span);
            const s = surface(W - 23 + tx, front);
            ship.style.transform = 'translate3d(' + tx.toFixed(1) + 'px,' +
                (-(s.h - 8)).toFixed(1) + 'px,0) rotate(' + (s.a * 0.9).toFixed(2) + 'deg)';
        }
        requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
})();

/* ===== ظل الكروت عند اللمس (الجوال لا يملك hover) ===== */
(function () {
    const SEL = '.pol-badge-card,.pol-card,.fac-row,.srv-item,.faq-item';
    document.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'mouse') return;
        const card = e.target.closest(SEL);
        if (!card) return;
        card.classList.add('is-touched');
        clearTimeout(card._touchTimer);
        card._touchTimer = setTimeout(function () { card.classList.remove('is-touched'); }, 1100);
    }, { passive: true });
})();

/* ===== فتح سياسة الخصوصية عند الوصول برابط #pol-privacy ===== */
(function () {
    function openPrivacy() {
        if (location.hash !== '#pol-privacy') return;
        const d = document.getElementById('pol-privacy');
        if (d && d.tagName === 'DETAILS') { d.open = true; d.scrollIntoView({ block: 'start' }); }
    }
    window.addEventListener('hashchange', openPrivacy);
    openPrivacy();
})();
