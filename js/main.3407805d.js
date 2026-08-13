/**
 * Coffee Circus Drži Prži - Main Application JavaScript
 * Handles Internationalization (SR, EN, RU), Menu Rendering, Mobile Navigation, and UI interactions.
 */

// I18N DATA DICTIONARY
const i18n = {
    sr: {
        "nav.about": "O nama",
        "nav.menu": "Meni",
        "nav.reviews": "Utisci",
        "nav.location": "Lokacija",
        "hours.summary": "Ponedeljak - Nedelja: 08:00 - 23:00",
        "hours.daily": "Pon - Ned: 08:00 - 23:00",
        "hours.full": "Ponedeljak – Nedelja: 08:00 – 23:00",
        "hero.reviewsCount": "130+ recenzija",
        "hero.title": "Prostor posvećen dobroj kafi i toploj atmosferi.",
        "hero.subtitle": "Svaka šoljica se priprema sa 18g sveže mlevene kafe.",
        "hero.ctaMenu": "Istražite Meni",
        "hero.ctaCall": "Pozovite nas",
        "hero.metaAddress": "Adresa",
        "hero.metaHours": "Radno vreme",
        "hero.badgeSub": "Opušteni lokalni kutak",
        "about.kicker": "Ambijent & Detalji",
        "about.title": "Topao kutak u centru grada",
        "about.cap1": "Pažljiva priprema svakog napitka",
        "about.cap2": "Knjige, šah i mirni trenuci",
        "about.cap3": "Sveža peciva i hladni napici",
        "menu.kicker": "Izbor iz ponude",
        "menu.title": "Naš Meni",
        "menu.note": "⚡ Svaka kafa se priprema sa 18g sveže mlevene kafe",
        "cat.hotCoffee": "☕ Tople Kafe",
        "cat.coldCoffee": "🧊 Hladne Kafe",
        "cat.brew": "🫖 Filter Kafe",
        "cat.other": "🍵 Čajevi & Specijaliteti",
        "cat.coldDrinks": "🥤 Osveženja & Sokovi",
        "cat.alcohol": "🍷 Alkohol",
        "cat.snacks": "🥐 Slastice & Sendviči",
        "reviews.kicker": "Recenzije Gostiju",
        "reviews.title": "Šta kažu naši posetioci",
        "reviews.total": "Na osnovu 130+ recenzija",
        "loc.kicker": "Posetite Nas",
        "loc.title": "Gde se nalazimo",
        "loc.addressLabel": "Adresa",
        "loc.hoursLabel": "Radno Vreme",
        "loc.phoneLabel": "Telefon",
        "loc.callBtn": "Pozovite za informacije",
        "footer.desc": "Ugodan prostor u Podgorici sa vrhunskom kafom, prijatnom muzikom i svežim zalogajima.",
        "footer.quickLinks": "Navigacija",
        "footer.contactTitle": "Kontakt & Adresa"
    },
    en: {
        "nav.about": "About",
        "nav.menu": "Menu",
        "nav.reviews": "Reviews",
        "nav.location": "Location",
        "hours.summary": "Monday - Sunday: 08:00 - 23:00",
        "hours.daily": "Mon - Sun: 08:00 - 23:00",
        "hours.full": "Monday – Sunday: 08:00 – 23:00",
        "hero.reviewsCount": "130+ reviews",
        "hero.title": "A space dedicated to great coffee and cozy vibes.",
        "hero.subtitle": "Each coffee is prepared with 18g of freshly ground coffee.",
        "hero.ctaMenu": "Explore Menu",
        "hero.ctaCall": "Call Us",
        "hero.metaAddress": "Address",
        "hero.metaHours": "Opening Hours",
        "hero.badgeSub": "Charming local spot",
        "about.kicker": "Ambience & Details",
        "about.title": "A warm sanctuary in downtown",
        "about.cap1": "Crafted with precision & care",
        "about.cap2": "Books, chess, and peaceful moments",
        "about.cap3": "Fresh pastries & refreshing drinks",
        "menu.kicker": "Selection",
        "menu.title": "Our Menu",
        "menu.note": "⚡ Each coffee is prepared with 18g of freshly ground coffee",
        "cat.hotCoffee": "☕ Hot Coffees",
        "cat.coldCoffee": "🧊 Cold Coffees",
        "cat.brew": "🫖 Brew Coffees",
        "cat.other": "🍵 Chai & Tea",
        "cat.coldDrinks": "🥤 Cold Drinks & Juices",
        "cat.alcohol": "🍷 Alcohol",
        "cat.snacks": "🥐 Cakes & Sandwiches",
        "reviews.kicker": "Guest Reviews",
        "reviews.title": "What our visitors say",
        "reviews.total": "Based on 130+ reviews",
        "loc.kicker": "Visit Us",
        "loc.title": "Where to find us",
        "loc.addressLabel": "Address",
        "loc.hoursLabel": "Working Hours",
        "loc.phoneLabel": "Phone",
        "loc.callBtn": "Call for inquiries",
        "footer.desc": "A cozy haven in Podgorica with specialty coffee, great music, and fresh bites.",
        "footer.quickLinks": "Quick Links",
        "footer.contactTitle": "Contact & Address"
    },
    ru: {
        "nav.about": "О нас",
        "nav.menu": "Меню",
        "nav.reviews": "Отзывы",
        "nav.location": "Локация",
        "hours.summary": "Понедельник - Воскресенье: 08:00 - 23:00",
        "hours.daily": "Пн - Вс: 08:00 - 23:00",
        "hours.full": "Понедельник – Воскресенье: 08:00 – 23:00",
        "hero.reviewsCount": "130+ отзывов",
        "hero.title": "Пространство хорошего кофе и теплой атмосферы.",
        "hero.subtitle": "Каждый кофе готовится из 18г свежесмолотого зерна.",
        "hero.ctaMenu": "Смотреть Меню",
        "hero.ctaCall": "Позвонить",
        "hero.metaAddress": "Адрес",
        "hero.metaHours": "Часы работы",
        "hero.badgeSub": "Уютный местный уголок",
        "about.kicker": "Атмосфера и Детали",
        "about.title": "Теплый уголок в центре города",
        "about.cap1": "Внимательное приготовление каждого напитка",
        "about.cap2": "Книги, шахматы и спокойные моменты",
        "about.cap3": "Свежая выпечка и освежающие напитки",
        "menu.kicker": "Выбор блюд i напитков",
        "menu.title": "Наше Меню",
        "menu.note": "⚡ Каждый кофе готовится из 18г свежесмолотого зерна",
        "cat.hotCoffee": "☕ Горячий Кофе",
        "cat.coldCoffee": "🧊 Холодный Кофе",
        "cat.brew": "🫖 Фильтр-Кофе",
        "cat.other": "🍵 Чай и Спешиалти",
        "cat.coldDrinks": "🥤 Напитки и Соки",
        "cat.alcohol": "🍷 Алкоголь",
        "cat.snacks": "🥐 Выпечка и Сэндвичи",
        "reviews.kicker": "Отзывы Гостей",
        "reviews.title": "Что говорят наши посетители",
        "reviews.total": "На основе 130+ отзывов",
        "loc.kicker": "Посетите Нас",
        "loc.title": "Где мы находимся",
        "loc.addressLabel": "Адрес",
        "loc.hoursLabel": "Режим работы",
        "loc.phoneLabel": "Телефон",
        "loc.callBtn": "Позвонить нам",
        "footer.desc": "Уютное место в Подгорице со спешелти кофе, отличной музыкой и свежей выпечкой.",
        "footer.quickLinks": "Навигация",
        "footer.contactTitle": "Контакты и Адрес"
    }
};

// FULL MENU DATA (TRANSLATED PER LANGUAGE)
const menuData = {
    "hot-coffee": [
        { name: { sr: "Espresso", en: "Espresso", ru: "Эспрессо" }, price: "2.2 €" },
        { name: { sr: "Espresso Single Origin", en: "Espresso Single Origin", ru: "Эспрессо Single Origin" }, price: "3.0 €" },
        { name: { sr: "Long Black", en: "Long Black", ru: "Лонг Блэк" }, price: "2.2 €" },
        { name: { sr: "Americano", en: "Americano", ru: "Американо" }, price: "2.2 €" },
        { name: { sr: "Macchiato", en: "Macchiato", ru: "Макиато" }, price: "2.5 €" },
        { name: { sr: "Cortado", en: "Cortado", ru: "Кортадо" }, price: "2.5 €" },
        { name: { sr: "Cappuccino", en: "Cappuccino", ru: "Капучино" }, price: "2.7 €" },
        { name: { sr: "Flat White", en: "Flat White", ru: "Флэт Уайт" }, price: "3.0 €" },
        { name: { sr: "Latte", en: "Latte", ru: "Латте" }, price: "3.2 €" },
        { name: { sr: "Mocha", en: "Mocha", ru: "Мокка" }, price: "4.0 €" },
        { name: { sr: "Turska kafa", en: "Turkish Coffee", ru: "Кофе по-турецки" }, price: "2.0 €" }
    ],
    "cold-coffee": [
        { name: { sr: "Freddo Espresso", en: "Freddo Espresso", ru: "Фреддо Эспрессо" }, price: "2.7 €" },
        { name: { sr: "Freddo Cappuccino", en: "Freddo Cappuccino", ru: "Фреддо Капучино" }, price: "3.5 €" },
        { name: { sr: "Iced Americano", en: "Iced Americano", ru: "Айс Американо" }, price: "2.7 €" },
        { name: { sr: "Iced Latte", en: "Iced Latte", ru: "Айс Латте" }, price: "3.5 €" },
        { name: { sr: "Espresso Tonic", en: "Espresso Tonic", ru: "Эспрессо Тоник" }, price: "5.5 €" }
    ],
    "brew": [
        { name: { sr: "Cold Brew", en: "Cold Brew", ru: "Колд Брю" }, price: "4.0 €" },
        { name: { sr: "V60", en: "V60", ru: "V60" }, price: "4.5 €" },
        { name: { sr: "Chemex", en: "Chemex", ru: "Кемекс" }, price: "4.5 €" },
        { 
            name: { sr: "Kafa u zrnu 250g", en: "250g Coffee Bag", ru: "Кофе в зернах 250г" }, 
            desc: { sr: "Za poneti / Na prodaju", en: "For sale", ru: "На продажу" },
            price: "-" 
        }
    ],
    "other": [
        { 
            name: { sr: "Chai Latte", en: "Chai Latte", ru: "Чай Латте" }, 
            desc: { sr: "Toplo / Hladno", en: "Hot / Iced", ru: "Горячий / Холодный" },
            price: "3.5 € | 4.0 €" 
        },
        { 
            name: { sr: "Dirty Chai Latte", en: "Dirty Chai Latte", ru: "Дёрти Чай Латте" }, 
            desc: { sr: "Čaj + Kafa (Toplo / Hladno)", en: "Chai + Coffee (Hot / Iced)", ru: "Чай + Кофе (Горячий / Холодный)" },
            price: "4.5 € | 5.0 €" 
        },
        { 
            name: { sr: "Very Dirty Chai Latte", en: "Very Dirty Chai Latte", ru: "Вери Дёрти Чай Латте" }, 
            desc: { sr: "Čaj + Kafa + Baileys (Toplo / Hladno)", en: "Chai + Coffee + Baileys (Hot / Iced)", ru: "Чай + Кофе + Baileys (Горячий / Холодный)" },
            price: "6.0 € | 6.5 €" 
        },
        { 
            name: { sr: "Čaj", en: "Tea", ru: "Чай" }, 
            desc: { sr: "Toplo / Hladno", en: "Hot / Iced", ru: "Горячий / Холодный" },
            price: "2.5 € | 3.0 €" 
        },
        { 
            name: { sr: "Dodatni Sirupi", en: "Additional Syrups", ru: "Дополнительные Сиропы" }, 
            desc: { sr: "Vanila, Lešnik, Karamela", en: "Vanilla, Hazelnut, Caramel", ru: "Ваниль, Фундук, Карамель" },
            price: "0.60 €" 
        },
        { 
            name: { sr: "Alternativna Mleka", en: "Alternative Milks", ru: "Растительное Молоко" }, 
            desc: { sr: "Ovas, Badem, Kokos", en: "Oat, Almond, Coconut", ru: "Овсяное, Миндальное, Кокосовое" },
            price: "0.60 €" 
        }
    ],
    "cold-drinks": [
        { name: { sr: "Voda 0.25l", en: "Water 0.25l", ru: "Вода 0.25l" }, price: "1.7 €" },
        { name: { sr: "Gazirana Voda", en: "Sparkling Water", ru: "Газированная Вода" }, price: "1.7 €" },
        { name: { sr: "Coca Cola", en: "Coca Cola", ru: "Coca Cola" }, price: "2.8 €" },
        { name: { sr: "Coca Cola Zero", en: "Coca Cola Zero", ru: "Coca Cola Zero" }, price: "2.8 €" },
        { name: { sr: "Tonic Thomas Henry", en: "Tonic Thomas Henry", ru: "Tonic Thomas Henry" }, price: "4.0 €" },
        { name: { sr: "Limunada", en: "Lemonade", ru: "Лимонад" }, price: "2.5 €" },
        { name: { sr: "Cediđena Pomorandža", en: "Fresh Orange Juice", ru: "Апельсиновый сок" }, price: "3.3 €" },
        { 
            name: { sr: "Citrus Mix", en: "Citrus Mix", ru: "Цитрусовый Микс" }, 
            desc: { sr: "Pomorandža, limun, grejp", en: "Orange, lemon, grapefruit", ru: "Апельсин, лимон, грейпфрут" },
            price: "3.5 €" 
        },
        { 
            name: { sr: "Detox Mix", en: "Detox Mix", ru: "Детокс Микс" }, 
            desc: { sr: "Jabuka, pomorandža, šargarepa, cvekla", en: "Apple, orange, carrot, beetroot", ru: "Яблоко, апельсин, морковь, свекла" },
            price: "3.5 €" 
        },
        { 
            name: { sr: "Circus Mix", en: "Circus Mix", ru: "Циркус Микс" }, 
            desc: { sr: "Ananas, jabuka, đumbir, nana", en: "Pineapple, apple, ginger, mint leaf", ru: "Ананас, яблоко, имбирь, мята" },
            price: "3.5 €" 
        }
    ],
    "alcohol": [
        { name: { sr: "Nikšićko Pivo", en: "Nikšićko Beer", ru: "Пиво Nikšićko" }, price: "3.5 €" },
        { name: { sr: "Corona", en: "Corona", ru: "Corona" }, price: "5.0 €" },
        { name: { sr: "Leffe Tamni", en: "Leffe Dark", ru: "Leffe Темное" }, price: "5.0 €" },
        { name: { sr: "Vino Malvazija", en: "Malvazija Wine", ru: "Вино Мальвазия" }, price: "5.0 €" },
        { name: { sr: "Vino Pro Corde", en: "Pro Corde Wine", ru: "Вино Pro Corde" }, price: "5.0 €" },
        { name: { sr: "Rakija Dunja", en: "Quince Rakija", ru: "Ракия Айвовая" }, price: "4.5 €" },
        { name: { sr: "Rakija Šljiva", en: "Plum Rakija", ru: "Ракия Сливовая" }, price: "4.5 €" },
        { name: { sr: "Monkey Shoulder Whiskey", en: "Monkey Shoulder Whiskey", ru: "Виски Monkey Shoulder" }, price: "5.0 €" },
        { name: { sr: "Jameson Black Barrel", en: "Jameson Black Barrel", ru: "Виски Jameson Black Barrel" }, price: "5.5 €" },
        { name: { sr: "JD's Single Barrel", en: "JD's Single Barrel", ru: "Виски JD's Single Barrel" }, price: "6.0 €" },
        { name: { sr: "Baileys", en: "Baileys", ru: "Бейлис" }, price: "3.0 €" },
        { name: { sr: "Prosecco", en: "Prosecco", ru: "Просекко" }, price: "8.0 €" },
        { name: { sr: "Gin Tonic", en: "Gin Tonic", ru: "Джин Тоник" }, price: "8.0 €" },
        { name: { sr: "Espresso Martini", en: "Espresso Martini", ru: "Эспрессо Мартини" }, price: "8.0 €" }
    ],
    "snacks": [
        { 
            name: { sr: "Kolač Višnja & Badem", en: "Cherry & Almond Cake", ru: "Пирог Вишня и Миндаль" }, 
            desc: { sr: "Bademovo brašno, organska pšenica, ovseno mleko, kokosovo ulje, jabuke", en: "Almond flour, organic wheat, oat milk, coconut oil, apples", ru: "Миндальная мука, орг. пшеница, овсяное молоко, кокосовое масло" },
            price: "5.0 €" 
        },
        { 
            name: { sr: "Čoko Tikvica Banana Hleb", en: "Choco Zucchini Banana Bread", ru: "Шоко-банановый хлеб с кабачком" }, 
            desc: { sr: "Bez glutena, kokosovo brašno, belgijski kakao, tamna čokolada, lešnik", en: "Gluten-free coconut flour, Belgian cocoa, dark chocolate, hazelnut", ru: "Без глютена, кокосовая мука, бельгийское какао, темный шоколад, фундук" },
            price: "5.0 €" 
        },
        { 
            name: { sr: "Medovik Bez Glutena", en: "Gluten Free Medovik", ru: "Медовик без глютена" }, 
            desc: { sr: "Rižino brašno, prirodni med, jaja, maslac, kisela pavlaka", en: "Rice & GF flour, natural honey, eggs, butter, sour cream", ru: "Рисовая мука, натуральный мед, яйца, масло, сметана" },
            price: "5.0 €" 
        },
        { 
            name: { sr: "Sezonski Kolač", en: "Seasonal Cake", ru: "Сезонный Десерт" }, 
            price: "5.0 €" 
        },
        { 
            name: { sr: "Klasičan Kroasan", en: "Plain Croissant", ru: "Классический Круассан" }, 
            price: "2.2 €" 
        },
        { 
            name: { sr: "Kroasan sa Čokoladom", en: "Chocolate Croissant", ru: "Шоколадный Круассан" }, 
            price: "3.5 €" 
        },
        { 
            name: { sr: "Kroasan sa Pistaćima", en: "Pistachio Croissant", ru: "Фисташковый Круассан" }, 
            price: "3.5 €" 
        },
        { 
            name: { sr: "Sendvič sa Pršutom", en: "Prosciutto Sandwich", ru: "Сэндвич с прошутто" }, 
            desc: { sr: "Pršuta, rukola, mocarela, pesto sos", en: "Prosciutto, ruccola, mozzarella, pesto sauce", ru: "Прошутто, руккола, моцарелла, соус песто" },
            price: "5.5 €" 
        },
        { 
            name: { sr: "Sendvič Avokado & Humus", en: "Avocado Hummus Sandwich", ru: "Сэндвич с авокадо и хумусом" }, 
            desc: { sr: "Avokado, pečena paprika, rukola, krastavac, humus", en: "Avocado, roasted pepper, ruccola, cucumber, hummus", ru: "Авокадо, печеный перец, руккола, огурец, хумус" },
            price: "5.0 €" 
        }
    ]
};

// REVIEWS DATA
const reviewsData = [
    {
        author: "Lucas",
        stars: "★★★★★",
        text: {
            sr: "Ovaj kafić je bio jedno od najboljih otkrića tokom mog boravka u Podgorici. Atmosfera je nevjerovatno prijatna i ušuskana, sve izgleda novo i održavano uz šarm tradicionalnog lokalnog mesta. Muzička lista je uvek fantastična. Kafa je odlična, cene poštene, a usluga pažljiva i profesionalna.",
            en: "This café was one of the best finds during my time in Podgorica. The atmosphere is incredibly pleasant and cozy, everything feels new and well maintained while still giving off the charm of a traditional local spot. The playlist is always fantastic. Coffee is excellent, prices fair, and service attentive.",
            ru: "Это кафе стало одной из лучших находок за время в Подгорице. Атмосфера невероятно приятная и уютная, всё очень аккуратное и сохраняет шарм отличного местного места. Плейлист всегда фантастический! Кофе отличный, цены честные, а обслуживание всегда внимательное и профессиональное."
        }
    },
    {
        author: "Ano",
        stars: "★★★★★",
        text: {
            sr: "Ako cijenite dobru kafu i prijatnu, opuštenu atmosferu, morate doći ovdje. Toliko predivnih detalja u ovom prostoru, kao u umjetničkom muzeju :) Veoma ljubazna usluga.",
            en: "If you appreciate good Coffee and a nice chilly atmosphere you have to come here. So many lovely Details in this place, its Like an Art Museum :) very friendly Service.",
            ru: "Если вы цените хороший кофе и приятную расслабленную атмосферу, вам обязательно стоит сюда зайти. Столько милых деталей, словно в музее искусств :) Очень дружелюбный сервис."
        }
    },
    {
        author: "Fare Reviews",
        stars: "★★★★★",
        text: {
            sr: "Kafa je bila odlična, a atmosfera izvanredna. Arhitektura enterijera je super sa zanimljivim osvjetljenjem i umjetničkim djelima. Osoblje je izuzetno ljubazno i uslužno.",
            en: "The coffee was excellent and the atmosphere was outstanding. The architectural interior is super cool with interesting lighting and artwork. Both gentlemen who helped us were friendly and courteous.",
            ru: "Кофе был отличным, а атмосфера просто превосходная. Архитектурный интерьер очень стильный с интересным освещением и картинами. Персонал крайне вежливый и приветливый."
        }
    },
    {
        author: "Magdalena Weber",
        stars: "★★★★★",
        text: {
            sr: "Popila sam kapućino sa ovsenim mlijekom i kroasan od pistaća — bilo je sjajno! Konobari su divni, a ambijent i energija jednostavno fantastični. Volim ovo mjesto!",
            en: "I had a cappuccino with oat milk and a pistachio croissant and it was just great! The waiters were lovely and the ambience and vibe was just amazing. Love this place!",
            ru: "Я пила капучино на овсяном молоке и фисташковый круассан — это было потрясающе! Официанты милейшие, а атмосфера и вайб просто чудесные. Очень люблю это место!"
        }
    }
];

// APP STATE
let currentLang = 'sr';
let activeCategory = 'hot-coffee';

// DOM ELEMENTS
const burgerBtn = document.getElementById('burgerBtn');
const mobileDrawer = document.getElementById('mobileDrawer');
const langButtons = document.querySelectorAll('.lang-btn');
const menuContainer = document.getElementById('menuContainer');
const menuTabs = document.querySelectorAll('.menu-tab');
const reviewsContainer = document.getElementById('reviewsContainer');

// INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('year').textContent = new Date().getFullYear();
    setupEventListeners();
    renderApp();
});

// EVENT LISTENERS SETUP
function setupEventListeners() {
    // Mobile menu toggle
    burgerBtn.addEventListener('click', () => {
        mobileDrawer.classList.toggle('active');
        burgerBtn.classList.toggle('active');
    });

    // Close drawer on link click
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileDrawer.classList.remove('active');
            burgerBtn.classList.remove('active');
        });
    });

    // Language switch
    langButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const lang = e.target.getAttribute('data-lang');
            if (lang && lang !== currentLang) {
                currentLang = lang;
                updateLangUI();
                renderApp();
            }
        });
    });

    // Menu category tab switch
    menuTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            menuTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            activeCategory = tab.getAttribute('data-category');
            renderMenu();
        });
    });
}

// UPDATE UI LANGUAGE STRINGS
function updateLangUI() {
    langButtons.forEach(btn => {
        const isCurrent = btn.getAttribute('data-lang') === currentLang;
        btn.classList.toggle('active', isCurrent);
        btn.setAttribute('aria-checked', isCurrent ? 'true' : 'false');
    });

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (i18n[currentLang] && i18n[currentLang][key]) {
            el.textContent = i18n[currentLang][key];
        }
    });

    document.documentElement.lang = currentLang;
}

// RENDER ALL DYNAMIC CONTENT
function renderApp() {
    updateLangUI();
    renderMenu();
    renderReviews();
}

// RENDER MENU ITEMS
function renderMenu() {
    menuContainer.innerHTML = '';

    const categoryBlock = document.createElement('div');
    categoryBlock.className = 'menu-category-block active';

    const grid = document.createElement('div');
    grid.className = 'menu-grid';

    const items = menuData[activeCategory] || [];

    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'menu-card';

        const itemName = item.name[currentLang] || item.name.sr;
        const itemDesc = item.desc ? (item.desc[currentLang] || item.desc.sr) : '';

        card.innerHTML = `
            <div class="menu-card-header">
                <span class="menu-item-title">${itemName}</span>
                <span class="menu-item-price">${item.price}</span>
            </div>
            ${itemDesc ? `<p class="menu-item-desc">${itemDesc}</p>` : ''}
        `;

        grid.appendChild(card);
    });

    categoryBlock.appendChild(grid);
    menuContainer.appendChild(categoryBlock);
}

// RENDER REVIEWS
function renderReviews() {
    reviewsContainer.innerHTML = '';

    reviewsData.forEach(rev => {
        const card = document.createElement('div');
        card.className = 'review-card';

        const reviewText = rev.text[currentLang] || rev.text.sr;

        card.innerHTML = `
            <div>
                <div class="review-stars">${rev.stars}</div>
                <p class="review-text">"${reviewText}"</p>
            </div>
            <div class="review-author">— ${rev.author}</div>
        `;

        reviewsContainer.appendChild(card);
    });
}