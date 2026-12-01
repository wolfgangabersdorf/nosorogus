/**
 * Nosorogus Subpages Bilingual Engine (RU / EN)
 * Handles full translations for Privacy Policy & Support pages
 */
(function() {
  const docTranslations = {
    ru: {
      crumb_home: "Главная",
      crumb_privacy: "Политика конфиденциальности",
      crumb_support: "Поддержка разработчика",

      // Privacy Page
      privacy_badge: "Официальный регламент разработчика",
      privacy_title: "Политика конфиденциальности",
      privacy_lead: "Настоящая Политика конфиденциальности описывает порядок обработки и защиты информации при использовании мобильных игр и приложений, опубликованных студией Nosorogus в магазине Google Play.",
      
      priv_sec1_title: "Общие положения и область действия",
      priv_sec1_p1: "Настоящая Политика конфиденциальности распространяется на все мобильные игры и Android-приложения, опубликованные разработчиком Nosorogus в Google Play (включая Our Solar System, Mech Clash, Chef's Challenge: Meal Prep Sprint и другие проекты студии).",
      priv_sec1_p2: "Nosorogus не требует регистрации учетных записей и не собирает, не продает и не хранит на собственных серверах персональные данные пользователей (такие как имя, email, номер телефона или точная GPS-геолокация). При этом наши приложения, содержащие рекламу, интегрируют сторонние рекламные и платформенные SDK, которые могут автоматически обрабатывать технические и рекламные данные, как описано ниже.",

      priv_sec2_title: "Сбор данных и локальное хранилище",
      priv_sec2_p1: "Данные со стороны разработчика: наши приложения не запрашивают ввод персональной информации (имена, номера телефонов, адреса электронной почты, физические адреса или точные координаты GPS).",
      priv_sec2_p2: "Игровой прогресс и локальные данные: прогресс, рекорды, открытые предметы и настройки приложений сохраняются локально на вашем устройстве в стандартном внутреннем хранилище Android.",
      priv_sec2_callout: "Локальный контроль: поскольку игровой прогресс хранится локально на устройстве, очистка данных приложения или его удаление в настройках Android безвозвратно удалит локальные сохранения.",

      priv_sec3_title: "Сторонняя реклама и рекламные партнеры",
      priv_sec3_p1: "Для поддержания бесплатного доступа к приложениям в них может отображаться реклама сторонних рекламных сетей, включая Google AdMob, AppLovin и Яндекс.Рекламу (Yandex Ads).",
      priv_sec3_p2: "При работе этих SDK они могут автоматически собирать и передавать (в зашифрованном виде по протоколу HTTPS) определенные технические данные для показа и персонализации рекламы (где это разрешено), ограничения частоты показов, аналитики и защиты от мошенничества:",
      priv_ad_data_1: "Идентификаторы устройства и рекламы: Google Advertising ID (GAID), App Set ID и аналогичные идентификаторы SDK.",
      priv_ad_data_2: "Приблизительное местоположение: регион или город, определяемые по IP-адресу устройства.",
      priv_ad_data_3: "Взаимодействие с приложением и рекламой: показы, клики, просмотры рекламы с вознаграждением и базовые события запуска сессии.",
      priv_ad_data_4: "Техническая информация и диагностика: модель устройства, версия ОС, язык системы, параметры экрана, отчеты о сбоях и производительности SDK.",
      priv_sec3_p3: "Обработка данных указанными партнерами регулируется их собственными политиками конфиденциальности:",
      priv_partner_google_label: "Google AdMob и Google Play:",
      priv_partner_google_link: "Политика конфиденциальности Google",
      priv_partner_google_partners: "Как Google использует данные партнеров",
      priv_partner_applovin_label: "AppLovin:",
      priv_partner_applovin_link: "Политика конфиденциальности AppLovin",
      priv_partner_yandex_label: "Яндекс.Реклама (Yandex Ads):",
      priv_partner_yandex_link: "Политика конфиденциальности Яндекса",

      priv_sec4_title: "Согласие, отказ от персонализации и права пользователей",
      priv_sec4_p1: "Управление согласием (GDPR / ЕЭЗ / Великобритания): в регионах, где требуется согласие пользователя на персонализированную рекламу, в приложениях отображается окно запроса согласия (например, Google User Messaging Platform), позволяющее выбрать персонализированную или неперсонализированную рекламу либо изменить выбор.",
      priv_sec4_p2: "Отказ в настройках устройства: вы можете в любой момент сбросить или удалить рекламный идентификатор Google (Advertising ID) и отключить персонализацию рекламы в настройках Android (Настройки → Google → Реклама или Настройки → Конфиденциальность → Реклама).",

      priv_sec5_title: "Конфиденциальность детей (COPPA и Google Play Families)",
      priv_sec5_p1: "Мы соблюдаем требования закона COPPA и правила Google Play. Мы сознательно не собираем персональную информацию напрямую у детей младше 13 лет (или иного возраста, установленного местным законодательством).",
      priv_sec5_p2: "В приложениях, предназначенных для детей или семейной аудитории в Google Play, персонализированная поведенческая реклама отключается, и показывается только неперсонализированная реклама, соответствующая применимым требованиям. Если родители или опекуны считают, что ребенок предоставил персональные данные, свяжитесь с нами для их незамедлительного удаления.",

      priv_sec6_title: "Диагностика платформы, разрешения и удаление данных",
      priv_sec6_p1: "Google Play Services и встроенные медиа: Google Play может собирать агрегированную обезличенную техническую телеметрию (модель устройства, версия ОС, отчеты о сбоях) через Google Play Console. На сайте могут размещаться трейлеры YouTube, работа которых регулируется правилами Google / YouTube.",
      priv_sec6_p2: "Разрешения Android: приложения запрашивают только необходимые разрешения — доступ к интернету и состоянию сети (для загрузки рекламы, проверки подключения, перехода в Google Play и проверки обновлений) и вибрацию / тактильный отклик (для игрового отклика, где поддерживается).",
      priv_sec6_p3: "Удаление локальных данных: вы можете удалить все локально сохраненные данные приложения в любое время через Настройки Android → Приложения → выберите приложение Nosorogus → Хранилище и кэш → Очистить хранилище / Стереть данные. Сторонние рекламные партнеры хранят данные согласно собственным срокам хранения.",

      priv_sec7_title: "Обновления политики и контакты",
      priv_sec7_p1: "Политика конфиденциальности может периодически обновляться при выходе новых версий приложений, интеграции SDK или изменении законодательства. Все изменения публикуются на этой странице с указанием даты вступления в силу.",
      priv_sec7_p2: "По любым вопросам конфиденциальности или запросам на удаление данных свяжитесь с нами:",
      priv_contact_email_label: "Email по вопросам приватности:",
      priv_contact_label: "Поддержка разработчика:",
      priv_contact_link: "Перейти на страницу поддержки",

      // Support Page
      support_badge: "Прямая связь со студией",
      support_title: "Поддержка разработчика и контакты",
      support_lead: "Возникли вопросы по механике игр, нужна помощь в работе приложения на вашем устройстве или хотите предложить идею? Мы на связи и готовы помочь.",
      
      contact_card1_label: "Служба поддержки",
      contact_card1_sub: "Прямой почтовый ящик разработчика для сообщений об ошибках, вопросов и идей",
      contact_card2_label: "Официальный магазин",
      contact_card2_sub: "Следите за обновлениями, оценками и описанием релизов",
      contact_card3_label: "Охват",
      contact_card3_val: "Глобальная поддержка",
      contact_card3_sub: "Консультации на русском и английском языках",

      supp_sec1_title: "Помощь по приложениям и частые вопросы",
      supp_sec1_p1: "Ответы на популярные вопросы по нашим играм и приложениям:",
      faq1_q: "Chef's Challenge: как работает управление жестами?",
      faq1_a: "Игра использует сенсорные жесты Android: быстрые короткие свайпы по разделочной доске шинкуют ингредиенты, круговые движения перемешивают соусы, а касания переключают мощность конфорок. Убедитесь, что экран чист и сторонние приложения не перехватывают мультитач.",
      faq2_q: "Как сохраняется игровой прогресс?",
      faq2_a: "Ваши достижения, открытая посуда, прокачанные кухонные станции и рекорды сохраняются автоматически в защищенном локальном хранилище устройства после каждой кулинарной смены.",
      faq3_q: "Our Solar System: откуда берутся астрономические данные?",
      faq3_a: "Все научные параметры — диаметры планет, периоды обращения, расстояния, параметры атмосферы и количество спутников — собраны из проверенных астрономических баз данных и бюллетеней космических агентств (NASA / JPL).",
      faq4_q: "Поддерживаются ли планшеты и игра без интернета?",
      faq4_a: "Да! И Chef's Challenge, и Our Solar System полностью адаптированы под экраны планшетов и складных устройств, и полноценно работают в автономном режиме без подключения к сети.",

      supp_sec2_title: "Как отправить отчет об ошибке",
      supp_sec2_p1: "Если вы столкнулись со сбоем или графической ошибкой, краткое описание поможет выпустить исправление быстрее:",
      supp_step_1: "Название и версия приложения: укажите приложение и версию из Google Play.",
      supp_step_2: "Модель устройства и версия Android: например, Samsung Galaxy S23 или Xiaomi Pad на Android 13/14.",
      supp_step_3: "Шаги для воспроизведения: какие действия привели к ошибке (например, «во время 4-й волны заказов»).",
      supp_step_4: "Скриншот (по возможности): снимок экрана ускоряет диагностику.",

      supp_sec3_title: "Предложения и отзывы",
      supp_sec3_p1: "Мы открыты для предложений игроков и любителей космоса! Новые рецепты, механики готовки, космические объекты — присылайте ваши идеи на наш email.",
      supp_sec3_callout: "Мы читаем каждое письмо и учитываем пожелания игроков при планировании обновлений.",

      supp_sec4_title: "Поддержка разработчиков",
      supp_sec4_p1: "Вы можете поддержать разработчиков и дальнейшее развитие независимых мобильных игр и образовательных проектов через криптовалюту Monero (XMR). Все средства идут на разработку новых механик, контента и поддержание приложений без агрессивной рекламы.",
      supp_crypto_network: "Официальный кошелек XMR",
      btn_copy_address: "Копировать адрес",
      supp_crypto_footer: "Прямая поддержка разработчиков без платформенных комиссий и посредников. Спасибо за ваш вклад в развитие независимых проектов!"
    },
    en: {
      crumb_home: "Home",
      crumb_privacy: "Privacy Policy",
      crumb_support: "Developer Support",

      // Privacy Page
      privacy_badge: "Official Developer Policy",
      privacy_title: "Privacy Policy",
      privacy_lead: "This Privacy Policy describes our practices regarding the collection, use, and disclosure of information when you use mobile games and applications published by Nosorogus on Google Play.",
      
      priv_sec1_title: "Overview & Scope",
      priv_sec1_p1: "This Privacy Policy applies to all mobile games and Android applications published by Nosorogus on Google Play (including Our Solar System, Mech Clash, Chef's Challenge: Meal Prep Sprint, and other studio titles).",
      priv_sec1_p2: "Nosorogus does not require account registration and does not directly collect, sell, or store personal information such as your name, email address, phone number, or precise GPS location on proprietary servers. However, our free-to-play and ad-supported applications integrate third-party advertising and platform SDKs that may automatically process technical and advertising data as described below.",

      priv_sec2_title: "Information Collection & Local Storage",
      priv_sec2_p1: "Developer-Collected Data: Our applications do not ask you to enter personal data (names, phone numbers, email addresses, physical addresses, or precise GPS coordinates).",
      priv_sec2_p2: "Gameplay and Local Data: Game progress, high scores, unlocked items, and app preferences are stored locally on your device using standard Android internal storage.",
      priv_sec2_callout: "Local Control: Because your gameplay progress is saved locally on your device, clearing app data or uninstalling the app from your Android settings will permanently remove locally stored progress.",

      priv_sec3_title: "Third-Party Advertising & Partners",
      priv_sec3_p1: "To keep our apps accessible, we may display advertisements provided by third-party advertising networks, including Google AdMob, AppLovin, and Yandex Ads (Yandex Mobile Ads).",
      priv_sec3_p2: "When these SDKs are active, they may automatically collect and share certain technical data (encrypted in transit via HTTPS) for ad delivery, personalization (where permitted), frequency capping, analytics, and fraud prevention:",
      priv_ad_data_1: "Device and Advertising Identifiers: Google Advertising ID (GAID), App Set ID, and similar SDK-generated identifiers.",
      priv_ad_data_2: "Approximate Location: Coarse geographic region inferred from your IP address.",
      priv_ad_data_3: "App & Ad Interactions: Ad impressions, clicks, rewarded video completions, and basic app launch/session events.",
      priv_ad_data_4: "Device & Diagnostic Info: Device model, OS version, system language, screen parameters, and SDK crash/performance logs.",
      priv_sec3_p3: "Data processing by these partners is governed by their respective privacy policies:",
      priv_partner_google_label: "Google AdMob & Google Play:",
      priv_partner_google_link: "Google Privacy Policy",
      priv_partner_google_partners: "How Google uses data from partner apps",
      priv_partner_applovin_label: "AppLovin:",
      priv_partner_applovin_link: "AppLovin Privacy Policy",
      priv_partner_yandex_label: "Yandex Ads:",
      priv_partner_yandex_link: "Yandex Privacy Policy",

      priv_sec4_title: "Consent, Opt-Out & Regional Privacy Rights",
      priv_sec4_p1: "Consent Management (GDPR / EEA / UK): In regions where user consent is required for personalized advertising, our apps present a consent dialog (such as Google's User Messaging Platform) allowing you to choose between personalized and non-personalized ads or update your preferences.",
      priv_sec4_p2: "Opting Out via Device Settings: You can reset or delete your Google Advertising ID and opt out of personalized ads at any time in your Android device settings (Settings → Google → Ads, or Settings → Privacy → Ads).",

      priv_sec5_title: "Children's Privacy (COPPA & Families Compliance)",
      priv_sec5_p1: "We comply with the Children's Online Privacy Protection Act (COPPA) and applicable Google Play policies. We do not knowingly collect personal information directly from children under the age of 13 (or the minimum age required by local law).",
      priv_sec5_p2: "For applications designated for children or families on Google Play, personalized behavioral advertising is disabled and only non-personalized, age-appropriate ads are served in accordance with applicable regulations. If a parent or guardian believes their child has provided personal data, please contact us for prompt deletion.",

      priv_sec6_title: "Platform Diagnostics, Permissions & Data Deletion",
      priv_sec6_p1: "Google Play Services & Embedded Media: Google Play may collect aggregated, anonymized technical telemetry (device model, OS version, crash stack traces) via Google Play Console. Our website may also embed optional YouTube trailers governed by Google/YouTube privacy terms.",
      priv_sec6_p2: "Android App Permissions: Our apps request only necessary permissions — Internet & Network State (to load advertisements, check connectivity, open Google Play listings, and check for updates) and Haptic Feedback / Vibration (for tactile gameplay feedback where supported).",
      priv_sec6_p3: "Deleting Local Data: You can delete all locally saved app data at any time via Android Settings → Apps → select the Nosorogus app → Storage & Cache → Clear Storage / Clear Data. Third-party ad partners retain data according to their own retention schedules.",

      priv_sec7_title: "Changes to This Policy & Contact Information",
      priv_sec7_p1: "We may periodically update this Privacy Policy to reflect app updates, new SDK integrations, or regulatory changes. Any modifications will be posted directly to this page with an updated effective date.",
      priv_sec7_p2: "If you have questions, data deletion requests, or privacy inquiries regarding any Nosorogus application, please contact us:",
      priv_contact_email_label: "Privacy Email:",
      priv_contact_label: "Developer Support:",
      priv_contact_link: "Visit Developer Support Page",

      // Support Page
      support_badge: "Direct Studio Assistance",
      support_title: "Developer Support & Contact",
      support_lead: "Have questions regarding our gameplay mechanics, need assistance with your device, or want to suggest an improvement? We are here to help you get the most out of our releases.",
      
      contact_card1_label: "Support Inquiry",
      contact_card1_sub: "Direct developer mailbox for bugs, questions, and ideas",
      contact_card2_label: "Official Store",
      contact_card2_sub: "Check store updates, release notes, and ratings",
      contact_card3_label: "Coverage",
      contact_card3_val: "Global Support",
      contact_card3_sub: "Bilingual support in English and Russian",

      supp_sec1_title: "App Assistance & Quick Help",
      supp_sec1_p1: "Find answers to commonly asked questions about our titles:",
      faq1_q: "Chef's Challenge: How does gesture cooking work?",
      faq1_a: "Chef's Challenge uses tactile gesture swipes. Rapid short swipes on the cutting board slice ingredients, circular motions stir pots, and taps adjust flame burner levels. Ensure your screen is clean and multi-touch gestures aren't blocked by third-party navigation overlays.",
      faq2_q: "How is my game progress saved?",
      faq2_a: "Your kitchen progression, unlocked stoves, cookware upgrades, and high scores are saved locally in internal Android storage automatically after each prep shift or stage completion.",
      faq3_q: "Our Solar System: What sources are used for planetary data?",
      faq3_a: "All celestial data — including planetary diameters, orbital periods, semi-major axes, atmospheric compositions, and moon counts — are curated from verified astronomical repositories and space agency reference catalogs (NASA / JPL planetary factsheets).",
      faq4_q: "Do your apps support tablets, foldables, and offline play?",
      faq4_a: "Yes! Both Chef's Challenge and Our Solar System are optimized to adapt smoothly to tablet aspect ratios and foldable displays, and both function completely offline without requiring an active internet connection.",

      supp_sec2_title: "How to Report a Bug or Issue",
      supp_sec2_p1: "If you encounter an unexpected crash, visual glitch, or performance stutter, sending us a brief report helps us release an update swiftly:",
      supp_step_1: "App Name & Version: State which app and the installed version (visible in Google Play or Android App Info).",
      supp_step_2: "Device Model & OS: E.g., Samsung Galaxy S23, Google Pixel 8, or Xiaomi Pad running Android 13/14.",
      supp_step_3: "Steps to Reproduce: What actions were taken right before the issue occurred (e.g., \"during rush hour wave 4\", \"when tapping Neptune comparison view\").",
      supp_step_4: "Screenshots or Screen Recording (Optional): If visual, attaching a quick screenshot helps diagnose issues immediately.",

      supp_sec3_title: "Feature Requests & Suggestions",
      supp_sec3_p1: "We love hearing from passionate cooks and space enthusiasts! Whether you want new recipes, custom kitchen stations, deeper planetary atmosphere layers, or new astronomical objects, send your ideas to our mailbox.",
      supp_sec3_callout: "We review every piece of feedback and prioritize upcoming features and balance tweaks based on player suggestions.",

      supp_sec4_title: "Support the Developers",
      supp_sec4_p1: "You can support the developers and the future development of our indie games and apps via Monero (XMR). All contributions directly fund new game content, physics optimizations, and ad-free educational tools.",
      supp_crypto_network: "Official XMR Donation Wallet",
      btn_copy_address: "Copy Address",
      supp_crypto_footer: "Direct peer-to-peer developer support without platform intermediaries. Thank you for keeping indie apps alive!"
    }
  };

  function applyDocTranslations(lang) {
    if (!docTranslations[lang]) return;
    const dict = docTranslations[lang];
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    // Update page title
    if (document.querySelector(".doc-title")) {
      const titleKey = document.querySelector(".doc-title").getAttribute("data-i18n");
      if (titleKey && dict[titleKey]) {
        document.title = `${dict[titleKey]} — Nosorogus`;
      }
    }
  }

  // Hook into language switcher buttons
  const langBtns = document.querySelectorAll(".lang-btn");
  langBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      applyDocTranslations(lang);
    });
  });

  // Setup copy address button
  function initCopyButton() {
    const copyBtn = document.getElementById("btnCopyXmr");
    const addrField = document.getElementById("xmrAddressText");
    if (!copyBtn || !addrField) return;

    copyBtn.addEventListener("click", async () => {
      const textToCopy = addrField.textContent.trim();
      let copied = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(textToCopy);
          copied = true;
        }
      } catch (e) {
        // Fallback below
      }

      if (!copied) {
        try {
          const textarea = document.createElement("textarea");
          textarea.value = textToCopy;
          textarea.style.position = "fixed";
          textarea.style.opacity = "0";
          document.body.appendChild(textarea);
          textarea.focus();
          textarea.select();
          document.execCommand("copy");
          document.body.removeChild(textarea);
          copied = true;
        } catch (err) {
          console.error("Copy failed:", err);
        }
      }

      if (copied) {
        const currentLang = document.documentElement.lang || "en";
        copyBtn.textContent = currentLang === "ru" ? "Скопировано! ✓" : "Copied! ✓";
        copyBtn.classList.add("copied");
        setTimeout(() => {
          const dict = docTranslations[document.documentElement.lang] || docTranslations.en;
          copyBtn.textContent = dict.btn_copy_address || "Copy Address";
          copyBtn.classList.remove("copied");
        }, 2200);
      }
    });
  }

  // Apply on load based on document lang or initial detection
  document.addEventListener("DOMContentLoaded", () => {
    const activeLang = document.documentElement.lang || (window.__initialLang || "en");
    applyDocTranslations(activeLang);
    initCopyButton();
  });
})();
