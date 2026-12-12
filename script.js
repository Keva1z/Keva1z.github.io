const translations = {
  ru: {
    "nav.projects": "Проекты",
    "nav.about": "Обо мне",
    "nav.stack": "Технологии",
    "nav.contact": "Контакты",
    "hero.eyebrow": "Backend-разработчик · Python",
    "hero.title": "Пишу код.<br>Разбираюсь, <em>как всё устроено.</em>",
    "hero.lead":
      "В основном занимаюсь backend-разработкой. Люблю проектировать системы, разбирать чужой код и доводить собственные идеи до рабочего состояния.",
    "hero.github": "Мой GitHub",
    "hero.contact": "Написать мне",
    "hero.note": "Сейчас больше всего времени уделяю FearClient и изучению Go.",
    "photo.portrait": "Это я. Без фотографии из фотостока.",
    "projects.eyebrow": "Мои проекты",
    "projects.title": "То, над чем<br><em>я работал.</em>",
    "projects.intro":
      "Здесь собрал проекты, в которых занимался разработкой, архитектурой или запуском продукта. В каждом случае отдельно указал свою роль.",
    "projects.source": "Исходный код",
    "fear.subtitle": "Модульный Telegram-клиент на базе Kurigram.",
    "fear.description":
      "Разрабатываю проект самостоятельно: продумываю архитектуру, пишу основную часть кода и поддерживаю систему модулей. Сейчас работаю над runtime, SDK и установкой модулей.",
    "fear.diagram": "РЕАЛЬНЫЙ МОДУЛЬ / TRANSLATION",
    "shift.description":
      "Внутренняя платформа модельного агентства для управления сменами, отчётами и рабочими процессами команды. Я спроектировал backend и самостоятельно разработал сайт агентства.",
    "shift.note":
      "Frontend платформы собран с помощью Claude Code. Я проверял его и вносил правки.",
    "shift.site": "Сайт модельного агентства",
    "nefor.description":
      "Telegram-сервис знакомств. На начальном этапе я разработал backend на Python, а затем перенёс его на TypeScript и занимался основной логикой продукта.",
    "nefor.note":
      "Позднее другой разработчик переписал backend на Go и добавил Mini App.",
    "windows.description":
      "Мои заметки и рекомендации по настройке Windows: конфигурация системы, полезные утилиты и практические твики.",
    "windows.note":
      "Небольшой справочник, который может пригодиться другим пользователям.",
    "about.eyebrow": "Обо мне",
    "about.title": "Мне нравится<br><em>понимать детали.</em>",
    "about.text":
      "Я backend-разработчик. Чаще всего пишу на Python, работаю с API, базами данных и асинхронным кодом. В проектах сам выбираю структуру приложения и стараюсь заранее разобраться, как отдельные части будут взаимодействовать. Сейчас изучаю Go и глубже разбираюсь в устройстве языков и операционных систем.",
    "about.signoff": "Python · API · архитектура",
    "story.heading": "Как я пришёл в разработку",
    "story.11.title": "Первый интерес",
    "story.11.text":
      "В 11 лет узнал о программировании, выбрал Python и начал самостоятельно изучать язык, делая небольшие проекты.",
    "story.14.title": "Пауза",
    "story.14.text":
      "В 14 лет на время забросил разработку: тогда просто выгорел.",
    "story.16.title": "Возвращение и первые заказы",
    "story.16.text":
      'В 16 лет вернулся к разработке. Первым проектом стал бот для учёта чеков и продаж индонезийской компании по продаже табачной продукции. Затем сделал проекты для самарского магазина <a href="https://vk.ru/goodgameps" target="_blank" rel="noreferrer">GoodGame</a> и бота для ПК-клуба <a href="https://yandex.ru/maps/org/404_kiberkhaus/7890234767/?ll=50.097974%2C53.194298&amp;z=17" target="_blank" rel="noreferrer">404 Киберхаус</a>.',
    "story.next.title": "От бота к Shift-Hub",
    "story.next.text":
      "По заказу знакомого сделал бота для учёта смен и доходов. Со временем задача выросла в более крупный и надёжный Shift-Hub.",
    "stack.eyebrow": "Технологии",
    "stack.title": "С чем<br><em>работаю.</em>",
    "stack.backend": "BACKEND",
    "stack.data": "БАЗЫ И ИНФРАСТРУКТУРА",
    "stack.practices": "РАЗРАБОТКА",
    "stack.ai": "AI И ИНСТРУМЕНТЫ",
    "stack.arch": "Архитектура приложений",
    "stack.async": "Асинхронный Python",
    "stack.api": "REST API",
    "stack.security": "Проверка безопасности",
    "stack.maintain": "Поддержка и развитие",
    "cats.eyebrow": "Коллеги по команде",
    "cats.title": "Отдел<br>проверки кода.",
    "cats.text":
      "Тесса и Тесла. В разработке не участвуют, но регулярно проверяют, достаточно ли долго я сижу за компьютером.",
    "cats.tessa.role": "ТЕССА · ТЕСТИРОВЩИК",
    "cats.tessa.desc": "Трёхцветная. Замечает всё, Мяукает, Отвлекает.",
    "cats.tesla.role": "ТЕСЛА · ИНФРАСТРУКТУРА",
    "cats.tesla.desc":
      "Чёрный мейн-кун. Занимает рабочее место, Спокойно наблюдает.",
    "contact.eyebrow": "Контакты",
    "contact.title": "Есть вопрос<br>или <em>предложение?</em>",
    "footer.caption": "Backend-разработчик · Python",
  },
  en: {
    "nav.projects": "Projects",
    "nav.about": "About",
    "nav.stack": "Stack",
    "nav.contact": "Contact",
    "hero.eyebrow": "Backend developer · Python",
    "hero.title": "I write code.<br>I like knowing <em>how it works.</em>",
    "hero.lead":
      "Most of my work is backend development. I enjoy designing systems, reading code and turning my own ideas into working software.",
    "hero.github": "GitHub profile",
    "hero.contact": "Get in touch",
    "hero.note":
      "Currently spending most of my time on FearClient and learning Go.",
    "photo.portrait": "Me. No stock photography here.",
    "projects.eyebrow": "Projects",
    "projects.title": "Things I've<br><em>worked on.</em>",
    "projects.intro":
      "A selection of projects where I worked on development, architecture or the product itself. My role is described for each one.",
    "projects.source": "Source code",
    "fear.subtitle": "A modular Telegram client built on Kurigram.",
    "fear.description":
      "I work on the project independently: design its architecture, write most of the code and maintain the module system. Current work includes the runtime, SDK and module installation.",
    "fear.diagram": "REAL MODULE / TRANSLATION",
    "shift.description":
      "An internal platform for a model agency, covering shift management, reports and team workflows. I designed the backend architecture and built the agency website myself.",
    "shift.note":
      "The platform frontend was built with Claude Code. I reviewed it and made adjustments.",
    "shift.site": "Model agency website",
    "nefor.description":
      "A Telegram dating service. I built the original Python backend, later migrated it to TypeScript and worked on the core product logic.",
    "nefor.note":
      "Another developer later rewrote the backend in Go and added the Mini App.",
    "windows.description":
      "My notes and recommendations for configuring Windows: system settings, useful utilities and practical tweaks.",
    "windows.note":
      "A small reference that may be useful to other Windows users.",
    "about.eyebrow": "About",
    "about.title": "I like to<br><em>understand details.</em>",
    "about.text":
      "I'm a backend developer. Most of my work is in Python, with APIs, databases and asynchronous code. I make architectural decisions in my projects and think through how their parts should interact. I'm currently learning Go and exploring how programming languages and operating systems work under the hood.",
    "about.signoff": "Python · APIs · architecture",
    "story.heading": "How I got into development",
    "story.11.title": "First interest",
    "story.11.text":
      "At 11, I discovered programming, chose Python and started learning it on my own by building small projects.",
    "story.14.title": "A break",
    "story.14.text":
      "At 14, I stepped away from development for a while after burning out.",
    "story.16.title": "Back to coding and first client work",
    "story.16.text":
      'At 16, I returned to development. My first project was a bot for tracking receipts and sales for an Indonesian tobacco retailer. I later built projects for <a href="https://vk.ru/goodgameps" target="_blank" rel="noreferrer">GoodGame</a>, a local store in Samara, and a bot for the <a href="https://yandex.ru/maps/org/404_kiberkhaus/7890234767/?ll=50.097974%2C53.194298&amp;z=17" target="_blank" rel="noreferrer">404 Cyberhouse PC club</a>.',
    "story.next.title": "From a bot to Shift-Hub",
    "story.next.text":
      "A friend asked me to build a bot for tracking shifts and income. Over time, that project grew into the larger and more reliable Shift-Hub platform.",
    "stack.eyebrow": "Technologies",
    "stack.title": "What I<br><em>work with.</em>",
    "stack.backend": "BACKEND",
    "stack.data": "DATA & INFRASTRUCTURE",
    "stack.practices": "DEVELOPMENT",
    "stack.ai": "AI & TOOLING",
    "stack.arch": "Application architecture",
    "stack.async": "Async Python",
    "stack.api": "REST APIs",
    "stack.security": "Security review",
    "stack.maintain": "Maintenance",
    "cats.eyebrow": "Team members",
    "cats.title": "Code review<br>department.",
    "cats.text":
      "Tessa and Tesla. They don't contribute code, but regularly check whether I've been at the computer for too long.",
    "cats.tessa.role": "TESSA · QA",
    "cats.tessa.desc": "Tricolor. Notices everything, Meows, Disturb.",
    "cats.tesla.role": "TESLA · INFRASTRUCTURE",
    "cats.tesla.desc":
      "Black Maine Coon. Claims the workspace, Calmly watches.",
    "contact.eyebrow": "Contact",
    "contact.title": "Have a question<br>or an <em>idea?</em>",
    "footer.caption": "Backend developer · Python",
  },
};
const html=document.documentElement;
const languageButton=document.querySelector(".language-toggle");
const themeButton=document.querySelector(".theme-toggle");
const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".main-nav");
let language="ru";
function setLanguage(next){
  language=next;
  html.lang=next;
  document.querySelectorAll("[data-i18n]").forEach(node=>{
    const value=translations[next][node.dataset.i18n];
    if(value) node.innerHTML=value;
  });
  languageButton.innerHTML=next==="ru"?"<b>RU</b> <span>/</span> EN":"RU <span>/</span> <b>EN</b>";
  languageButton.setAttribute("aria-label",next==="ru"?"Сменить язык":"Switch language");
  document.querySelector(".main-nav").setAttribute("aria-label",next==="ru"?"Основная навигация":"Main navigation");
  themeButton.setAttribute("aria-label",next==="ru"?(html.dataset.theme==="dark"?"Включить светлую тему":"Включить тёмную тему"):(html.dataset.theme==="dark"?"Switch to light theme":"Switch to dark theme"));
  menuButton.setAttribute("aria-label",next==="ru"?"Открыть меню":"Open navigation");
  document.title=next==="ru"?"Keva1z — Backend-разработчик":"Keva1z — Backend Developer";
  document.querySelector('meta[name="description"]').content=next==="ru"?"Keva1z — backend-разработчик. Python, архитектура и проекты.":"Keva1z — backend developer working with Python, APIs and software architecture.";
  document.querySelector('meta[property="og:title"]').content=document.title;
  document.querySelector('meta[property="og:description"]').content=translations[next]["hero.lead"].replace(/<[^>]*>/g,"");
}
languageButton.addEventListener("click",()=>setLanguage(language==="ru"?"en":"ru"));
themeButton.addEventListener("click",()=>{
  const next=html.dataset.theme==="dark"?"light":"dark";
  html.dataset.theme=next;
  themeButton.querySelector(".theme-glyph").textContent=next==="dark"?"☼":"☾";
  themeButton.setAttribute("aria-label",next==="dark"?"Switch to light theme":"Переключить на тёмную тему");
  document.querySelector('meta[name="theme-color"]').content=next==="dark"?"#171a17":"#f0f1ec";
});
menuButton.addEventListener("click",()=>{
  const opened=nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded",String(opened));
});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded","false");
}));
document.querySelector("#year").textContent=new Date().getFullYear();
setLanguage("ru");
