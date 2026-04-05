(function () {
  const SUPPORTED_LANGS = ["en", "ru", "ka"];
  const FLAG_LANGS = [
    { code: "en", label: "English", short: "EN", img: "/assets/img/en.png" },
    { code: "ru", label: "Russian", short: "RU", img: "/assets/img/ru.png" },
    { code: "ka", label: "Georgian", short: "KA", img: "/assets/img/georgia.png" }
  ];

  const UI_LABELS = {
    en: {
      openMenu: "Open menu",
      skip: "Skip to main content",
      langSwitcher: "Language switcher",
      topLinks: "Top links"
    },
    ru: {
      openMenu: "Открыть меню",
      skip: "Перейти к основному содержимому",
      langSwitcher: "Переключатель языка",
      topLinks: "Верхние ссылки"
    },
    ka: {
      openMenu: "მენიუს გახსნა",
      skip: "მთავარ შიგთავსზე გადასვლა",
      langSwitcher: "ენის გადამრთველი",
      topLinks: "ზედა ბმულები"
    }
  };

  const I18N = {
    ru: {
      "Home": "Главная",
      "About us": "О нас",
      "Contacts": "Контакты",
      "WAX TYPES": "ВИДЫ ВОСКА",
      "SPECIAL WAXES BY APPLICATION": "СПЕЦИАЛЬНЫЕ ВОСКИ ПО ПРИМЕНЕНИЮ",
      "Wax types": "Виды воска",
      "Special waxes by application": "Специальные воски по применению",
      "READ MORE": "ПОДРОБНЕЕ",
      "Supplier of petroleum, natural and synthetic waxes. Manufacturer of wax blends.": "Поставщик нефтяных, натуральных и синтетических восков. Производитель восковых смесей.",
      "SPECIAL WAXES ACCORDING TO THE APPLICATION": "СПЕЦИАЛЬНЫЕ ВОСКИ ПО ОБЛАСТИ ПРИМЕНЕНИЯ",
      "Explore our wax solutions grouped by end-use. Choose an application to see recommended products and blends.": "Изучите наши восковые решения по сферам применения. Выберите область, чтобы увидеть рекомендуемые продукты и смеси.",
      "Paper and Packaging": "Бумага и упаковка",
      "Vineyards and Orchards": "Виноградники и сады",
      "Rubber industry": "Резиновая промышленность",
      "Production of candles": "Производство свечей",
      "Textile industry": "Текстильная промышленность",
      "Other applications": "Другие применения",
      "TYPES OF WAX": "ВИДЫ ВОСКА",
      "PETROLEUM BASED WAXES": "НЕФТЯНЫЕ ВОСКИ",
      "NATURAL WAXES": "НАТУРАЛЬНЫЕ ВОСКИ",
      "SYNTHETIC WAXES": "СИНТЕТИЧЕСКИЕ ВОСКИ",
      "Paraffin wax": "Парафиновый воск",
      "Slack wax": "Слэк-воск",
      "Petroleum jelly": "Вазелин",
      "Microcrystalline wax": "Микрокристаллический воск",
      "Petrolatum": "Петролатум",
      "RAL-certified wax": "Воск с сертификацией RAL",
      "Beeswax": "Пчелиный воск",
      "Soy wax": "Соевый воск",
      "Palm wax": "Пальмовый воск",
      "Carnauba wax": "Карнаубский воск",
      "Candelilla wax": "Канделильский воск",
      "Other natural waxes": "Другие натуральные воски",
      "Polyethylene wax": "Полиэтиленовый воск",
      "Fischer–Tropsch wax": "Воск Фишера–Тропша",
      "Other synthetic waxes": "Другие синтетические воски",
      "100% NATURAL WAX BLENDS YUCCA →": "100% НАТУРАЛЬНЫЕ ВОСКОВЫЕ СМЕСИ YUCCA →",
      "Candle House🕯️ - supplier of paraffin wax, manufacturer of wax blends": "Candle House🕯️ - поставщик парафинового воска, производитель восковых смесей",
      "We provide consistent wax quality, reliable logistics and product support for industrial applications. Our portfolio includes petroleum based waxes, natural waxes, synthetic waxes and custom blends.": "Мы обеспечиваем стабильное качество воска, надежную логистику и поддержку продукции для промышленных применений. Наш ассортимент включает нефтяные, натуральные, синтетические воски и индивидуальные смеси.",
      "MENU": "МЕНЮ",
      "All rights reserved.": "Все права защищены.",
      "About Us": "О нас",
      "Candle House is a supplier of petroleum, natural and synthetic waxes, providing reliable logistics and high-quality blends for industrial use.": "Candle House - поставщик нефтяных, натуральных и синтетических восков, обеспечивающий надежную логистику и высококачественные смеси для промышленности.",
      "Our company specializes in sourcing and manufacturing wax solutions tailored to multiple industries including candle production, packaging, rubber and textiles.": "Наша компания специализируется на поставке и производстве восковых решений для разных отраслей, включая производство свечей, упаковку, резину и текстиль.",
      "We maintain long-term partnerships with refineries and producers, ensuring stable supply and consistent product quality.": "Мы поддерживаем долгосрочные партнерства с НПЗ и производителями, обеспечивая стабильные поставки и неизменное качество продукции.",
      "Reliable wax supplier and manufacturer": "Надежный поставщик и производитель воска",
      "Candle House supplies petroleum, natural and synthetic waxes, as well as tailor-made wax blends for industrial applications.": "Candle House поставляет нефтяные, натуральные и синтетические воски, а также индивидуальные восковые смеси для промышленного применения.",
      "Our production and logistics network allows us to deliver consistent quality and reliable supply to partners worldwide.": "Наша производственная и логистическая сеть позволяет обеспечивать стабильное качество и надежные поставки партнерам по всему миру.",
      "Industries we serve": "Отрасли, которые мы обслуживаем",
      "Candle production": "Производство свечей",
      "Packaging and paper": "Упаковка и бумага",
      "Textile manufacturing": "Текстильное производство",
      "Other industrial uses": "Другие промышленные применения",
      "Global logistics and partnerships": "Глобальная логистика и партнерства",
      "We maintain long-term partnerships with refineries and producers, ensuring stable supply and competitive pricing.": "Мы поддерживаем долгосрочные партнерства с НПЗ и производителями, обеспечивая стабильные поставки и конкурентные цены.",
      "Our logistics network guarantees fast and secure deliveries across Europe and international markets.": "Наша логистическая сеть гарантирует быстрые и безопасные поставки по Европе и на международные рынки.",
      "Contacts": "Контакты",
      "Get in touch with our team for product inquiries, logistics information or partnership opportunities.": "Свяжитесь с нашей командой по вопросам продукции, логистики или партнерства.",
      "Phone": "Телефон",
      "Email": "Эл. почта",
      "Address": "Адрес",
      "Working Hours": "Часы работы",
      "Mon – Fri / 09:00 – 18:00": "Пн – Пт / 09:00 – 18:00",
      "Our location": "Наше местоположение",
      "Technical specifications": "Технические характеристики",
      "Applications": "Применение",
      "Recommended wax types": "Рекомендуемые виды воска",
      "Request quotation": "Запросить предложение",
      "Need pricing or datasheet?": "Нужны цены или спецификация?",
      "Need candle wax pricing?": "Нужны цены на свечной воск?",
      "Contact us": "Связаться с нами",
      "Contact our sales team for detailed specifications.": "Свяжитесь с отделом продаж для получения подробных спецификаций.",
      "Contact our team for specifications, blending options and bulk pricing.": "Свяжитесь с нашей командой по спецификациям, вариантам смесей и оптовым ценам.",
      "Candle manufacturing": "Производство свечей",
      "Packaging coatings": "Упаковочные покрытия",
      "Hot melt adhesives": "Термоклеи",
      "Rubber processing": "Обработка резины",
      "Textile treatment": "Обработка текстиля",
      "Industrial lubrication": "Промышленная смазка",
      "Melting point:": "Температура плавления:",
      "Oil content:": "Содержание масла:",
      "Color:": "Цвет:",
      "Form:": "Форма:",
      "Packaging:": "Упаковка:",
      "Origin:": "Происхождение:",
      "Wax blends": "Восковые смеси",
      "Wax Types": "Виды воска",
      "Natural waxes": "Натуральные воски",
      "Petroleum based waxes": "Нефтяные воски",
      "Synthetic waxes": "Синтетические воски",
      "Paraffin Wax": "Парафиновый воск",
      "Slack Wax": "Слэк-воск",
      "Petroleum Jelly": "Вазелин",
      "Microcrystalline Wax": "Микрокристаллический воск",
      "Beeswax": "Пчелиный воск",
      "Soy Wax": "Соевый воск",
      "Palm Wax": "Пальмовый воск",
      "Yucca Wax Blends": "Восковые смеси Yucca",
      "Polyethylene Wax": "Полиэтиленовый воск",
      "Fischer–Tropsch Wax": "Воск Фишера–Тропша",
      "Other Synthetic Waxes": "Другие синтетические воски",
      "Paper and Packaging Waxes": "Воски для бумаги и упаковки",
      "Vineyards and Orchards Waxes": "Воски для виноградников и садов",
      "Rubber Industry Waxes": "Воски для резиновой промышленности",
      "Wax for Candle Production": "Воск для производства свечей",
      "High-quality petroleum paraffin wax": "Высококачественный нефтяной парафиновый воск",
      "High-quality petroleum Slack Wax": "Высококачественный нефтяной слэк-воск",
      "High-quality Petroleum Jelly": "Высококачественный вазелин",
      "High-quality Microcrystalline Wax": "Высококачественный микрокристаллический воск",
      "High-quality beeswax": "Высококачественный пчелиный воск",
      "High-quality Soy Wax": "Высококачественный соевый воск",
      "High-quality Palm Wax": "Высококачественный пальмовый воск",
      "High-quality Yucca Wax Blends": "Высококачественные смеси восков Yucca",
      "High-quality Polyethylene Wax": "Высококачественный полиэтиленовый воск",
      "High-quality Fischer–Tropsch Wax": "Высококачественный воск Фишера–Тропша",
      "High-quality Other Synthetic Waxes": "Высококачественные другие синтетические воски",
      "Wax solutions for paper coating, moisture protection and packaging preservation.": "Восковые решения для покрытия бумаги, защиты от влаги и сохранности упаковки.",
      "Protective wax coatings for agricultural applications.": "Защитные восковые покрытия для сельскохозяйственного применения.",
      "Process and protection waxes for rubber manufacturing.": "Технологические и защитные воски для производства резины.",
      "Optimized wax solutions for candle makers": "Оптимизированные восковые решения для производителей свечей",
      "Wax treatments for textile processing and finishing.": "Восковая обработка для текстильной переработки и отделки.",
      "Custom wax solutions for specialized industrial needs.": "Индивидуальные восковые решения для специализированных промышленных задач.",
      "PAGE H1": "Заголовок страницы",
      "Candle-making supplies, molds, and decorative candles for home and business.": "Товары для изготовления свечей, формы и декоративные свечи для дома и бизнеса.",
      "Candle-making supplies and decorative candles for home and business.": "Материалы для свечей и декоративные свечи для дома и бизнеса.",
      "Decorative candles, candle molds, and candle-making supplies in Tbilisi.": "Декоративные свечи, формы и материалы для свечей в Тбилиси.",
      "LEARN MORE": "УЗНАТЬ БОЛЬШЕ",
      "Candle waxes": "Свечные воски",
      "Molds & tools": "Формы и инструменты",
      "Natural options for handmade candles": "Натуральные варианты для свечей ручной работы",
      "POPULAR CANDLE CATEGORIES": "ПОПУЛЯРНЫЕ КАТЕГОРИИ СВЕЧЕЙ",
      "Explore the products Candle House customers ask for most: waxes, molds, supplies, and decorative candle options.": "Посмотрите товары, которые чаще всего заказывают клиенты Candle House: воски, формы, расходники и декоративные свечи.",
      "CANDLE MATERIALS": "МАТЕРИАЛЫ ДЛЯ СВЕЧЕЙ",
      "Candle House🕯️ - decorative candles and candle-making supplies": "Candle House🕯️ - декоративные свечи и материалы для их изготовления",
      "We help customers choose candle products for home and business: finished candles, molds, and raw materials. Message us on WhatsApp or Viber for quick ordering and product advice.": "Мы помогаем выбрать свечные товары для дома и бизнеса: готовые свечи, формы и сырье. Напишите нам в WhatsApp или Viber для быстрого заказа и консультации.",
      "For orders or product information, contact Candle House directly by phone, WhatsApp, or Viber. We reply quickly and help you choose the right products.": "Для заказа или информации о товарах свяжитесь с Candle House по телефону, WhatsApp или Viber. Мы отвечаем быстро и помогаем выбрать нужные продукты.",
      "WhatsApp": "WhatsApp",
      "Viber": "Viber",
      "Our location in Tbilisi": "Наше местоположение в Тбилиси",
      "What customers buy from us": "Что у нас покупают клиенты",
      "Reliable candle supplier in Tbilisi": "Надежный поставщик свечей в Тбилиси",
      "Simple ordering and real support": "Простой заказ и реальная поддержка"
      ,
      "For orders or product information, contact Candle House directly by phone, WhatsApp, Viber, or Facebook. We reply quickly and help you choose the right products.": "Для заказа или информации о товарах свяжитесь с Candle House по телефону, WhatsApp, Viber или Facebook. Мы отвечаем быстро и помогаем выбрать нужные продукты.",
      "Facebook": "Facebook",
      "Santlis Sakhli": "Santlis Sakhli",
      "Phone / WhatsApp / Viber:": "Телефон / WhatsApp / Viber:",
      "Phone:": "Телефон:",
      "Address: 150 Tsereteli Ave, Tbilisi": "Адрес: пр. Церетели 150, Тбилиси",
      "Order / Get Info": "Заказать / Получить информацию",
      "Need product info or pricing?": "Нужна информация о товарах или цены?",
      "Need product info or prices?": "Нужна информация о товарах или цены?",
      "Candle House is a Tbilisi-based candle store focused on decorative candles, molds, and trusted candle-making supplies.": "Candle House — магазин свечей в Тбилиси, ориентированный на декоративные свечи, формы и надежные материалы для изготовления свечей.",
      "We serve both hobby makers and small businesses with practical candle products, ready-to-use materials, and everyday support for orders.": "Мы работаем как с любителями, так и с малым бизнесом, предлагая практичные свечные товары, готовые материалы и ежедневную поддержку по заказам.",
      "If you need help choosing products, contact us by phone, WhatsApp, or Viber and we will guide you quickly.": "Если вам нужна помощь с выбором товаров, свяжитесь с нами по телефону, WhatsApp или Viber — мы быстро подскажем.",
      "Candle House supplies decorative candles, candle molds, wicks, and candle-making materials.": "Candle House предлагает декоративные свечи, формы для свечей, фитили и материалы для изготовления свечей.",
      "We focus on practical quality, fair pricing, and simple ordering through direct communication.": "Мы делаем упор на практичное качество, честные цены и простой заказ через прямое общение.",
      "Tell us what you need and we will recommend products based on your candle type, mold size, and budget.": "Расскажите, что вам нужно, и мы порекомендуем товары по типу свечи, размеру формы и вашему бюджету.",
      "You can contact us directly by phone, WhatsApp, or Viber. We are located in Tbilisi, near 150 Tsereteli Ave.": "Вы можете связаться с нами напрямую по телефону, WhatsApp или Viber. Мы находимся в Тбилиси, рядом с проспектом Церетели, 150.",
      "Slack wax is an unrefined petroleum wax with higher oil content, commonly used as a raw material for further wax processing.": "Слэк-воск — это неочищенный нефтяной воск с повышенным содержанием масла, который часто используется как сырье для дальнейшей переработки.",
      "It is suitable for candle blending, waterproof coatings, and industrial impregnation applications.": "Он подходит для свечных смесей, влагозащитных покрытий и задач промышленной пропитки."
      ,
      "Applications include food wrapping, corrugated boards, laminated paper and industrial packaging materials.": "Сферы применения включают пищевую упаковку, гофрокартон, ламинированную бумагу и промышленную упаковку.",
      "Beeswax is a natural wax produced by honey bees, valued for its clean burn and natural aroma.": "Пчелиный воск — натуральный воск, производимый пчелами, ценится за чистое горение и натуральный аромат.",
      "Custom blends are available upon request based on technical specifications.": "Индивидуальные смеси доступны по запросу на основе технических требований.",
      "Custom formulations are available based on performance requirements.": "Индивидуальные формулы доступны с учетом требований к характеристикам.",
      "Explore our portfolio of petroleum, natural and synthetic waxes designed for industrial and commercial applications.": "Изучите наш ассортимент нефтяных, натуральных и синтетических восков для промышленных и коммерческих применений.",
      "Fischer–Tropsch wax is a high-performance synthetic wax produced via gas-to-liquid technology.": "Воск Фишера–Тропша — высокоэффективный синтетический воск, получаемый по технологии gas-to-liquid.",
      "It improves hardness, abrasion resistance and processing performance.": "Он улучшает твердость, стойкость к истиранию и технологичность.",
      "It is commonly used in container candles and aromatherapy products.": "Он часто используется в контейнерных свечах и товарах для ароматерапии.",
      "It is ideal for decorative candles and molded candle production.": "Он идеально подходит для декоративных свечей и производства формовых свечей.",
      "It is used in cosmetics, adhesives, rubber processing and industrial coatings.": "Он используется в косметике, клеях, переработке резины и промышленных покрытиях.",
      "It is widely used in premium candles, cosmetics and pharmaceutical products.": "Он широко используется в премиальных свечах, косметике и фармацевтической продукции.",
      "It offers high melting point, hardness and superior chemical stability.": "Он обеспечивает высокую температуру плавления, твердость и отличную химическую стабильность.",
      "Microcrystalline wax features fine crystal structure and high flexibility compared to paraffin wax.": "Микрокристаллический воск имеет мелкокристаллическую структуру и более высокую гибкость по сравнению с парафином.",
      "Natural waxes provide eco-friendly and sustainable solutions for premium candle and cosmetic production.": "Натуральные воски обеспечивают экологичные и устойчивые решения для производства премиальных свечей и косметики.",
      "Our paraffin wax grades are sourced from trusted refineries and available in multiple oil contents and melting ranges.": "Наши марки парафина поставляются с проверенных НПЗ и доступны с разным содержанием масла и диапазонами плавления.",
      "Our wax portfolio supports pillar, container, votive and decorative candle production.": "Наш ассортимент восков подходит для столбиковых, контейнерных, вотивных и декоративных свечей.",
      "Our waxes are widely used in the paper and packaging industry to improve water resistance, flexibility and product durability.": "Наши воски широко применяются в бумажной и упаковочной промышленности для повышения влагостойкости, гибкости и долговечности продукции.",
      "Palm wax is a natural wax obtained from palm oil, known for its crystalline finish and hardness.": "Пальмовый воск — натуральный воск из пальмового масла, известный кристаллической текстурой и твердостью.",
      "Paraffin wax is widely used in candle production, packaging coatings and industrial processing. It offers consistent melting point, color stability and excellent burning properties.": "Парафин широко используется в производстве свечей, упаковочных покрытиях и промышленной переработке. Он обеспечивает стабильную температуру плавления, стабильность цвета и отличные свойства горения.",
      "Petroleum waxes are widely used in candle manufacturing, packaging and industrial coatings.": "Нефтяные воски широко используются в производстве свечей, упаковке и промышленных покрытиях.",
      "Polyethylene wax is a synthetic wax used in plastics, coatings and adhesives.": "Полиэтиленовый воск — синтетический воск, применяемый в пластиках, покрытиях и клеях.",
      "Soy wax is a vegetable wax derived from soybean oil, offering eco-friendly and biodegradable properties.": "Соевый воск — растительный воск из соевого масла, обладающий экологичностью и биоразлагаемостью.",
      "Specialized waxes are used to protect vines and fruit trees from environmental damage, pests and dehydration.": "Специализированные воски используются для защиты виноградников и плодовых деревьев от внешних повреждений, вредителей и обезвоживания.",
      "Synthetic waxes offer high melting points, durability and advanced industrial performance.": "Синтетические воски обеспечивают высокие температуры плавления, долговечность и высокую производительность в промышленности.",
      "Textile waxes enhance fabric strength, lubrication and finishing performance during production.": "Текстильные воски улучшают прочность тканей, смазывание и качество отделки в процессе производства.",
      "They are used in weaving, yarn processing and industrial textile coating applications.": "Они используются в ткачестве, обработке пряжи и промышленных текстильных покрытиях.",
      "They are widely used in tire manufacturing and industrial rubber product production.": "Они широко применяются в производстве шин и промышленных резиновых изделий.",
      "They combine plant-based waxes to achieve optimal burning, fragrance retention and texture.": "Они сочетают растительные воски для оптимального горения, удержания аромата и текстуры.",
      "They ensure plant durability and crop quality through seasonal protection coatings.": "Они обеспечивают стойкость растений и качество урожая за счет сезонных защитных покрытий.",
      "Waxes play a critical role in rubber processing by improving surface protection, elasticity and aging resistance.": "Воски играют важную роль в переработке резины, улучшая защиту поверхности, эластичность и стойкость к старению.",
      "We offer refined paraffin, natural blends and specialty additives for improved burn performance, fragrance retention and surface finish.": "Мы предлагаем очищенный парафин, натуральные смеси и специальные добавки для улучшения горения, удержания аромата и качества поверхности.",
      "We supply a range of specialty synthetic waxes tailored to industrial applications.": "Мы поставляем ряд специализированных синтетических восков для промышленных задач.",
      "We supply high-quality waxes specifically designed for candle manufacturing and blending.": "Мы поставляем высококачественные воски, специально разработанные для производства и смешивания свечей.",
      "We supply waxes for diverse applications including polishes, adhesives, cosmetics bases and industrial coatings.": "Мы поставляем воски для различных применений, включая полироли, клеи, основы для косметики и промышленные покрытия.",
      "Yucca blends are 100% natural wax mixtures designed for premium candle performance.": "Смеси Yucca — это 100% натуральные восковые смеси, созданные для премиального качества свечей.",
      "View all wax types": "Посмотреть все виды воска",
      "Page intro text goes here.": "Здесь будет вводный текст страницы.",
      "Page content goes here.": "Здесь будет содержимое страницы.",
      "Facebook:": "Facebook:",
      "WhatsApp:": "WhatsApp:",
      "Viber:": "Viber:",
      "Decorative candles": "Декоративные свечи",
      "Molds and forms": "Формы и молды",
      "Paraffin and base waxes": "Парафин и базовые воски",
      "Natural candle waxes": "Натуральные воски для свечей",
      "Specialty materials": "Специализированные материалы",
      "Fast order support": "Быстрая поддержка заказа",
      "Yucca blends": "Смеси Yucca",
      "Skip to main content": "Перейти к основному содержимому",
      "Candle House - decorative candles and candle-making supplies": "Candle House - декоративные свечи и материалы для изготовления свечей",
      "Candle House Template - Candle House": "Шаблон Candle House - Candle House",
      "Candle-making supplies and decorative candles for home and business. Manufacturer of wax blends.": "Материалы для свечей и декоративные свечи для дома и бизнеса. Производитель восковых смесей.",
      "150 Tsereteli Ave, Tbilisi": "пр. Церетели 150, Тбилиси",
      "About Us – Candle House": "О нас - Candle House",
      "Contacts – Candle House": "Контакты - Candle House",
      "Wax Types – Candle House": "Виды воска - Candle House",
      "Natural waxes - Candle House": "Натуральные воски - Candle House",
      "Petroleum based waxes - Candle House": "Нефтяные воски - Candle House",
      "Synthetic waxes - Candle House": "Синтетические воски - Candle House",
      "Special waxes by application - Candle House": "Специальные воски по применению - Candle House",
      "Paraffin Wax – Candle House": "Парафиновый воск - Candle House",
      "Slack Wax – Candle House": "Слэк-воск - Candle House",
      "Petroleum Jelly - Candle House": "Вазелин - Candle House",
      "Microcrystalline Wax – Candle House": "Микрокристаллический воск - Candle House",
      "Beeswax – Candle House": "Пчелиный воск - Candle House",
      "Soy Wax – Candle House": "Соевый воск - Candle House",
      "Palm Wax – Candle House": "Пальмовый воск - Candle House",
      "Yucca Wax Blends – Candle House": "Смеси восков Yucca - Candle House",
      "Polyethylene Wax – Candle House": "Полиэтиленовый воск - Candle House",
      "Fischer–Tropsch Wax – Candle House": "Воск Фишера-Тропша - Candle House",
      "Other Synthetic Waxes – Candle House": "Другие синтетические воски - Candle House",
      "Paper and Packaging Waxes – Candle House": "Воски для бумаги и упаковки - Candle House",
      "Vineyards and Orchards Waxes – Candle House": "Воски для виноградников и садов - Candle House",
      "Rubber Industry Waxes - Candle House": "Воски для резиновой промышленности - Candle House",
      "Wax for Candle Production – Candle House": "Воск для производства свечей - Candle House",
      "Other Wax Applications - Candle House": "Другие применения воска - Candle House",
      "Textile Industry Waxes - Candle House": "Воски для текстильной промышленности - Candle House",
      "Bags": "Мешки",
      "Blocks / Pellets": "Блоки / пеллеты",
      "Drums / Containers": "Бочки / контейнеры",
      "Flakes": "Хлопья",
      "Granules": "Гранулы",
      "Granules / Pastilles": "Гранулы / пастилки",
      "Pellets / Powder": "Пеллеты / порошок",
      "Powder / Pellets": "Порошок / пеллеты",
      "Slabs": "Плиты",
      "Slabs / Flakes": "Плиты / хлопья",
      "Slabs / Pellets": "Плиты / пеллеты",
      "Slabs / granules": "Плиты / гранулы",
      "Cream white": "Кремово-белый",
      "Off-white": "Молочно-белый",
      "White": "Белый",
      "White / Translucent": "Белый / полупрозрачный",
      "White / Yellow": "Белый / желтый",
      "White / amber": "Белый / янтарный",
      "White / semi-refined": "Белый / полуочищенный",
      "Yellow / Brown": "Желтый / коричневый",
      "Yellow / White": "Желтый / белый",
      "High": "Высокий",
      "Low": "Низкий",
      "Natural": "Натуральный",
      "Custom": "Индивидуально",
      "Natural Vegetable Oil": "Натуральное растительное масло",
      "Plant-based blend": "Смесь на растительной основе",
      "EU": "ЕС",
      "EU / Africa": "ЕС / Африка",
      "EU / Asia": "ЕС / Азия",
      "EU / China": "ЕС / Китай",
      "EU / Global": "ЕС / глобальный",
      "EU / Middle East": "ЕС / Ближний Восток",
      "EU / South africa": "ЕС / Южная Африка",
      "EU / USA": "ЕС / США",
      "USA / EU": "США / ЕС",
      "Southeast Asia": "Юго-Восточная Азия",
      "Semi - solid": "Полутвердый",
      "20 kg box": "20 кг коробка",
      "25 kg bags": "мешки по 25 кг",
      "38 – 60°C": "38 – 60°C",
      "42 – 52°C": "42 – 52°C",
      "48 – 58°C": "48 – 58°C",
      "48 – 60°C": "48 – 60°C",
      "54 – 60°C": "54 – 60°C",
      "54 – 64°C": "54 – 64°C",
      "62 – 65°C": "62 – 65°C",
      "63 – 93°C": "63 – 93°C",
      "95 – 115°C": "95 – 115°C",
      "100 – 115°C": "100 – 115°C",
      "V": "V",
      "f": "f"
    },
    ka: {
      "Home": "მთავარი",
      "About us": "ჩვენ შესახებ",
      "Contacts": "კონტაქტი",
      "WAX TYPES": "ცვილის ტიპები",
      "SPECIAL WAXES BY APPLICATION": "სპეციალური ცვილები გამოყენების მიხედვით",
      "Wax types": "ცვილის ტიპები",
      "Special waxes by application": "სპეციალური ცვილები გამოყენების მიხედვით",
      "READ MORE": "ვრცლად",
      "Supplier of petroleum, natural and synthetic waxes. Manufacturer of wax blends.": "ნავთობზე დაფუძნებული, ბუნებრივი და სინთეზური ცვილების მომწოდებელი. ცვილის ნარევების მწარმოებელი.",
      "SPECIAL WAXES ACCORDING TO THE APPLICATION": "სპეციალური ცვილები გამოყენების სფეროების მიხედვით",
      "Explore our wax solutions grouped by end-use. Choose an application to see recommended products and blends.": "გაეცანით ჩვენს ცვილის გადაწყვეტილებებს გამოყენების სფეროების მიხედვით. აირჩიეთ სფერო და ნახეთ რეკომენდებული პროდუქტები და ნარევები.",
      "Paper and Packaging": "ქაღალდი და შეფუთვა",
      "Vineyards and Orchards": "ვენახები და ბაღები",
      "Rubber industry": "რეზინის ინდუსტრია",
      "Production of candles": "სანთლების წარმოება",
      "Textile industry": "ტექსტილის ინდუსტრია",
      "Other applications": "სხვა გამოყენებები",
      "TYPES OF WAX": "ცვილის ტიპები",
      "PETROLEUM BASED WAXES": "ნავთობზე დაფუძნებული ცვილები",
      "NATURAL WAXES": "ბუნებრივი ცვილები",
      "SYNTHETIC WAXES": "სინთეზური ცვილები",
      "Paraffin wax": "პარაფინის ცვილი",
      "Slack wax": "სლექ ცვილი",
      "Petroleum jelly": "ვაზელინი",
      "Microcrystalline wax": "მიკროკრისტალური ცვილი",
      "Petrolatum": "პეტროლატუმი",
      "RAL-certified wax": "RAL-სერტიფიცირებული ცვილი",
      "Beeswax": "ფუტკრის ცვილი",
      "Soy wax": "სოიოს ცვილი",
      "Palm wax": "პალმის ცვილი",
      "Carnauba wax": "კარნაუბას ცვილი",
      "Candelilla wax": "კანდელილას ცვილი",
      "Other natural waxes": "სხვა ბუნებრივი ცვილები",
      "Polyethylene wax": "პოლიეთილენის ცვილი",
      "Fischer–Tropsch wax": "ფიშერ-ტროპშის ცვილი",
      "Other synthetic waxes": "სხვა სინთეზური ცვილები",
      "100% NATURAL WAX BLENDS YUCCA →": "100% ბუნებრივი ცვილის ნარევები YUCCA →",
      "Candle House🕯️ - supplier of paraffin wax, manufacturer of wax blends": "Candle House🕯️ - პარაფინის ცვილის მომწოდებელი, ცვილის ნარევების მწარმოებელი",
      "We provide consistent wax quality, reliable logistics and product support for industrial applications. Our portfolio includes petroleum based waxes, natural waxes, synthetic waxes and custom blends.": "ჩვენ ვუზრუნველყოფთ სტაბილურ ხარისხს, სანდო ლოჯისტიკას და პროდუქტის მხარდაჭერას სამრეწველო გამოყენებისთვის. ჩვენი პორტფელი მოიცავს ნავთობზე დაფუძნებულ, ბუნებრივ, სინთეზურ ცვილებს და ინდივიდუალურ ნარევებს.",
      "MENU": "მენიუ",
      "All rights reserved.": "ყველა უფლება დაცულია.",
      "About Us": "ჩვენ შესახებ",
      "Candle House is a supplier of petroleum, natural and synthetic waxes, providing reliable logistics and high-quality blends for industrial use.": "Candle House არის ნავთობზე დაფუძნებული, ბუნებრივი და სინთეზური ცვილების მომწოდებელი, რომელიც უზრუნველყოფს სანდო ლოჯისტიკასა და მაღალი ხარისხის ნარევებს სამრეწველო გამოყენებისთვის.",
      "Our company specializes in sourcing and manufacturing wax solutions tailored to multiple industries including candle production, packaging, rubber and textiles.": "ჩვენი კომპანია სპეციალიზდება ცვილის გადაწყვეტილებების მომარაგებასა და წარმოებაში მრავალი ინდუსტრიისთვის, მათ შორის სანთლების, შეფუთვის, რეზინისა და ტექსტილის მიმართულებებით.",
      "We maintain long-term partnerships with refineries and producers, ensuring stable supply and consistent product quality.": "ჩვენ ვინარჩუნებთ გრძელვადიან პარტნიორობას გადამამუშავებელ ქარხნებთან და მწარმოებლებთან, რაც უზრუნველყოფს სტაბილურ მიწოდებასა და ხარისხს.",
      "Reliable wax supplier and manufacturer": "ცვილის სანდო მომწოდებელი და მწარმოებელი",
      "Candle House supplies petroleum, natural and synthetic waxes, as well as tailor-made wax blends for industrial applications.": "Candle House აწვდის ნავთობზე დაფუძნებულ, ბუნებრივ და სინთეზურ ცვილებს, ასევე ინდივიდუალურად შექმნილ ცვილის ნარევებს სამრეწველო გამოყენებისთვის.",
      "Our production and logistics network allows us to deliver consistent quality and reliable supply to partners worldwide.": "ჩვენი წარმოებისა და ლოჯისტიკის ქსელი გვაძლევს საშუალებას უზრუნველვყოთ სტაბილური ხარისხი და სანდო მიწოდება პარტნიორებისთვის მთელ მსოფლიოში.",
      "Industries we serve": "ინდუსტრიები, რომლებსაც ვემსახურებით",
      "Candle production": "სანთლების წარმოება",
      "Packaging and paper": "შეფუთვა და ქაღალდი",
      "Textile manufacturing": "ტექსტილის წარმოება",
      "Other industrial uses": "სხვა სამრეწველო გამოყენებები",
      "Global logistics and partnerships": "გლობალური ლოჯისტიკა და პარტნიორობები",
      "We maintain long-term partnerships with refineries and producers, ensuring stable supply and competitive pricing.": "ჩვენ ვინარჩუნებთ გრძელვადიან პარტნიორობას ქარხნებთან და მწარმოებლებთან, რაც უზრუნველყოფს სტაბილურ მიწოდებას და კონკურენტულ ფასებს.",
      "Our logistics network guarantees fast and secure deliveries across Europe and international markets.": "ჩვენი ლოჯისტიკური ქსელი უზრუნველყოფს სწრაფ და უსაფრთხო მიწოდებას ევროპასა და საერთაშორისო ბაზრებზე.",
      "Get in touch with our team for product inquiries, logistics information or partnership opportunities.": "დაგვიკავშირდით პროდუქტის, ლოჯისტიკური ინფორმაციის ან პარტნიორობის შესაძლებლობების შესახებ.",
      "Phone": "ტელეფონი",
      "Email": "ელ-ფოსტა",
      "Address": "მისამართი",
      "Working Hours": "სამუშაო საათები",
      "Mon – Fri / 09:00 – 18:00": "ორშ - პარ / 09:00 – 18:00",
      "Our location": "ჩვენი მდებარეობა",
      "Technical specifications": "ტექნიკური მახასიათებლები",
      "Applications": "გამოყენება",
      "Recommended wax types": "რეკომენდებული ცვილის ტიპები",
      "Request quotation": "ფასის მოთხოვნა",
      "Need pricing or datasheet?": "გჭირდებათ ფასი ან მონაცემთა ფურცელი?",
      "Need candle wax pricing?": "გჭირდებათ სანთლის ცვილის ფასი?",
      "Contact us": "დაგვიკავშირდით",
      "Contact our sales team for detailed specifications.": "დეტალური სპეციფიკაციების მისაღებად დაუკავშირდით ჩვენს გაყიდვების გუნდს.",
      "Contact our team for specifications, blending options and bulk pricing.": "დაგვიკავშირდით სპეციფიკაციების, ნარევის ვარიანტებისა და საბითუმო ფასების შესახებ.",
      "Candle manufacturing": "სანთლების წარმოება",
      "Packaging coatings": "შეფუთვის საფარები",
      "Hot melt adhesives": "თერმოდნობადი წებოები",
      "Rubber processing": "რეზინის დამუშავება",
      "Textile treatment": "ტექსტილის დამუშავება",
      "Industrial lubrication": "სამრეწველო ლუბრიკაცია",
      "Melting point:": "დნობის ტემპერატურა:",
      "Oil content:": "ზეთის შემცველობა:",
      "Color:": "ფერი:",
      "Form:": "ფორმა:",
      "Packaging:": "შეფუთვა:",
      "Origin:": "წარმოშობა:",
      "Wax blends": "ცვილის ნარევები",
      "Wax Types": "ცვილის ტიპები",
      "Natural waxes": "ბუნებრივი ცვილები",
      "Petroleum based waxes": "ნავთობზე დაფუძნებული ცვილები",
      "Synthetic waxes": "სინთეზური ცვილები",
      "Paraffin Wax": "პარაფინის ცვილი",
      "Slack Wax": "სლექ ცვილი",
      "Petroleum Jelly": "ვაზელინი",
      "Microcrystalline Wax": "მიკროკრისტალური ცვილი",
      "Beeswax": "ფუტკრის ცვილი",
      "Soy Wax": "სოიოს ცვილი",
      "Palm Wax": "პალმის ცვილი",
      "Yucca Wax Blends": "Yucca ცვილის ნარევები",
      "Polyethylene Wax": "პოლიეთილენის ცვილი",
      "Fischer–Tropsch Wax": "ფიშერ-ტროპშის ცვილი",
      "Other Synthetic Waxes": "სხვა სინთეზური ცვილები",
      "Paper and Packaging Waxes": "ცვილები ქაღალდისა და შეფუთვისთვის",
      "Vineyards and Orchards Waxes": "ცვილები ვენახებისა და ბაღებისთვის",
      "Rubber Industry Waxes": "ცვილები რეზინის ინდუსტრიისთვის",
      "Wax for Candle Production": "ცვილი სანთლების წარმოებისთვის",
      "High-quality petroleum paraffin wax": "მაღალი ხარისხის ნავთობზე დაფუძნებული პარაფინის ცვილი",
      "High-quality petroleum Slack Wax": "მაღალი ხარისხის ნავთობზე დაფუძნებული სლექ ცვილი",
      "High-quality Petroleum Jelly": "მაღალი ხარისხის ვაზელინი",
      "High-quality Microcrystalline Wax": "მაღალი ხარისხის მიკროკრისტალური ცვილი",
      "High-quality beeswax": "მაღალი ხარისხის ფუტკრის ცვილი",
      "High-quality Soy Wax": "მაღალი ხარისხის სოიოს ცვილი",
      "High-quality Palm Wax": "მაღალი ხარისხის პალმის ცვილი",
      "High-quality Yucca Wax Blends": "მაღალი ხარისხის Yucca ცვილის ნარევები",
      "High-quality Polyethylene Wax": "მაღალი ხარისხის პოლიეთილენის ცვილი",
      "High-quality Fischer–Tropsch Wax": "მაღალი ხარისხის ფიშერ-ტროპშის ცვილი",
      "High-quality Other Synthetic Waxes": "მაღალი ხარისხის სხვა სინთეზური ცვილები",
      "Wax solutions for paper coating, moisture protection and packaging preservation.": "ცვილის გადაწყვეტილებები ქაღალდის საფარისთვის, ტენიანობისგან დაცვისა და შეფუთვის შენარჩუნებისთვის.",
      "Protective wax coatings for agricultural applications.": "დამცავი ცვილის საფარები სასოფლო-სამეურნეო გამოყენებისთვის.",
      "Process and protection waxes for rubber manufacturing.": "ტექნოლოგიური და დამცავი ცვილები რეზინის წარმოებისთვის.",
      "Optimized wax solutions for candle makers": "ოპტიმიზებული ცვილის გადაწყვეტილებები სანთლების მწარმოებლებისთვის",
      "Wax treatments for textile processing and finishing.": "ცვილის დამუშავება ტექსტილის გადამუშავებისა და დასრულებისთვის.",
      "Custom wax solutions for specialized industrial needs.": "ინდივიდუალური ცვილის გადაწყვეტილებები სპეციალიზებული სამრეწველო საჭიროებებისთვის.",
      "PAGE H1": "გვერდის სათაური",
      "Candle-making supplies, molds, and decorative candles for home and business.": "სანთლის დასამზადებელი მასალები, ფორმები და დეკორატიული სანთლები სახლისა და ბიზნესისთვის.",
      "Candle-making supplies and decorative candles for home and business.": "სანთლის მასალები და დეკორატიული სანთლები სახლისა და ბიზნესისთვის.",
      "Decorative candles, candle molds, and candle-making supplies in Tbilisi.": "დეკორატიული სანთლები, სანთლის ფორმები და მასალები თბილისში.",
      "LEARN MORE": "ვრცლად",
      "Candle waxes": "სანთლის ცვილები",
      "Molds & tools": "ფორმები და ხელსაწყოები",
      "Natural options for handmade candles": "ბუნებრივი არჩევანი ხელნაკეთი სანთლებისთვის",
      "POPULAR CANDLE CATEGORIES": "პოპულარული კატეგორიები",
      "Explore the products Candle House customers ask for most: waxes, molds, supplies, and decorative candle options.": "გაეცანით პროდუქტებს, რომლებსაც Candle House-ის კლიენტები ყველაზე ხშირად ითხოვენ: ცვილები, ფორმები, მასალები და დეკორატიული სანთლები.",
      "CANDLE MATERIALS": "სანთლის მასალები",
      "Candle House🕯️ - decorative candles and candle-making supplies": "Candle House🕯️ - დეკორატიული სანთლები და სანთლის დასამზადებელი მასალები",
      "We help customers choose candle products for home and business: finished candles, molds, and raw materials. Message us on WhatsApp or Viber for quick ordering and product advice.": "ჩვენ ვეხმარებით კლიენტებს სანთლის პროდუქტების შერჩევაში სახლისა და ბიზნესისთვის: მზა სანთლები, ფორმები და ნედლეული. სწრაფი შეკვეთისთვის მოგვწერეთ WhatsApp-ზე ან Viber-ზე.",
      "For orders or product information, contact Candle House directly by phone, WhatsApp, or Viber. We reply quickly and help you choose the right products.": "შეკვეთისთვის ან პროდუქტის ინფორმაციისთვის დაუკავშირდით Candle House-ს ტელეფონით, WhatsApp-ით ან Viber-ით. სწრაფად გპასუხობთ და სწორი არჩევანის გაკეთებაში გეხმარებით.",
      "WhatsApp": "WhatsApp",
      "Viber": "Viber",
      "Our location in Tbilisi": "ჩვენი მდებარეობა თბილისში",
      "What customers buy from us": "რას ყიდულობენ ჩვენთან",
      "Reliable candle supplier in Tbilisi": "სანდო სანთლის მომწოდებელი თბილისში",
      "Simple ordering and real support": "მარტივი შეკვეთა და რეალური მხარდაჭერა"
      ,
      "For orders or product information, contact Candle House directly by phone, WhatsApp, Viber, or Facebook. We reply quickly and help you choose the right products.": "შეკვეთისთვის ან პროდუქტის ინფორმაციისთვის დაუკავშირდით Candle House-ს ტელეფონით, WhatsApp-ით, Viber-ით ან Facebook-ით. სწრაფად გპასუხობთ და სწორი არჩევანის გაკეთებაში გეხმარებით.",
      "Facebook": "Facebook",
      "Santlis Sakhli": "Santlis Sakhli",
      "Phone / WhatsApp / Viber:": "ტელეფონი / WhatsApp / Viber:",
      "Phone:": "ტელეფონი:",
      "Address: 150 Tsereteli Ave, Tbilisi": "მისამართი: წერეთლის გამზირი 150, თბილისი",
      "Order / Get Info": "შეკვეთა / ინფორმაციის მიღება",
      "Need product info or pricing?": "გჭირდებათ პროდუქტის ინფორმაცია ან ფასები?",
      "Need product info or prices?": "გჭირდებათ პროდუქტის ინფორმაცია ან ფასები?",
      "Candle House is a Tbilisi-based candle store focused on decorative candles, molds, and trusted candle-making supplies.": "Candle House არის თბილისში მდებარე სანთლის მაღაზია, რომელიც ორიენტირებულია დეკორატიულ სანთლებზე, ფორმებსა და სანდო დასამზადებელ მასალებზე.",
      "We serve both hobby makers and small businesses with practical candle products, ready-to-use materials, and everyday support for orders.": "ჩვენ ვემსახურებით როგორც ჰობი ოსტატებს, ასევე მცირე ბიზნესებს: პრაქტიკული სანთლის პროდუქტებით, მზად მასალებით და ყოველდღიური დახმარებით შეკვეთებისთვის.",
      "If you need help choosing products, contact us by phone, WhatsApp, or Viber and we will guide you quickly.": "თუ პროდუქტის არჩევაში დახმარება გჭირდებათ, დაგვიკავშირდით ტელეფონით, WhatsApp-ით ან Viber-ით და სწრაფად დაგეხმარებით.",
      "Candle House supplies decorative candles, candle molds, wicks, and candle-making materials.": "Candle House გთავაზობთ დეკორატიულ სანთლებს, სანთლის ფორმებს, ფითილებს და დასამზადებელ მასალებს.",
      "We focus on practical quality, fair pricing, and simple ordering through direct communication.": "ჩვენ ვფოკუსირდებით პრაქტიკულ ხარისხზე, სამართლიან ფასებზე და მარტივ შეკვეთაზე პირდაპირი კომუნიკაციით.",
      "Tell us what you need and we will recommend products based on your candle type, mold size, and budget.": "გვაცნობეთ რა გჭირდებათ და გირჩევთ პროდუქტებს სანთლის ტიპის, ფორმის ზომისა და ბიუჯეტის მიხედვით.",
      "You can contact us directly by phone, WhatsApp, or Viber. We are located in Tbilisi, near 150 Tsereteli Ave.": "შეგიძლიათ პირდაპირ დაგვიკავშირდეთ ტელეფონით, WhatsApp-ით ან Viber-ით. ვიმყოფებით თბილისში, წერეთლის გამზირის 150-ის სიახლოვეს.",
      "Slack wax is an unrefined petroleum wax with higher oil content, commonly used as a raw material for further wax processing.": "სლექ ცვილი არის გაუწმენდავი ნავთობზე დაფუძნებული ცვილი მაღალი ზეთის შემცველობით, რომელიც ხშირად გამოიყენება შემდგომი გადამუშავებისთვის როგორც ნედლეული.",
      "It is suitable for candle blending, waterproof coatings, and industrial impregnation applications.": "ის გამოდგება სანთლის ნარევებისთვის, წყალგამძლე საფარებისთვის და სამრეწველო იმპრეგნაციის გამოყენებებისთვის."
      ,
      "Applications include food wrapping, corrugated boards, laminated paper and industrial packaging materials.": "გამოყენება მოიცავს საკვების შეფუთვას, გოფრირებულ მუყაოს, ლამინირებულ ქაღალდს და სამრეწველო შესაფუთ მასალებს.",
      "Beeswax is a natural wax produced by honey bees, valued for its clean burn and natural aroma.": "ფუტკრის ცვილი ბუნებრივი ცვილია, რომელსაც ფუტკარი აწარმოებს და ფასდება სუფთა წვისა და ბუნებრივი არომატის გამო.",
      "Custom blends are available upon request based on technical specifications.": "ინდივიდუალური ნარევები ხელმისაწვდომია მოთხოვნის საფუძველზე ტექნიკური სპეციფიკაციების მიხედვით.",
      "Custom formulations are available based on performance requirements.": "ინდივიდუალური ფორმულაციები ხელმისაწვდომია შესრულების მოთხოვნების მიხედვით.",
      "Explore our portfolio of petroleum, natural and synthetic waxes designed for industrial and commercial applications.": "გაეცანით ნავთობზე დაფუძნებული, ბუნებრივი და სინთეზური ცვილების ჩვენს პორტფელს, რომელიც შექმნილია სამრეწველო და კომერციული გამოყენებისთვის.",
      "Fischer–Tropsch wax is a high-performance synthetic wax produced via gas-to-liquid technology.": "ფიშერ-ტროპშის ცვილი მაღალი წარმადობის სინთეზური ცვილია, რომელიც მიიღება gas-to-liquid ტექნოლოგიით.",
      "It improves hardness, abrasion resistance and processing performance.": "ის აუმჯობესებს სიმყარეს, ცვეთამედეგობას და დამუშავების ეფექტურობას.",
      "It is commonly used in container candles and aromatherapy products.": "ხშირად გამოიყენება კონტეინერულ სანთლებსა და არომათერაპიის პროდუქტებში.",
      "It is ideal for decorative candles and molded candle production.": "იდეალურია დეკორატიული სანთლებისა და ფორმაში ჩამოსხმული სანთლების წარმოებისთვის.",
      "It is used in cosmetics, adhesives, rubber processing and industrial coatings.": "გამოიყენება კოსმეტიკაში, წებებში, რეზინის დამუშავებასა და სამრეწველო საფარებში.",
      "It is widely used in premium candles, cosmetics and pharmaceutical products.": "ფართოდ გამოიყენება პრემიუმ სანთლებში, კოსმეტიკასა და ფარმაცევტულ პროდუქტებში.",
      "It offers high melting point, hardness and superior chemical stability.": "უზრუნველყოფს მაღალ დნობის ტემპერატურას, სიმყარეს და მაღალ ქიმიურ სტაბილურობას.",
      "Microcrystalline wax features fine crystal structure and high flexibility compared to paraffin wax.": "მიკროკრისტალურ ცვილს აქვს წვრილი კრისტალური სტრუქტურა და უფრო მაღალი მოქნილობა პარაფინთან შედარებით.",
      "Natural waxes provide eco-friendly and sustainable solutions for premium candle and cosmetic production.": "ბუნებრივი ცვილები უზრუნველყოფს ეკოლოგიურ და მდგრად გადაწყვეტებს პრემიუმ სანთლებისა და კოსმეტიკის წარმოებისთვის.",
      "Our paraffin wax grades are sourced from trusted refineries and available in multiple oil contents and melting ranges.": "ჩვენი პარაფინის მარკები მოდის სანდო გადამამუშავებელი ქარხნებიდან და ხელმისაწვდომია ზეთის სხვადასხვა შემცველობითა და დნობის დიაპაზონით.",
      "Our wax portfolio supports pillar, container, votive and decorative candle production.": "ჩვენი ცვილის პორტფელი გამოდგება სვეტის, კონტეინერის, ვოტივისა და დეკორატიული სანთლების წარმოებისთვის.",
      "Our waxes are widely used in the paper and packaging industry to improve water resistance, flexibility and product durability.": "ჩვენი ცვილები ფართოდ გამოიყენება ქაღალდისა და შეფუთვის ინდუსტრიაში წყალმედეგობის, მოქნილობისა და გამძლეობის გასაუმჯობესებლად.",
      "Palm wax is a natural wax obtained from palm oil, known for its crystalline finish and hardness.": "პალმის ცვილი ბუნებრივი ცვილია, რომელიც მიიღება პალმის ზეთიდან და ცნობილია კრისტალური ტექსტურითა და სიმყარით.",
      "Paraffin wax is widely used in candle production, packaging coatings and industrial processing. It offers consistent melting point, color stability and excellent burning properties.": "პარაფინის ცვილი ფართოდ გამოიყენება სანთლების წარმოებაში, შეფუთვის საფარებსა და სამრეწველო დამუშავებაში. ის უზრუნველყოფს სტაბილურ დნობის ტემპერატურას, ფერის სტაბილურობას და შესანიშნავ წვის თვისებებს.",
      "Petroleum waxes are widely used in candle manufacturing, packaging and industrial coatings.": "ნავთობზე დაფუძნებული ცვილები ფართოდ გამოიყენება სანთლების წარმოებაში, შეფუთვასა და სამრეწველო საფარებში.",
      "Polyethylene wax is a synthetic wax used in plastics, coatings and adhesives.": "პოლიეთილენის ცვილი არის სინთეზური ცვილი, რომელიც გამოიყენება პლასტმასებში, საფარებსა და წებებში.",
      "Soy wax is a vegetable wax derived from soybean oil, offering eco-friendly and biodegradable properties.": "სოიოს ცვილი მცენარეული ცვილია, მიღებული სოიოს ზეთიდან, რომელიც გამოირჩევა ეკოლოგიურობითა და ბიოდეგრადირებადობით.",
      "Specialized waxes are used to protect vines and fruit trees from environmental damage, pests and dehydration.": "სპეციალიზებული ცვილები გამოიყენება ვენახებისა და ხეხილის დასაცავად გარემოს ზიანისგან, მავნებლებისა და გაუწყლოებისგან.",
      "Synthetic waxes offer high melting points, durability and advanced industrial performance.": "სინთეზური ცვილები უზრუნველყოფს მაღალ დნობის ტემპერატურას, გამძლეობასა და მაღალ სამრეწველო შესრულებას.",
      "Textile waxes enhance fabric strength, lubrication and finishing performance during production.": "ტექსტილის ცვილები აძლიერებს ქსოვილის სიმტკიცეს, ამცირებს ხახუნს და აუმჯობესებს დამუშავების შედეგს წარმოების პროცესში.",
      "They are used in weaving, yarn processing and industrial textile coating applications.": "ისინი გამოიყენება ქსოვაში, ძაფის დამუშავებასა და სამრეწველო ტექსტილის საფარებში.",
      "They are widely used in tire manufacturing and industrial rubber product production.": "ისინი ფართოდ გამოიყენება საბურავების და სამრეწველო რეზინის ნაწარმის წარმოებაში.",
      "They combine plant-based waxes to achieve optimal burning, fragrance retention and texture.": "ისინი აერთიანებს მცენარეულ ცვილებს ოპტიმალური წვის, არომატის შენარჩუნებისა და ტექსტურის მისაღწევად.",
      "They ensure plant durability and crop quality through seasonal protection coatings.": "ისინი უზრუნველყოფს მცენარის გამძლეობასა და მოსავლის ხარისხს სეზონური დამცავი საფარებით.",
      "Waxes play a critical role in rubber processing by improving surface protection, elasticity and aging resistance.": "ცვილები მნიშვნელოვან როლს ასრულებს რეზინის დამუშავებაში ზედაპირის დაცვის, ელასტიურობის და დაბერებისადმი მდგრადობის გაუმჯობესებით.",
      "We offer refined paraffin, natural blends and specialty additives for improved burn performance, fragrance retention and surface finish.": "ჩვენ გთავაზობთ გაწმენდილ პარაფინს, ბუნებრივ ნარევებს და სპეციალურ დანამატებს წვის, არომატის შენარჩუნებისა და ზედაპირის ხარისხის გასაუმჯობესებლად.",
      "We supply a range of specialty synthetic waxes tailored to industrial applications.": "ჩვენ ვაწვდით სპეციალიზებული სინთეზური ცვილების ასორტიმენტს სამრეწველო გამოყენებისთვის.",
      "We supply high-quality waxes specifically designed for candle manufacturing and blending.": "ჩვენ ვაწვდით მაღალხარისხიან ცვილებს, რომლებიც სპეციალურად შექმნილია სანთლების წარმოებისა და ნარევებისთვის.",
      "We supply waxes for diverse applications including polishes, adhesives, cosmetics bases and industrial coatings.": "ჩვენ ვაწვდით ცვილებს მრავალფეროვანი გამოყენებისთვის, მათ შორის პოლირებისთვის, წებებისთვის, კოსმეტიკური საფუძვლებისა და სამრეწველო საფარებისთვის.",
      "Yucca blends are 100% natural wax mixtures designed for premium candle performance.": "Yucca ნარევები არის 100% ბუნებრივი ცვილის ნარევები, შექმნილი პრემიუმ ხარისხის სანთლებისთვის.",
      "View all wax types": "ნახე ყველა ცვილის ტიპი",
      "Page intro text goes here.": "აქ იქნება გვერდის შესავალი ტექსტი.",
      "Page content goes here.": "აქ იქნება გვერდის ძირითადი შიგთავსი.",
      "Facebook:": "Facebook:",
      "WhatsApp:": "WhatsApp:",
      "Viber:": "Viber:",
      "Decorative candles": "დეკორატიული სანთლები",
      "Molds and forms": "ფორმები და მოლდები",
      "Paraffin and base waxes": "პარაფინი და საბაზისო ცვილები",
      "Natural candle waxes": "ბუნებრივი სანთლის ცვილები",
      "Specialty materials": "სპეციალიზებული მასალები",
      "Fast order support": "სწრაფი მხარდაჭერა შეკვეთაზე",
      "Yucca blends": "Yucca ნარევები",
      "Skip to main content": "მთავარ შიგთავსზე გადასვლა",
      "Candle House - decorative candles and candle-making supplies": "Candle House - დეკორატიული სანთლები და სანთლის დასამზადებელი მასალები",
      "Candle House Template - Candle House": "Candle House შაბლონი - Candle House",
      "Candle-making supplies and decorative candles for home and business. Manufacturer of wax blends.": "სანთლის მასალები და დეკორატიული სანთლები სახლისა და ბიზნესისთვის. ცვილის ნარევების მწარმოებელი.",
      "150 Tsereteli Ave, Tbilisi": "წერეთლის გამზირი 150, თბილისი",
      "About Us – Candle House": "ჩვენ შესახებ - Candle House",
      "Contacts – Candle House": "კონტაქტი - Candle House",
      "Wax Types – Candle House": "ცვილის ტიპები - Candle House",
      "Natural waxes - Candle House": "ბუნებრივი ცვილები - Candle House",
      "Petroleum based waxes - Candle House": "ნავთობზე დაფუძნებული ცვილები - Candle House",
      "Synthetic waxes - Candle House": "სინთეზური ცვილები - Candle House",
      "Special waxes by application - Candle House": "სპეციალური ცვილები გამოყენების მიხედვით - Candle House",
      "Paraffin Wax – Candle House": "პარაფინის ცვილი - Candle House",
      "Slack Wax – Candle House": "სლექ ცვილი - Candle House",
      "Petroleum Jelly - Candle House": "ვაზელინი - Candle House",
      "Microcrystalline Wax – Candle House": "მიკროკრისტალური ცვილი - Candle House",
      "Beeswax – Candle House": "ფუტკრის ცვილი - Candle House",
      "Soy Wax – Candle House": "სოიოს ცვილი - Candle House",
      "Palm Wax – Candle House": "პალმის ცვილი - Candle House",
      "Yucca Wax Blends – Candle House": "Yucca ცვილის ნარევები - Candle House",
      "Polyethylene Wax – Candle House": "პოლიეთილენის ცვილი - Candle House",
      "Fischer–Tropsch Wax – Candle House": "ფიშერ-ტროპშის ცვილი - Candle House",
      "Other Synthetic Waxes – Candle House": "სხვა სინთეზური ცვილები - Candle House",
      "Paper and Packaging Waxes – Candle House": "ცვილები ქაღალდისა და შეფუთვისთვის - Candle House",
      "Vineyards and Orchards Waxes – Candle House": "ცვილები ვენახებისა და ბაღებისთვის - Candle House",
      "Rubber Industry Waxes - Candle House": "ცვილები რეზინის ინდუსტრიისთვის - Candle House",
      "Wax for Candle Production – Candle House": "ცვილი სანთლების წარმოებისთვის - Candle House",
      "Other Wax Applications - Candle House": "ცვილის სხვა გამოყენებები - Candle House",
      "Textile Industry Waxes - Candle House": "ცვილები ტექსტილის ინდუსტრიისთვის - Candle House",
      "Bags": "ტომრები",
      "Blocks / Pellets": "ბლოკები / პელეტები",
      "Drums / Containers": "დოლები / კონტეინერები",
      "Flakes": "ფანტელები",
      "Granules": "გრანულები",
      "Granules / Pastilles": "გრანულები / პასტილები",
      "Pellets / Powder": "პელეტები / ფხვნილი",
      "Powder / Pellets": "ფხვნილი / პელეტები",
      "Slabs": "ფილები",
      "Slabs / Flakes": "ფილები / ფანტელები",
      "Slabs / Pellets": "ფილები / პელეტები",
      "Slabs / granules": "ფილები / გრანულები",
      "Cream white": "კრემისფერი თეთრი",
      "Off-white": "მოთეთრო",
      "White": "თეთრი",
      "White / Translucent": "თეთრი / ნახევრადგამჭვირვალე",
      "White / Yellow": "თეთრი / ყვითელი",
      "White / amber": "თეთრი / ქარვისფერი",
      "White / semi-refined": "თეთრი / ნახევრად გაწმენდილი",
      "Yellow / Brown": "ყვითელი / ყავისფერი",
      "Yellow / White": "ყვითელი / თეთრი",
      "High": "მაღალი",
      "Low": "დაბალი",
      "Natural": "ბუნებრივი",
      "Custom": "ინდივიდუალური",
      "Natural Vegetable Oil": "ბუნებრივი მცენარეული ზეთი",
      "Plant-based blend": "მცენარეულზე დაფუძნებული ნარევი",
      "EU": "ევროკავშირი",
      "EU / Africa": "ევროკავშირი / აფრიკა",
      "EU / Asia": "ევროკავშირი / აზია",
      "EU / China": "ევროკავშირი / ჩინეთი",
      "EU / Global": "ევროკავშირი / გლობალური",
      "EU / Middle East": "ევროკავშირი / ახლო აღმოსავლეთი",
      "EU / South africa": "ევროკავშირი / სამხრეთ აფრიკა",
      "EU / USA": "ევროკავშირი / აშშ",
      "USA / EU": "აშშ / ევროკავშირი",
      "Southeast Asia": "სამხრეთ-აღმოსავლეთ აზია",
      "Semi - solid": "ნახევრად მყარი",
      "20 kg box": "20 კგ ყუთი",
      "25 kg bags": "25 კგ ტომრები",
      "38 – 60°C": "38 – 60°C",
      "42 – 52°C": "42 – 52°C",
      "48 – 58°C": "48 – 58°C",
      "48 – 60°C": "48 – 60°C",
      "54 – 60°C": "54 – 60°C",
      "54 – 64°C": "54 – 64°C",
      "62 – 65°C": "62 – 65°C",
      "63 – 93°C": "63 – 93°C",
      "95 – 115°C": "95 – 115°C",
      "100 – 115°C": "100 – 115°C",
      "V": "V",
      "f": "f"
    }
  };

  function normalizeLang(input) {
    const value = String(input || "").toLowerCase();
    if (value === "ge") return "ka";
    if (SUPPORTED_LANGS.includes(value)) return value;
    return "en";
  }

  function getActiveLang() {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = normalizeLang(params.get("lang"));
    if (fromQuery !== "en" || params.has("lang")) return fromQuery;

    const fromStorage = normalizeLang(window.localStorage.getItem("site_lang"));
    if (fromStorage !== "en") return fromStorage;

    return normalizeLang(document.documentElement.lang || "en");
  }

  function makeLangUrl(code) {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", code);
    return `${url.pathname}${url.search}${url.hash}`;
  }

  function ensureSkipLink(activeLang) {
    const labels = UI_LABELS[activeLang] || UI_LABELS.en;
    let skipLink = document.querySelector(".skip-link");
    if (!skipLink) {
      skipLink = document.createElement("a");
      skipLink.className = "skip-link";
      skipLink.href = "#main-content";
      document.body.insertAdjacentElement("afterbegin", skipLink);
    }
    skipLink.textContent = labels.skip;

    const main = document.querySelector("main");
    if (main && !main.id) {
      main.id = "main-content";
    }
  }

  function ensureTopbarA11y(activeLang) {
    const labels = UI_LABELS[activeLang] || UI_LABELS.en;
    const topLinks = document.querySelector(".topbar__links");
    if (topLinks && !topLinks.getAttribute("aria-label")) {
      topLinks.setAttribute("aria-label", labels.topLinks);
    }

    const langWrap = document.querySelector(".topbar__langs");
    if (langWrap && !langWrap.getAttribute("aria-label")) {
      langWrap.setAttribute("aria-label", labels.langSwitcher);
    }
  }

  function ensureLanguageSwitcher(activeLang) {
    const langWrap = document.querySelector(".topbar__langs");
    if (!langWrap) return;

    const directImages = Array.from(langWrap.querySelectorAll(":scope > img"));
    directImages.forEach((img, index) => {
      const conf = FLAG_LANGS[index] || FLAG_LANGS[0];
      const link = document.createElement("a");
      link.className = "lang";
      link.setAttribute("data-lang", conf.code);
      link.appendChild(img.cloneNode(true));
      img.replaceWith(link);
    });

    let links = Array.from(langWrap.querySelectorAll("a"));

    if (!links.length) {
      FLAG_LANGS.forEach((conf) => {
        const link = document.createElement("a");
        link.className = "lang";
        link.setAttribute("data-lang", conf.code);
        const img = document.createElement("img");
        img.src = conf.img;
        img.alt = conf.short;
        img.width = 18;
        img.height = 12;
        link.appendChild(img);
        langWrap.appendChild(link);
      });
      links = Array.from(langWrap.querySelectorAll("a"));
    }

    links.forEach((link, index) => {
      const conf = FLAG_LANGS[index] || FLAG_LANGS.find((x) => x.code === link.getAttribute("data-lang")) || FLAG_LANGS[0];
      const code = normalizeLang(link.getAttribute("data-lang") || conf.code);
      link.setAttribute("data-lang", code);
      link.classList.remove("lang1");
      link.classList.add("lang");
      link.href = makeLangUrl(code);
      link.setAttribute("aria-label", conf.label);
      link.classList.toggle("is-active", code === activeLang);

      const img = link.querySelector("img");
      if (img) {
        img.alt = conf.short;
        img.width = 18;
        img.height = 12;
      }
    });
  }

  function ensureMobileNav(activeLang) {
    const labels = UI_LABELS[activeLang] || UI_LABELS.en;
    const headerInner = document.querySelector(".header .header__inner");
    const header = document.querySelector(".header");
    if (!headerInner || !header) return;

    let burger = header.querySelector("[data-burger]");
    if (!burger) {
      burger = document.createElement("button");
      burger.className = "burger";
      burger.type = "button";
      burger.setAttribute("data-burger", "");
      burger.innerHTML = "<span></span><span></span><span></span>";
      headerInner.appendChild(burger);
    }

    burger.setAttribute("aria-label", labels.openMenu);
    burger.setAttribute("aria-expanded", "false");

    let panel = header.querySelector("[data-mobilepanel]");
    if (!panel) {
      panel = document.createElement("div");
      panel.className = "mobilepanel";
      panel.setAttribute("data-mobilepanel", "");
      panel.setAttribute("hidden", "");

      const topLinks = Array.from(document.querySelectorAll(".topbar__links a"));
      topLinks.forEach((a) => {
        const item = document.createElement("a");
        item.className = "mitem";
        item.href = a.getAttribute("href") || "#";
        item.textContent = a.textContent.trim();
        panel.appendChild(item);
      });

      const sep = document.createElement("div");
      sep.className = "msep";
      panel.appendChild(sep);

      const navButtons = Array.from(document.querySelectorAll(".mainnav .navbtn"));
      navButtons.forEach((btn) => {
        const item = document.createElement("a");
        item.className = "mitem";
        item.href = btn.getAttribute("href") || "#";
        item.textContent = btn.textContent.replace(/\s+/g, " ").trim();
        panel.appendChild(item);
      });

      header.appendChild(panel);
    }

    panel.id = panel.id || "mobile-nav-panel";
    burger.setAttribute("aria-controls", panel.id);

    return { burger, panel };
  }

  function setupDropdowns() {
    const ddItems = document.querySelectorAll("[data-dd]");
    const closeAllDropdowns = () => {
      ddItems.forEach((item) => {
        item.classList.remove("open");
        const btn = item.querySelector(".navbtn");
        btn?.setAttribute("aria-expanded", "false");
      });
    };

    ddItems.forEach((item, index) => {
      const btn = item.querySelector(".navbtn");
      const menu = item.querySelector(".dropdown");
      if (btn) {
        btn.setAttribute("aria-haspopup", "true");
        btn.setAttribute("aria-expanded", "false");
      }
      if (btn && menu) {
        const menuId = menu.id || `main-nav-dropdown-${index + 1}`;
        menu.id = menuId;
        btn.setAttribute("aria-controls", menuId);
      }

      const close = () => {
        item.classList.remove("open");
        btn?.setAttribute("aria-expanded", "false");
      };
      const open = () => {
        item.classList.add("open");
        btn?.setAttribute("aria-expanded", "true");
      };

      btn?.addEventListener("click", (e) => {
        if (window.innerWidth > 980) return;
        e.preventDefault();
        const isOpen = item.classList.contains("open");
        closeAllDropdowns();
        if (!isOpen) open();
      });

      item.addEventListener("mouseleave", close);
      item.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          close();
          btn?.focus();
        }
      });
    });

    document.addEventListener("click", (e) => {
      const target = e.target;
      const inside = target && target.closest && target.closest("[data-dd]");
      if (!inside) closeAllDropdowns();
    });

    return { closeAllDropdowns };
  }

  function setupMobileToggle(panelObj, closeAllDropdowns) {
    const burger = panelObj?.burger || document.querySelector("[data-burger]");
    const panel = panelObj?.panel || document.querySelector("[data-mobilepanel]");
    if (!burger || !panel) return;

    const toggleMobilePanel = () => {
      const isHidden = panel.hasAttribute("hidden");
      if (isHidden) {
        panel.removeAttribute("hidden");
        burger.setAttribute("aria-expanded", "true");
      } else {
        panel.setAttribute("hidden", "");
        burger.setAttribute("aria-expanded", "false");
      }
    };

    burger.addEventListener("click", () => {
      toggleMobilePanel();
    });

    panel.addEventListener("click", (e) => {
      const target = e.target;
      if (target && target.tagName === "A") {
        panel.setAttribute("hidden", "");
        burger.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeAllDropdowns();
        if (!panel.hasAttribute("hidden")) {
          panel.setAttribute("hidden", "");
          burger.setAttribute("aria-expanded", "false");
          burger.focus();
        }
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 980 && !panel.hasAttribute("hidden")) {
        panel.setAttribute("hidden", "");
        burger.setAttribute("aria-expanded", "false");
      }
    });
  }

  function normalizeText(value) {
    return String(value || "").replace(/\s+/g, " ").trim();
  }

  function replaceTextNode(node, translatedValue) {
    const raw = node.textContent || "";
    const leading = raw.match(/^\s*/)?.[0] || "";
    const trailing = raw.match(/\s*$/)?.[0] || "";
    node.textContent = `${leading}${translatedValue}${trailing}`;
  }

  function applyTextTranslations(activeLang) {
    if (activeLang === "en") return;
    const dict = I18N[activeLang];
    if (!dict) return;

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    const targets = [];

    while (walker.nextNode()) {
      const node = walker.currentNode;
      const parent = node.parentElement;
      if (!parent) continue;
      const tag = parent.tagName;
      if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT") continue;

      const normalized = normalizeText(node.textContent);
      if (!normalized) continue;
      if (dict[normalized]) targets.push({ node, text: dict[normalized] });
    }

    targets.forEach((item) => replaceTextNode(item.node, item.text));
  }

  function applyTitleTranslation(activeLang) {
    let title = normalizeText(document.title);
    const h1 = document.querySelector("h1");

    if (!title || title.includes("PAGE TITLE")) {
      const h1Text = normalizeText(h1?.textContent || "Candle House");
      document.title = `${h1Text} - Candle House`;
      title = normalizeText(document.title);
    }

    if (activeLang !== "en") {
      const dict = I18N[activeLang] || {};
      const direct = dict[title];
      if (direct) {
        document.title = direct;
        return;
      }

      const base = title.replace(/\s+[–-]\s+Candle House$/i, "");
      const translatedBase = dict[base];
      if (translatedBase) {
        document.title = `${translatedBase} - Candle House`;
      }
    }
  }

  function ensureMetaBasics() {
    let theme = document.querySelector('meta[name="theme-color"]');
    if (!theme) {
      theme = document.createElement("meta");
      theme.name = "theme-color";
      theme.content = "#123a78";
      document.head.appendChild(theme);
    }

    let desc = document.querySelector('meta[name="description"]');
    if (!desc) {
      const lead = document.querySelector(".section__lead")?.textContent || document.querySelector("p")?.textContent || "";
      const content = normalizeText(lead).slice(0, 155);
      if (content) {
        desc = document.createElement("meta");
        desc.name = "description";
        desc.content = content;
        document.head.appendChild(desc);
      }
    }
  }

  function ensureFooterContactDetails() {
    const footer = document.querySelector(".footer .footer__grid > div");
    if (!footer) return;

    let block = footer.querySelector(".footer__contact");
    if (!block) {
      block = document.createElement("div");
      block.className = "footer__contact";
      footer.appendChild(block);
    }

    block.innerHTML = `
      <div><strong>Contacts</strong></div>
      <div>Phone / WhatsApp / Viber: <a href="tel:+995595120123">+995 595 12 01 23</a></div>
      <div>Facebook: <a href="https://www.facebook.com/p/%E1%83%A1%E1%83%90%E1%83%9C%E1%83%97%E1%83%9A%E1%83%98%E1%83%A1-%E1%83%A1%E1%83%90%E1%83%AE%E1%83%9A%E1%83%98-100054557314272/?locale=ka_GE" target="_blank" rel="noopener noreferrer">Santlis Sakhli</a></div>
      <div>Address: 150 Tsereteli Ave, Tbilisi</div>
    `;
  }

  function applyLangToHtml(activeLang) {
    document.documentElement.lang = activeLang;
    window.localStorage.setItem("site_lang", activeLang);
  }

  function updateYear() {
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  const activeLang = getActiveLang();
  applyLangToHtml(activeLang);
  ensureMetaBasics();
  ensureFooterContactDetails();
  ensureSkipLink(activeLang);
  ensureTopbarA11y(activeLang);
  ensureLanguageSwitcher(activeLang);
  const panelObj = ensureMobileNav(activeLang);
  const { closeAllDropdowns } = setupDropdowns();
  setupMobileToggle(panelObj, closeAllDropdowns);
  applyTextTranslations(activeLang);
  applyTitleTranslation(activeLang);
  updateYear();
})();
