// Premium Real Estate Translation Data & Logic

const translations = {
  en: {
    dir: 'ltr',
    logo: 'LUXURY LIVING',
    fomoTicker: 'Only 3 Penthouses Remaining',
    heroTitle: 'The Pinnacle of Ultra-Luxury Living',
    heroSubtitle: 'An architectural masterpiece designed exclusively for the global elite. Request private access to review the remaining residences.',
    stat1Val: '14 Active',
    stat1Lbl: 'VIP Clients Online',
    stat2Val: '03h 48m 12s',
    stat2Lbl: 'Invitation Closes In',
    stat3Val: '$4.0M',
    stat3Lbl: 'Est. Starting Value',
    pitchTitle: 'An Unrivaled Sanctuary',
    pitch1: 'Private helicopter helipad access & elite yacht mooring.',
    pitch2: '24/7 personalized concierge and white-glove butler service.',
    pitch3: 'Breathtaking 360° panoramic skyline & water views.',
    pitch4: 'State-of-the-art private gym, pool & elegant lobby.',
    formTitle: 'Request Private Invitation',
    formSubtitle: 'Entrance is strictly by invitation only. Enter your credentials below to schedule a private gallery viewing.',
    lblValName: 'Full Name',
    lblValEmail: 'Email Address',
    lblValPhone: 'Phone Number',
    lblValTime: 'Preferred Contact Method',
    optEmail: 'Email Selection',
    optPhone: 'Phone Call',
    optWhatsapp: 'WhatsApp Secured Chat',
    btnSubmit: 'Apply For VIP Gallery Access',
    successTitle: 'Registration Approved',
    successDesc: 'Your request has been securely logged. A private client relations manager will contact you within 2 hours to confirm your invitation details.',
    toastClientJoined: 'A VIP client from Zurich just requested access.',
    toastUnitsLeft: 'WARNING: Only 2 residences are now remaining.',
    toastViewingBooked: 'A VIP client from St. Petersburg just scheduled a private viewing.',
    placeholderName: 'e.g. Sir Richard Sterling',
    placeholderPhone: 'e.g. +1 (555) 019-2831',
    preloadTitle: 'Sanctuary of Elegance',
    preloadSub: 'Exclusively Reserved',
    galleryTitle: 'The Residences',
    gallerySubtitle: 'A visual journey through the ultra-luxury private estates designed for the elite.',
    categoryExterior: 'Exterior',
    categoryInterior: 'Interior',
    categoryPenthouse: 'Penthouse',
    titleEstate1: 'The Grand Garden Mansion',
    titleEstate2: 'Majestic Living Space',
    titleEstate3: 'Aura Penthouse Suite',
    titleEstate4: 'Sovereign Courtyard',
    titleEstate5: 'Imperial Dining & Salon',
    titleEstate6: 'Celestial Infinity Pool',
    chatFloatText: 'Secure VIP Chat'
  },
  tr: {
    dir: 'ltr',
    logo: 'LÜKS YAŞAM',
    fomoTicker: 'Sadece Son 3 Penthouse Kaldı',
    heroTitle: 'Ultra Lüks Yaşamın Zirvesi',
    heroSubtitle: 'Küresel elitler için özel olarak tasarlanmış bir mimari şaheser. Kalan son rezidansları incelemek için özel erişim talep edin.',
    stat1Val: '14 Aktif',
    stat1Lbl: 'Çevrimiçi VIP Müşteri',
    stat2Val: '03s 48dk 12sn',
    stat2Lbl: 'Davetiye Kapanış Süresi',
    stat3Val: '4.0M $',
    stat3Lbl: 'Tahmini Başlangıç Değeri',
    pitchTitle: 'Eşsiz Bir Sığınak',
    pitch1: 'Özel helikopter pisti erişimi ve elit yat bağlama alanı.',
    pitch2: '7/24 kişiselleştirilmiş konsiyerj ve beyaz eldiven uşak hizmeti.',
    pitch3: 'Nefes kesen 360° panoramik gökyüzü ve su manzarası.',
    pitch4: 'Son teknoloji özel spor salonu, havuz ve şık lobi.',
    formTitle: 'Özel Davetiye Talep Et',
    formSubtitle: 'Giriş kesinlikle sadece davetiyeyle mümkündür. Özel bir sunum planlamak için bilgilerinizi girin.',
    lblValName: 'Ad Soyad',
    lblValEmail: 'E-posta Adresi',
    lblValPhone: 'Telefon Numarası',
    lblValTime: 'Tercih Edilen İletişim Yöntemi',
    optEmail: 'E-posta',
    optPhone: 'Telefon Araması',
    optWhatsapp: 'WhatsApp Güvenli Sohbet',
    btnSubmit: 'VIP Galeri Erişimi İçin Başvur',
    successTitle: 'Başvuru Onaylandı',
    successDesc: 'Talebiniz güvenli bir şekilde kaydedildi. Davetiye detaylarınızı doğrulamak için özel müşteri ilişkileri yöneticimiz 2 saat içinde sizinle iletişime geçecektir.',
    toastClientJoined: 'Zürih\'ten bir VIP müşteri az önce erişim talep etti.',
    toastUnitsLeft: 'UYARI: Şu anda sadece 2 rezidans kaldı.',
    toastViewingBooked: 'St. Petersburg\'dan bir VIP üye özel sunum randevusu aldı.',
    placeholderName: 'Örn. Sir Richard Sterling',
    placeholderPhone: 'Örn. +90 (555) 019 2831',
    preloadTitle: 'Zarafetin Zirvesi',
    preloadSub: 'Sadece VIP Üyeler İçin',
    galleryTitle: 'Rezidanslar',
    gallerySubtitle: 'Elitler için tasarlanmış ultra lüks özel mülklerde görsel bir yolculuk.',
    categoryExterior: 'Dış Mimari',
    categoryInterior: 'İç Mimari',
    categoryPenthouse: 'Penthouse',
    titleEstate1: 'Görkemli Bahçe Malikanesi',
    titleEstate2: 'Görkemli Yaşam Alanı',
    titleEstate3: 'Aura Penthouse Suiti',
    titleEstate4: 'Hükümdar Avlusu',
    titleEstate5: 'İmparatorluk Yemek ve Salonu',
    titleEstate6: 'Göksel Sonsuzluk Havuzu',
    chatFloatText: 'Güvenli VIP Sohbet'
  },
  de: {
    dir: 'ltr',
    logo: 'LUXUS LEBEN',
    fomoTicker: 'Nur noch 3 Penthäuser verfügbar',
    heroTitle: 'Der Gipfel des Ultra-Luxus',
    heroSubtitle: 'Ein architektonisches Meisterwerk, exklusiv für die globale Elite entworfen. Beantragen Sie privaten Zugang, um die verbleibenden Residenzen zu besichtigen.',
    stat1Val: '14 Aktiv',
    stat1Lbl: 'VIP-Kunden Online',
    stat2Val: '03 Std 48 Min 12 Sek',
    stat2Lbl: 'Einladung schließt in',
    stat3Val: '$4.0M',
    stat3Lbl: 'Geschätzter Startwert',
    pitchTitle: 'Ein unvergleichliches Refugium',
    pitch1: 'Zugang zum privaten Hubschrauberlandeplatz & exklusive Yacht-Anlegestelle.',
    pitch2: 'Personalisierter 24/7-Concierge- und Butler-Service der Extraklasse.',
    pitch3: 'Atemberaubender 360-Grad-Panoramablick auf die Skyline & das Meer.',
    pitch4: 'Modernstes privates Fitnessstudio, Pool & elegante Lobby.',
    formTitle: 'Private Einladung anfordern',
    formSubtitle: 'Der Einlass ist strengstens auf Einladung beschränkt. Geben Sie Ihre Daten ein, um eine private Präsentation zu vereinbaren.',
    lblValName: 'Vollständiger Name',
    lblValEmail: 'E-Mail-Adresse',
    lblValPhone: 'Telefonnummer',
    lblValTime: 'Bevorzugter Kontaktweg',
    optEmail: 'E-Mail',
    optPhone: 'Telefonanruf',
    optWhatsapp: 'Sicherer WhatsApp-Chat',
    btnSubmit: 'VIP-Galeriezugang beantragen',
    successTitle: 'Registrierung Genehmigt',
    successDesc: 'Ihre Anfrage wurde sicher registriert. Ein privater Kundenberater wird sich innerhalb von 2 Stunden mit Ihnen in Verbindung setzen.',
    toastClientJoined: 'Ein VIP-Kunde aus Zürich hat soeben Zugang angefordert.',
    toastUnitsLeft: 'WARNUNG: Es sind nur noch 2 Residenzen verfügbar.',
    toastViewingBooked: 'Ein VIP-Kunde aus St. Petersburg hat einen privaten Besichtigungstermin vereinbart.',
    placeholderName: 'z.B. Sir Richard Sterling',
    placeholderPhone: 'z.B. +49 (170) 123-4567',
    preloadTitle: 'Inbegriff der Eleganz',
    preloadSub: 'Exklusiv Reserviert',
    galleryTitle: 'Die Residenzen',
    gallerySubtitle: 'Eine visuelle Reise durch die für die Elite entworfenen Ultra-Luxus-Privatresidenzen.',
    categoryExterior: 'Exterieur',
    categoryInterior: 'Interieur',
    categoryPenthouse: 'Penthouse',
    titleEstate1: 'Das Große Gartenvilla-Anwesen',
    titleEstate2: 'Majestätischer Wohnbereich',
    titleEstate3: 'Aura Penthouse Suite',
    titleEstate4: 'Souveräner Innenhof',
    titleEstate5: 'Kaiserlicher Salon',
    titleEstate6: 'Himmlischer Infinity-Pool',
    chatFloatText: 'Sicherer VIP-Chat'
  },
  ru: {
    dir: 'ltr',
    logo: 'РОСКОШНАЯ ЖИЗНЬ',
    fomoTicker: 'Осталось всего 3 пентхауса',
    heroTitle: 'Вершина ультра-роскошной жизни',
    heroSubtitle: 'Архитектурный шедевр, созданный исключительно для мировой элиты. Запросите приватный доступ для просмотра оставшихся резиденций.',
    stat1Val: '14 Активно',
    stat1Lbl: 'VIP-клиентов онлайн',
    stat2Val: '03ч 48м 12с',
    stat2Lbl: 'До закрытия приглашения',
    stat3Val: '$4.0M',
    stat3Lbl: 'Оценочная начальная цена',
    pitchTitle: 'Непревзойденная обитель',
    pitch1: 'Доступ к частной вертолетной площадке и причал для элитных яхт.',
    pitch2: 'Круглосуточный персональный консьерж и услуги личного дворецкого.',
    pitch3: 'Потрясающий панорамный вид на 360° на горизонт и воду.',
    pitch4: 'Ультрасовременный частный тренажерный зал, бассейн и элегантное лобби.',
    formTitle: 'Запросить приватное приглашение',
    formSubtitle: 'Вход строго по приглашениям. Введите свои данные ниже, чтобы запланировать закрытую презентацию.',
    lblValName: 'Полное имя',
    lblValEmail: 'Адрес электронной почты',
    lblValPhone: 'Номер телефона',
    lblValTime: 'Предпочтительный способ связи',
    optEmail: 'Электронная почта',
    optPhone: 'Телефонный звонок',
    optWhatsapp: 'Чат в WhatsApp',
    btnSubmit: 'Подать заявку на VIP-доступ',
    successTitle: 'Заявка Утверждена',
    successDesc: 'Ваш запрос успешно зарегистрирован. Менеджер по работе с частными клиентами свяжется с вами в течение 2 часов для подтверждения.',
    toastClientJoined: 'VIP-клиент из Цюриха только что запросил доступ.',
    toastUnitsLeft: 'ВНИМАНИЕ: Осталось всего 2 резиденции.',
    toastViewingBooked: 'VIP-клиент из Санкт-Петербурга забронировал закрытый показ.',
    placeholderName: 'например, Сэр Ричард Стерлинг',
    placeholderPhone: 'например, +7 (999) 123-45-67',
    preloadTitle: 'Обитель Элегантности',
    preloadSub: 'Эксклюзивно Зарезервировано',
    galleryTitle: 'Резиденции',
    gallerySubtitle: 'Визуальное путешествие по ультра-роскошным частным резиденциям, созданным для элиты.',
    categoryExterior: 'Экстерьер',
    categoryInterior: 'Интерьер',
    categoryPenthouse: 'Пентхаус',
    titleEstate1: 'Великолепное Садовое Имение',
    titleEstate2: 'Величественное Жилое Пространство',
    titleEstate3: 'Пентхаус-люкс Аура',
    titleEstate4: 'Владыческий Двор',
    titleEstate5: 'Императорская Столовая и Салон',
    titleEstate6: 'Небесный Бассейн-Инфинити',
    chatFloatText: 'Безопасный VIP-чат'
  },
  ar: {
    dir: 'rtl',
    logo: 'العيش الفاخر',
    fomoTicker: 'متبقي ٣ بنتهاوس فقط',
    heroTitle: 'قمة العيش الفاخر المطلق',
    heroSubtitle: 'تحفة معمارية مصممة خصيصاً للنخبة العالمية. اطلب رمز الدخول الخاص لمراجعة الوحدات السكنية المتبقية.',
    stat1Val: '١٤ نشط الآن',
    stat1Lbl: 'عملاء كبار متاحون',
    stat2Val: '٠٣س ٤٨د ١٢ث',
    stat2Lbl: 'يغلق التسجيل خلال',
    stat3Val: '٤.٠ مليون $',
    stat3Lbl: 'القيمة التقديرية للوحدة',
    pitchTitle: 'ملاذ لا مثيل له',
    pitch1: 'مهبط طائرات هليكوبتر خاص ومرسى لليخوت النخبة.',
    pitch2: 'خدمة كونسيرج مخصصة ونخب الخدمة على مدار الساعة.',
    pitch3: 'إطلالات بانورامية خلابة بزاوية ٣٦٠ درجة على الأفق والمياه.',
    pitch4: 'صالة رياضية متطورة، وحمام سباحة وردهة استقبال فاخرة.',
    formTitle: 'طلب دعوة خاصة',
    formSubtitle: 'الدخول يقتصر بصرامة على أصحاب الدعوات الفاخرة. أدخل بياناتك أدناه لجدولة جولة عرض خاصة.',
    lblValName: 'الاسم الكامل',
    lblValEmail: 'البريد الإلكتروني',
    lblValPhone: 'رقم الهاتف',
    lblValTime: 'طريقة الاتصال المفضلة',
    optEmail: 'البريد الإلكتروني',
    optPhone: 'مكالمة هاتفية',
    optWhatsapp: 'محادثة واتساب الآمنة',
    btnSubmit: 'تقديم طلب لدخول صالة VIP',
    successTitle: 'تمت الموافقة على الطلب',
    successDesc: 'تم تسجيل طلبك بأمان وفوراً. سيتصل بك مدير علاقات العملاء الخاص بنا في غضون ساعتين لتأكيد تفاصيل دعوتك.',
    toastClientJoined: 'طلب عميل VIP من زيورخ الوصول للتو.',
    toastUnitsLeft: 'تحذير: لم يتبق سوى وحدتين سكنيتين فقط الآن.',
    toastViewingBooked: 'قام عميل VIP من سانت بطرسبرغ بجدولة موعد عرض خاص.',
    placeholderName: 'مثال: السير ريتشارد ستيرلينغ',
    placeholderPhone: 'مثال: +966 50 123 4567',
    preloadTitle: 'ملاذ الأناقة والجمال',
    preloadSub: 'محجوز حصرياً',
    galleryTitle: 'الوحدات السكنية',
    gallerySubtitle: 'رحلة بصرية عبر العقارات الخاصة الفاخرة المصممة للنخبة.',
    categoryExterior: 'التصميم الخارجي',
    categoryInterior: 'التصميم الداخلي',
    categoryPenthouse: 'بنتهاوس',
    titleEstate1: 'قصر الحديقة الكبير',
    titleEstate2: 'مساحة عيش مهيبة',
    titleEstate3: 'جناح بنتهاوس أورا',
    titleEstate4: 'الفناء السيادي',
    titleEstate5: 'صالون وغرفة طعام إمبراطورية',
    titleEstate6: 'حمام سباحة لانهائي سماوي',
    chatFloatText: 'محادثة VIP الآمنة'
  }
};

let currentLang = 'en';

// Change Language function
function setLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  const data = translations[lang];

  // Set page direction
  document.documentElement.setAttribute('dir', data.dir);
  document.documentElement.setAttribute('lang', lang);

  // Update elements
  document.querySelectorAll('[data-i18n]').forEach(elem => {
    const key = elem.getAttribute('data-i18n');
    if (data[key]) {
      elem.textContent = data[key];
    }
  });

  // Update input placeholders
  const nameInput = document.getElementById('fullName');
  if (nameInput && data.placeholderName) {
    nameInput.placeholder = data.placeholderName;
  }
  const phoneInput = document.getElementById('phone');
  if (phoneInput && data.placeholderPhone) {
    phoneInput.placeholder = data.placeholderPhone;
  }

  // Update dropdown selection text
  document.querySelector('.lang-btn').innerHTML = `
    <i class="fas fa-globe"></i> ${lang.toUpperCase()} <i class="fas fa-chevron-down" style="font-size:0.75rem;"></i>
  `;

  // Close dropdown
  document.querySelector('.lang-dropdown').classList.remove('active');
}

// Simulated real-time FOMO actions
function startFomoTickers() {
  const visitorCountElem = document.getElementById('visitor-count');
  
  // 1. Visitor fluctuations
  setInterval(() => {
    let currentVal = parseInt(visitorCountElem.textContent);
    let delta = Math.random() > 0.5 ? 1 : -1;
    let newVal = currentVal + delta;
    if (newVal < 11) newVal = 11;
    if (newVal > 22) newVal = 22;
    
    const countText = translations[currentLang].dir === 'rtl' ? ` ${newVal} نشط الآن` : `${newVal} Active`;
    visitorCountElem.textContent = countText;
  }, 4000);

  // 2. Countdown Timer simulation
  let totalSeconds = 3 * 3600 + 48 * 60 + 12;
  const timerElem = document.getElementById('timer-count');
  
  setInterval(() => {
    if (totalSeconds > 0) {
      totalSeconds--;
    } else {
      totalSeconds = 4 * 3600; // Reset to 4 hours to keep the pressure
    }

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const pad = (num) => String(num).padStart(2, '0');
    
    if (currentLang === 'ar') {
      const arH = pad(hours);
      const arM = pad(minutes);
      const arS = pad(seconds);
      timerElem.textContent = `٠${arH}س ٠${arM}د ٠${arS}ث`;
    } else if (currentLang === 'tr') {
      timerElem.textContent = `${pad(hours)}s ${pad(minutes)}dk ${pad(seconds)}sn`;
    } else if (currentLang === 'de') {
      timerElem.textContent = `${pad(hours)} Std ${pad(minutes)} Min ${pad(seconds)} Sek`;
    } else if (currentLang === 'ru') {
      timerElem.textContent = `${pad(hours)}ч ${pad(minutes)}м ${pad(seconds)}с`;
    } else {
      timerElem.textContent = `${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s`;
    }
  }, 1000);

  // 3. Elegant floating toast notifications for absolute luxury FOMO
  setTimeout(() => triggerToast(translations[currentLang].toastClientJoined), 5000);
  setTimeout(() => triggerToast(translations[currentLang].toastUnitsLeft), 12000);
  setTimeout(() => triggerToast(translations[currentLang].toastViewingBooked), 22000);

  setInterval(() => {
    const alerts = [
      translations[currentLang].toastClientJoined,
      translations[currentLang].toastUnitsLeft,
      translations[currentLang].toastViewingBooked
    ];
    const randomAlert = alerts[Math.floor(Math.random() * alerts.length)];
    triggerToast(randomAlert);
  }, 30000);
}

function triggerToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.innerHTML = `
    <div class="toast-body">
      <i class="fas fa-bell" style="color: #d4af37;"></i>
      <span>${message}</span>
    </div>
  `;

  container.appendChild(toast);

  // Transition in
  setTimeout(() => {
    toast.classList.add('visible');
  }, 100);

  // Clear out
  setTimeout(() => {
    toast.classList.remove('visible');
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 6000);
}

// Document Ready Setup
document.addEventListener('DOMContentLoaded', () => {
  // Lang Toggle Button
  const langBtn = document.querySelector('.lang-btn');
  const langDropdown = document.querySelector('.lang-dropdown');
  
  langBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    langDropdown.classList.toggle('active');
  });

  document.addEventListener('click', () => {
    langDropdown.classList.remove('active');
  });

  // Lang selection links
  document.querySelectorAll('.lang-dropdown a').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const selectedLang = e.target.getAttribute('data-lang');
      setLanguage(selectedLang);
    });
  });

  // Form Handling
  const form = document.getElementById('vip-registration-form');
  const successOverlay = document.getElementById('vip-success');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Animate submit button
    const submitBtn = form.querySelector('.btn-gold');
    const originalContent = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing Request...';

    // Simulate high-security luxury submission
    setTimeout(() => {
      successOverlay.classList.add('active');
      
      // Auto close/reset after 15s to let them view again if needed
      setTimeout(() => {
        successOverlay.classList.remove('active');
        form.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalContent;
      }, 10000);
    }, 1800);
  });

  // Start FOMO activities
  startFomoTickers();
  
  // Initialize default language
  setLanguage('en');

  // Scroll Reveal Animation Observer
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(elem => revealObserver.observe(elem));

  // --- LUXURY AMBIENT SYNTHESIZER ---
  let audioCtx = null;
  let synthNodes = [];
  let isPlaying = false;
  const audioToggle = document.getElementById('audio-toggle');

  function initSynth() {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    
    // Create base nodes
    const masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.08, audioCtx.currentTime); // keep it soft
    
    const lpFilter = audioCtx.createBiquadFilter();
    lpFilter.type = 'lowpass';
    lpFilter.frequency.setValueAtTime(450, audioCtx.currentTime);
    lpFilter.Q.setValueAtTime(1, audioCtx.currentTime);
    
    masterGain.connect(lpFilter);
    lpFilter.connect(audioCtx.destination);

    // Function to play a gentle drone oscillator
    function playDroneOsc(freq, waveType, detuneVal) {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      
      osc.type = waveType;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      osc.detune.setValueAtTime(detuneVal, audioCtx.currentTime);
      
      gain.gain.setValueAtTime(0, audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0.2, audioCtx.currentTime + 3); // Slow attack
      
      osc.connect(gain);
      gain.connect(masterGain);
      osc.start();
      
      synthNodes.push({ osc, gain });
    }

    // Play a luxury minor 9th / major 7th chord drone
    // Eb3, G3, Bb3, D4, F4
    playDroneOsc(155.56, 'triangle', -5); // Eb3
    playDroneOsc(196.00, 'triangle', 5);  // G3
    playDroneOsc(233.08, 'sawtooth', 0);  // Bb3
    playDroneOsc(293.66, 'triangle', -3); // D4
    playDroneOsc(349.23, 'sawtooth', 3);  // F4
  }

  function stopSynth() {
    synthNodes.forEach(node => {
      node.gain.gain.cancelScheduledValues(audioCtx.currentTime);
      node.gain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 1.5); // Slow release
      setTimeout(() => {
        try { node.osc.stop(); } catch(e) {}
      }, 1600);
    });
    synthNodes = [];
  }

  if (audioToggle) {
    audioToggle.addEventListener('click', () => {
      if (!audioCtx) {
        initSynth();
      }
      
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      
      if (!isPlaying) {
        isPlaying = true;
        audioToggle.classList.add('playing');
        audioToggle.innerHTML = '<i class="fas fa-volume-up"></i>';
        // Fade in oscillators
        synthNodes.forEach(n => {
          n.gain.gain.cancelScheduledValues(audioCtx.currentTime);
          n.gain.gain.linearRampToValueAtTime(0.2, audioCtx.currentTime + 2);
        });
      } else {
        isPlaying = false;
        audioToggle.classList.remove('playing');
        audioToggle.innerHTML = '<i class="fas fa-music"></i>';
        // Fade out
        synthNodes.forEach(n => {
          n.gain.gain.cancelScheduledValues(audioCtx.currentTime);
          n.gain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 1);
        });
      }
    });
  }

  // --- INTERACTIVE GALLERY LIGHTBOX ---
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.querySelector('.lightbox-img');
  const lightboxClose = document.querySelector('.lightbox-close');
  const lightboxPrev = document.querySelector('.lightbox-prev');
  const lightboxNext = document.querySelector('.lightbox-next');
  let currentImgIndex = 0;
  let galleryImages = [];

  galleryItems.forEach((item, index) => {
    const img = item.querySelector('img');
    if (img) {
      galleryImages.push(img.src);
      item.addEventListener('click', () => {
        currentImgIndex = index;
        openLightbox();
      });
    }
  });

  function openLightbox() {
    if (lightbox && lightboxImg) {
      lightboxImg.src = galleryImages[currentImgIndex];
      lightbox.classList.add('active');
    }
  }

  function closeLightbox() {
    if (lightbox) lightbox.classList.remove('active');
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      currentImgIndex = (currentImgIndex - 1 + galleryImages.length) % galleryImages.length;
      lightboxImg.src = galleryImages[currentImgIndex];
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener('click', (e) => {
      e.stopPropagation();
      currentImgIndex = (currentImgIndex + 1) % galleryImages.length;
      lightboxImg.src = galleryImages[currentImgIndex];
    });
  }

  // --- FLOOR PLAN VISUALIZER ---
  const tabs = document.querySelectorAll('.floorplan-tab');
  const floorplanImg = document.getElementById('floorplan-img');
  const floorplanTitle = document.getElementById('floorplan-title');
  const specArea = document.getElementById('spec-val-area');
  const specBeds = document.getElementById('spec-val-beds');
  const specBaths = document.getElementById('spec-val-baths');
  const specCeiling = document.getElementById('spec-val-ceiling');
  const specGarden = document.getElementById('spec-val-garden');

  const floorPlanData = {
    villa: {
      img: 'render1.png',
      titleKey: 'titleEstate1',
      specs: {
        area: '620 m² / 6,670 ft²',
        beds: '5 Master Suites',
        baths: '6.5 En-Suite',
        ceiling: '4.2 m / 13.8 ft',
        garden: '350 m² with heated pool'
      }
    },
    suite: {
      img: 'render12.png',
      titleKey: 'titleEstate2',
      specs: {
        area: '280 m² / 3,010 ft²',
        beds: '2 Master Suites',
        baths: '3 En-Suite',
        ceiling: '3.8 m / 12.5 ft',
        garden: 'Balcony with jacuzzi'
      }
    },
    penthouse: {
      img: 'render13.png',
      titleKey: 'titleEstate3',
      specs: {
        area: '450 m² / 4,840 ft²',
        beds: '3 Master Suites',
        baths: '4 En-Suite',
        ceiling: '4.5 m / 14.8 ft',
        garden: 'Rooftop terrace & pool'
      }
    }
  };

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const residenceType = tab.getAttribute('data-residence');
      const info = floorPlanData[residenceType];
      if (info) {
        floorplanImg.style.opacity = 0;
        setTimeout(() => {
          floorplanImg.src = info.img;
          floorplanTitle.textContent = translations[currentLang][info.titleKey] || info.titleKey;
          specArea.textContent = info.specs.area;
          specBeds.textContent = info.specs.beds;
          specBaths.textContent = info.specs.baths;
          specCeiling.textContent = info.specs.ceiling;
          specGarden.textContent = info.specs.garden;
          floorplanImg.style.opacity = 1;
        }, 300);
      }
    });
  });
});

// Window Load Preloader Fadeout
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => {
      preloader.style.opacity = '0';
      preloader.style.visibility = 'hidden';
    }, 1600);
  }
});
