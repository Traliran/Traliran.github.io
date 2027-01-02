// SPDX-License-Identifier: Apache-2.0
// Copyright (C) 2026 Traliran

let currentLang = 'en'; // default language — English

document.addEventListener('DOMContentLoaded', () => {
    loadNews();
    setupEventListeners();
});

const i18n = {
    ru: {
        nav_ecosystem: 'Экосистема',
        nav_about: 'Обо мне',
        nav_news: 'Новости',
        nav_blog: 'Блог',
        nav_b2b: 'B2B',
        nav_taih: 'AI Hub',
        b2b_note_title: 'Traliran AI Hub для бизнеса',
        b2b_note_text: 'Нужно брендированное AI-рабочее место для вашей команды? Смотрите B2B-внедрения, кастомные сборки и подписку на поддержку.',
        b2b_note_btn: 'B2B и кастомные сборки →',
        btn_details: 'Подробнее →',
        hero_badge: 'Minimalist Unix & AI Ecosystem',
        hero_title: 'Traliran',
        hero_desc: 'Владей своей машиной, владей своими инструментами. Go, C11, POSIX, local-first',
        btn_view_projects: 'Смотреть проекты ↓',
        title_projects: 'Проекты и Разработки',
        card_taih_desc: 'Лёгкий приватный веб-клиент для LLM прямо в браузере: Groq, Gemini, OpenAI, OpenRouter, DeepSeek, Qwen, GLM, Claude и локальные Ollama / Llama.cpp без посредников.',
        card_drift_desc: 'Специальная редакция AI Hub в эстетике тайлинговых оконных менеджеров: бесконечный десктоп-канвас и workflow для клавиатурных пользователей.',
        durank_desc: 'Ультрабыстрый анализатор занятого места на диске. Написан на C11 в одном файле, мгновенно визуализирует структуры папок прямо в терминале.',
        notess_desc: 'Минималистичный десктопный клиент для мгновенной отправки заметок в Memos API v1. Без тяжелых JSON-библиотек и фреймворков.',
        cwtnote_desc: 'Локальные Markdown-заметки для Linux desktop на C/GTK4 и libadwaita: авто-коммиты в Git при сохранении, вики-ссылки, предпросмотр и быстрый ввод.',
        memossl_desc: 'Нативный клиент Memos для Linux на Go, GTK 4 и Libadwaita с офлайн-кэшем SQLite, офлайн-очередью и без встроенного веб-движка.',
        auc_desc: 'Практическое руководство по управлению AI-командой разработки: архитектура, спецификации, контракты и приёмка результата по явным критериям. 18 глав, три языка, Markdown и PDF.',
        ctinyasr_desc: 'Однобинарная диктовка на C11: записывает речь, распознаёт через встроенный TinyASR (en/ru/uk) и вставляет текст в активное окно Wayland или X11.',
        title_about: 'Обо мне и Инженерной философии',
        about_lead: 'Привет! Я Traliran — разработчик программного обеспечения, сфокусированный на создании легковесных системных утилит, приватных инструментов для работы с ИИ.',
        about_body: 'Мой подход основан на снижении системных накладных расходов: я предпочитаю чистый C11, ванильный JavaScript и POSIX-совместимые стандарты громоздким фреймворкам. Всё ПО разрабатывается по принципам Unix — каждая утилита делает одну вещь и делает её максимально быстро.',
        ph_bloat: 'Минимальное потребление ОЗУ, отсутствие тяжелых зависимостей и мгновенный холодный запуск.',
        ph_privacy: 'Прямое взаимодействие клиент-сервер (включая работу с LLM) без сбора метрик и сторонних прокси.',
        title_news: 'Новости и Релизы',
        btn_read_onsite: 'Читать на сайте →',
        devto_desc: 'Публикую разборы системного программирования, Fedora / Linux, написания клиентов C/GTK и тонкостей оптимизации.',
        footer_slogan: 'Crafting lightweight Linux ecosystem & privacy-first AI software.',
        support_title: 'Поддержать разработку',
        support_sub: 'Если мои open-source проекты приносят вам пользу:'
    },
    en: {
        nav_ecosystem: 'Ecosystem',
        nav_about: 'About',
        nav_news: 'News',
        nav_blog: 'Blog',
        nav_b2b: 'B2B',
        nav_taih: 'AI Hub',
        b2b_note_title: 'Traliran AI Hub for Business',
        b2b_note_text: 'Need a branded, self-hosted AI workspace for your team? See B2B deployments, custom builds, and the support subscription.',
        b2b_note_btn: 'B2B & Custom Builds →',
        btn_details: 'Details →',
        hero_badge: 'Minimalist Unix & AI Ecosystem',
        hero_title: 'Traliran',
        hero_desc: 'Own your machine, own your tools. Go, C11, POSIX, local-first',
        btn_view_projects: 'View projects ↓',
        title_projects: 'Projects & Work',
        card_taih_desc: 'Lightweight privacy-first LLM web client running in your browser: Groq, Gemini, OpenAI, OpenRouter, DeepSeek, Qwen, GLM, Claude and local Ollama / Llama.cpp with zero middlemen.',
        card_drift_desc: 'Special AI Hub edition in tiling window manager aesthetics: infinite desktop canvas and keyboard-first workflow.',
        durank_desc: 'Ultra-fast disk usage analyzer. Single-file C11, instantly visualizes folder structures in the terminal.',
        notess_desc: 'Minimalist desktop client for instant note capture to Memos API v1. No heavy JSON libs or frameworks.',
        cwtnote_desc: 'Local-first Markdown notes for Linux desktop in C/GTK4 & libadwaita with automatic Git history, wikilinks, live preview, and fast capture.',
        memossl_desc: 'Native Linux client for Memos in Go, GTK 4, and Libadwaita with an offline-first SQLite cache, offline queue, and no embedded web engine.',
        auc_desc: 'A practical guide to managing an AI development team: architecture, specifications, contracts, and acceptance by explicit criteria. 18 chapters, three languages, Markdown and PDF.',
        ctinyasr_desc: 'Single-binary C11 dictation: records speech, transcribes with embedded TinyASR (en/ru/uk), and injects text into the active Wayland or X11 window.',
        title_about: 'About & Engineering Philosophy',
        about_lead: 'Hi! I’m Traliran — a software developer focused on lightweight system utilities, privacy-first AI tools.',
        about_body: 'My approach is about cutting overhead: pure C11, vanilla JavaScript and POSIX standards instead of bloated frameworks. All software follows the Unix way — do one thing and do it fast.',
        ph_bloat: 'Minimal RAM usage, no heavy dependencies and instant cold start.',
        ph_privacy: 'Direct client-server communication (including LLMs) with no metrics collection or third-party proxies.',
        title_news: 'News & Releases',
        btn_read_onsite: 'Read on-site →',
        devto_desc: 'I write about systems programming, Fedora / Linux, C/GTK clients and optimization details.',
        footer_slogan: 'Crafting lightweight Linux ecosystem & privacy-first AI software.',
        support_title: 'Support development',
        support_sub: 'If my open-source projects are useful to you:'
    }
};

function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = i18n[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) el.innerText = dict[key];
    });
    document.getElementById('lang-toggle').innerText = lang.toUpperCase();
    loadNews();
}

// 1. Load news from news.json (with a clickable project link)
async function loadNews() {
    try {
        const response = await fetch('data/news.json');
        const news = await response.json();
        const container = document.getElementById('news-container');
        if (!container) return;
        container.innerHTML = '';

        news.forEach(item => {
            const el = document.createElement('div');
            el.className = 'news-item';
            el.innerHTML = `
                <div class="news-date">${item.date}</div>
                <div class="news-body">
                    <h4>${currentLang === 'ru' ? item.title_ru : item.title_en}</h4>
                    <p>${currentLang === 'ru' ? item.summary_ru : item.summary_en}</p>
                    ${item.link ? `<a class="news-link" href="${item.link}" target="_blank" rel="noopener">${currentLang === 'ru' ? 'Открыть проект ↗' : 'Open project ↗'}</a>` : ''}
                </div>
            `;
            container.appendChild(el);
        });
    } catch (e) {
        console.error('Ошибка загрузки news.json', e);
    }
}

function setupEventListeners() {
    document.getElementById('lang-toggle').addEventListener('click', () => {
        applyLang(currentLang === 'en' ? 'ru' : 'en');
    });
    setupProjectModal();
    applyLang('en');
}

// Click on a mini card opens a detail window with the SAME title / image / description
function setupProjectModal() {
    const modal = document.getElementById('project-modal');
    if (!modal) return;
    const modalBadge = document.getElementById('project-modal-badge');
    const modalTitle = document.getElementById('project-modal-title');
    const modalImg = document.getElementById('project-modal-image');
    const modalDesc = document.getElementById('project-modal-desc');
    const modalImgWrap = modal.querySelector('.project-modal-image-wrap');
    const modalTags = document.getElementById('project-modal-tags');
    const modalLinks = document.getElementById('project-modal-links');
    const closeBtn = document.getElementById('project-modal-close');

    function openFromCard(card) {
        const badge = card.querySelector('.card-header .badge');
        const title = card.querySelector('h3');
        const desc = card.querySelector('p');
        const img = card.querySelector('.card-gallery-preview img');
        const tags = card.querySelectorAll('.tags span');
        const links = card.querySelectorAll('.card-footer-actions a');

        modalBadge.innerText = badge ? badge.innerText : '';
        modalTitle.innerText = title ? title.innerText : '';
        modalDesc.innerText = desc ? desc.innerText : '';

        if (img) {
            modalImgWrap.style.display = '';
            modalImg.onerror = null;
            modalImg.src = img.currentSrc || img.src;
            modalImg.alt = img.alt || modalTitle.innerText;
        } else {
            modalImgWrap.style.display = 'none';
            modalImg.removeAttribute('src');
            modalImg.alt = modalTitle.innerText;
        }

        modalTags.innerHTML = '';
        tags.forEach(t => {
            const s = document.createElement('span');
            s.innerText = t.innerText;
            modalTags.appendChild(s);
        });

        modalLinks.innerHTML = '';
        links.forEach(a => {
            const copy = document.createElement('a');
            copy.href = a.href;
            copy.target = '_blank';
            copy.rel = 'noopener';
            copy.className = a.className;
            copy.innerText = a.innerText;
            modalLinks.appendChild(copy);
        });

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    document.querySelectorAll('.project-card').forEach(card => {
        // Open on click anywhere except real links/buttons
        card.addEventListener('click', (e) => {
            if (e.target.closest('a, button')) return;
            openFromCard(card);
        });
        // Keyboard: Enter / Space opens
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openFromCard(card);
            }
        });
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    closeBtn.addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
    });
}

async function copyCrypto(text, btn) {
    try {
        await navigator.clipboard.writeText(text);
    } catch (e) {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
    }
    if (btn) {
        const old = btn.innerText;
        btn.innerText = '✓';
        setTimeout(() => { btn.innerText = old; }, 1200);
    }
}
