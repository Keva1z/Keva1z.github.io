const translations = {
ru: {
"nav.projects":"Проекты","nav.about":"Обо мне","nav.stack":"Стек","nav.contact":"Контакты",
"hero.eyebrow":"Backend-разработчик · Python","hero.title":"Люблю создавать<br>вещи, которые <em>имеют смысл.</em>","hero.lead":"Backend-системы, модульная архитектура и продукты, которые остаются понятными по мере роста.","hero.github":"GitHub профиль","hero.contact":"Связаться","hero.note":"Обычно думаю об архитектуре, крайних случаях и о том, почему что-то тормозит.","photo.portrait":"Чуть меньше вайба стокового фото.",
"projects.eyebrow":"Избранные проекты","projects.title":"Создано, сломано,<br><em>понято.</em>","projects.intro":"Несколько проектов, над которыми я действительно много думал. Разные задачи, одна любовь к тому, как всё устроено.","projects.source":"Открыть репозиторий",
"fear.subtitle":"Модульный Telegram-клиент с расширяемой средой выполнения.","fear.description":"Самостоятельно проектирую архитектуру и разрабатываю клиент. Жизненный цикл модулей, SDK и распространение пакетов сделаны так, чтобы расширение клиента было предсказуемым, а не хрупким.","fear.diagram":"Небольшой взгляд под капот",
"shift.description":"Внутренняя платформа управления сменами команды. Моя основная зона ответственности — backend-архитектура и бизнес-логика.","shift.note":"Frontend создан с помощью ИИ; я проверял и дорабатывал результат.",
"nefor.description":"Telegram-сервис знакомств. Разработал первоначальный backend и значительную часть первой реализации продукта.","nefor.note":"Последующую разработку Go-backend и Mini App выполнял другой разработчик.",
"windows.description":"Практическая коллекция советов по настройке Windows, твиков и рекомендаций по конфигурации.","windows.note":"Полезный ресурс, а не огромный программный продукт. И это нормально.",
"about.eyebrow":"Немного обо мне","about.title":"Мне интереснее<br><em>как всё работает.</em>","about.text":"Я backend-разработчик, которому нравится разбираться в системах изнутри: как движутся данные, где проходят границы ответственности, что может сломаться и как не дать сложности выйти из-под контроля. Ценю понятную архитектуру, надёжность на практике и код, который сможет прочитать другой человек.","about.signoff":"Продолжаю учиться. Продолжаю создавать.",
"stack.eyebrow":"Инструменты","stack.title":"Привычный<br><em>набор.</em>","stack.backend":"BACKEND","stack.data":"ДАННЫЕ И ИНФРА","stack.practices":"ПОДХОДЫ","stack.arch":"Проектирование систем","stack.async":"Асинхронность","stack.api":"Проектирование API","stack.security":"Проверка безопасности","stack.maintain":"Поддерживаемость",
"cats.eyebrow":"Важные участники команды","cats.title":"Отдел<br>код-ревью.","cats.text":"Два старших специалиста. Сильные мнения, сомнительная доступность и безупречный график сна.","cats.tessa.role":"КОНТРОЛЬ КАЧЕСТВА","cats.tessa.desc":"Находит баги. Иногда специально.","cats.tesla.role":"ИНФРАСТРУКТУРА","cats.tesla.desc":"Следит за сервером. Спит на клавиатуре.",
"contact.eyebrow":"Есть интересная задача?","contact.title":"Давай сделаем,<br>чтобы <em>работало.</em>","footer.caption":"Backend-разработчик · Создаю с пониманием."
},
en: {
"nav.projects":"Projects","nav.about":"About","nav.stack":"Stack","nav.contact":"Contact",
"hero.eyebrow":"Backend engineer · Python","hero.title":"I like building<br>things that <em>make sense.</em>","hero.lead":"Backend systems, modular architecture and products that stay understandable as they grow.","hero.github":"GitHub profile","hero.contact":"Get in touch","hero.note":"Usually thinking about architecture, edge cases, and why something is slow.","photo.portrait":"A little less stock-photo energy.",
"projects.eyebrow":"Selected work","projects.title":"Built, broken,<br><em>understood.</em>","projects.intro":"A few things I've spent real time thinking through. Different problems, same obsession with how things fit together.","projects.source":"Explore repository",
"fear.subtitle":"A modular Telegram client built around an extensible runtime.","fear.description":"Designed and developed as a solo project. A module lifecycle, SDK and package distribution flow built to make extending the client predictable rather than fragile.","fear.diagram":"A small look under the hood",
"shift.description":"An internal shift-management platform for a team. I focused on backend architecture and core business logic.","shift.note":"Frontend built with AI assistance; reviewed and refined by me.",
"nefor.description":"A Telegram dating service. I built the original backend and much of the initial product implementation.","nefor.note":"Later backend and Mini App development were handled by another developer.",
"windows.description":"A practical collection of Windows configuration tips, tweaks and setup recommendations.","windows.note":"A useful resource, not a giant software product. And that's fine.",
"about.eyebrow":"A bit about me","about.title":"More interested<br>in <em>how it works.</em>","about.text":"I'm a backend developer who enjoys understanding systems from the inside: how data moves, where boundaries belong, what can fail, and how to keep complexity manageable. I care about clear architecture, practical reliability and code that another person can actually read.","about.signoff":"Still learning. Still building.",
"stack.eyebrow":"Tools of the trade","stack.title":"The usual<br><em>suspects.</em>","stack.backend":"BACKEND","stack.data":"DATA & INFRA","stack.practices":"PRACTICES","stack.arch":"System design","stack.async":"Async programming","stack.api":"API design","stack.security":"Security review","stack.maintain":"Maintainability",
"cats.eyebrow":"Important team members","cats.title":"Code review<br>department.","cats.text":"Two senior supervisors. Strong opinions, questionable availability, excellent nap scheduling.","cats.tessa.role":"QUALITY ASSURANCE","cats.tessa.desc":"Finds bugs. Sometimes on purpose.","cats.tesla.role":"INFRASTRUCTURE","cats.tesla.desc":"Monitors the server. Sleeps on the keyboard.",
"contact.eyebrow":"Have something interesting?","contact.title":"Let's make it<br><em>work properly.</em>","footer.caption":"Backend engineer · Building with intention."
}
};
const html = document.documentElement;
const languageButton = document.querySelector(".language-toggle");
const themeButton = document.querySelector(".theme-toggle");
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
let language = "en";
function setLanguage(next) {
  language = next;
  html.lang = next;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const value = translations[next][node.dataset.i18n];
    if (value) node.innerHTML = value;
  });
  languageButton.innerHTML = next === "en" ? 'RU <span>/</span> <b>EN</b>' : '<b>RU</b> <span>/</span> EN';
  document.title = next === "en" ? "Keva1z — Backend Engineer" : "Keva1z — Backend-разработчик";
}
languageButton.addEventListener("click", () => setLanguage(language === "en" ? "ru" : "en"));
themeButton.addEventListener("click", () => {
  const next = html.dataset.theme === "dark" ? "light" : "dark";
  html.dataset.theme = next;
  themeButton.querySelector(".theme-glyph").textContent = next === "dark" ? "☼" : "☾";
  document.querySelector('meta[name="theme-color"]').content = next === "dark" ? "#17171b" : "#f1eef2";
});
menuButton.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(opened));
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
document.querySelector("#year").textContent = new Date().getFullYear();
setLanguage("en");