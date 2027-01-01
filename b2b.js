// SPDX-License-Identifier: Apache-2.0
// Copyright (C) 2026 Traliran

/* B2B page: full EN/RU language switch. Content uses data-i18n keys, like index and blog pages. */
(function () {
    'use strict';

    var labels = {
        en: {
            nav_ecosystem: 'Ecosystem', nav_about: 'About', nav_news: 'News', nav_blog: 'Blog', nav_b2b: 'B2B',
            b2b_badge: 'Custom Builds & B2B',
            b2b_title: 'Custom Builds, B2B Deployments & Integrations',
            b2b_subtitle: 'is 100% free and open-source under the AGPLv3 license. If you are a team, agency, or Web3 project that needs a ready-to-use, zero-server AI workspace tailored to your internal workflows without spending weeks on configuration — I provide custom turn-key deployments.',
            b2b_order: 'Contact via Email ↗',
            b2b_view_services: 'View services ↓',
            b2b_services_title: 'Available B2B Services',
            b2b_services_sub: 'Pay once for implementation, use forever with your own API keys.',
            b2b_t1_title: 'Branded Workspace',
            b2b_t1_f1t: 'Custom UI Branding:',
            b2b_t1_f1d: 'your company logo, color palette, and custom styling.',
            b2b_t1_f2t: 'Team Prompt Library:',
            b2b_t1_f2d: "pre-configured system prompts and templates tailored for your team's everyday tasks.",
            b2b_t2_title: 'Self-Hosted Hub + Python/SQLite Sync',
            b2b_t2_f1: 'Everything in Branded Workspace.',
            b2b_t2_f2t: 'Lightweight Local Backend:',
            b2b_t2_f2d: 'fast Python + SQLite local backend for optional internal history and prompt synchronization between team members without third-party SaaS dependency.',
            b2b_t3_title: 'Custom Feature Development',
            b2b_t3_f1: 'Specialized features.',
            b2b_t3_f2: 'Custom API integrations, data parsers, or specific export/import formats.',
            b2b_t4_title: 'Subscription',
            b2b_t4_price: '$100/month or $1000/year',
            b2b_t4_f1t: 'Branded Workspace Support:',
            b2b_t4_f1d: "porting updates from the open-source hub into your team's internal version.",
            b2b_t4_f2t: 'Small & Medium Edits:',
            b2b_t4_f2d: 'free for the paying subscriber; large or time-consuming changes are quoted separately via email',
            b2b_privacy_title: 'Privacy & Infrastructure',
            b2b_p1_title: '100% Client-Side / Zero-Server Footprint',
            b2b_p1_text: "API keys and sensitive prompts stay in each team member's browser storage (IndexedDB) or local SQLite DB.",
            b2b_p2_title: 'Zero Monthly SaaS Fees',
            b2b_p2_text: 'Pay once for implementation, use forever with your own API keys (OpenAI, Anthropic, OpenRouter, Ollama, etc.). The optional Tier 4 subscription is not a SaaS fee — it covers updates porting and support for your branded workspace.',
            b2b_steps_title: 'How to Order',
            b2b_step: 'Step',
            b2b_s1_title: 'Contact & finalize specs by email',
            b2b_s1_text: 'Describe your team size, workflow, and what you need; we finalize specs & details via email.',
            b2b_form_link: 'Contact via Email (cwcom@proton.me) ↗',
            b2b_s3_title: '50% prepay in crypto',
            b2b_s3_text: 'USDT, USDC, SOL, BTC, ETH.',
            b2b_s4_title: 'Test build in 1–3 days',
            b2b_s4_text: 'Build delivered within 1–3 days on a test instance.',
            b2b_s5_title: 'Approval & handover',
            b2b_s5_text: 'Final approval, remaining 50% payment, and transfer of sources / deployment scripts.',
            b2b_cta_title: 'Ready to start?',
            b2b_cta_text: 'Tell me about your workflow — I will reply with specs, timeline, and a fixed quote.',
            b2b_email: 'Email: cwcom@proton.me ↗'
        },
        ru: {
            nav_ecosystem: 'Экосистема', nav_about: 'Обо мне', nav_news: 'Новости', nav_blog: 'Блог', nav_b2b: 'B2B',
            b2b_badge: 'Кастомные сборки и B2B',
            b2b_title: 'Кастомные сборки, B2B-внедрения и интеграции',
            b2b_subtitle: '— это 100% бесплатный проект с открытым кодом под лицензией AGPLv3. Если вы команда, агентство или Web3-проект и вам нужно готовое AI-рабочее место без серверов под ваши внутренние процессы, без недель настройки — я делаю внедрения под ключ.',
            b2b_order: 'Написать на почту ↗',
            b2b_view_services: 'Смотреть услуги ↓',
            b2b_services_title: 'Доступные B2B-услуги',
            b2b_services_sub: 'Оплатите внедрение один раз и пользуйтесь вечно с вашими собственными API-ключами.',
            b2b_t1_title: 'Брендированное рабочее место',
            b2b_t1_f1t: 'Кастомный UI-брендинг:',
            b2b_t1_f1d: 'ваш логотип, фирменная палитра и стили.',
            b2b_t1_f2t: 'Библиотека промптов команды:',
            b2b_t1_f2d: 'готовые системные промпты и шаблоны под повседневные задачи вашей команды.',
            b2b_t2_title: 'Селфхостед-хаб + синхронизация Python/SQLite',
            b2b_t2_f1: 'Всё из тарифа «Брендированное рабочее место».',
            b2b_t2_f2t: 'Лёгкий локальный бэкенд:',
            b2b_t2_f2d: 'быстрый локальный бэкенд на Python + SQLite для внутренней истории и синхронизации промптов между участниками команды без сторонних SaaS-зависимостей.',
            b2b_t3_title: 'Кастомная разработка',
            b2b_t3_f1: 'Специализированные функции.',
            b2b_t3_f2: 'Кастомные API-интеграции, парсеры данных или нужные форматы экспорта/импорта.',
            b2b_t4_title: 'Подписка',
            b2b_t4_price: '100 $/мес или 1000 $/год',
            b2b_t4_f1t: 'Поддержка брендированного воркспейса:',
            b2b_t4_f1d: 'перенос обновлений из open-source хаба во внутреннюю версию вашей команды.',
            b2b_t4_f2t: 'Мелкие и средние правки:',
            b2b_t4_f2d: 'бесплатно для платящего подписчика; крупные и трудозатратные изменения обсуждаются отдельно по эл. почте',
            b2b_privacy_title: 'Приватность и инфраструктура',
            b2b_p1_title: '100% клиентская архитектура / ноль серверов',
            b2b_p1_text: 'API-ключи и чувствительные промпты хранятся в браузере участника вашей команды (IndexedDB) или в локальной SQLite-базе.',
            b2b_p2_title: 'Ноль ежемесячных SaaS-платежей',
            b2b_p2_text: 'Оплатите внедрение один раз и пользуйтесь вечно с вашими собственными API-ключами (OpenAI, Anthropic, OpenRouter, Ollama и др.). Дополнительная подписка Tier 4 — это не SaaS-плата, а поддержка и перенос обновлений для вашего брендированного воркспейса.',
            b2b_steps_title: 'Как заказать',
            b2b_step: 'Шаг',
            b2b_s1_title: 'Связь и согласование ТЗ по эл. почте',
            b2b_s1_text: 'Опишите размер команды, рабочие процессы и что вам нужно; ТЗ и детали согласуем по эл. почте.',
            b2b_form_link: 'Написать на почту (cwcom@proton.me) ↗',
            b2b_s3_title: 'Предоплата 50% в крипте',
            b2b_s3_text: 'USDT, USDC, SOL, BTC, ETH.',
            b2b_s4_title: 'Тестовая сборка за 1–3 дня',
            b2b_s4_text: 'Сборка будет готова за 1–3 дня на тестовом инстансе.',
            b2b_s5_title: 'Приёмка и передача',
            b2b_s5_text: 'Финальное подтверждение, оставшиеся 50% оплаты и передача исходников / скриптов деплоя.',
            b2b_cta_title: 'Готовы начать?',
            b2b_cta_text: 'Расскажите о ваших процессах — я отвечу с ТЗ, сроками и фиксированной ценой.',
            b2b_email: 'Почта: cwcom@proton.me ↗'
        }
    };

    var lang = 'en';

    function applyLang(next) {
        lang = next;
        document.documentElement.lang = next;
        var dict = labels[next];
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            var key = el.getAttribute('data-i18n');
            if (dict[key]) el.textContent = dict[key];
        });
        // Step numbers share one label ("Step N" / "Шаг N").
        document.querySelectorAll('[data-step]').forEach(function (el) {
            el.textContent = dict.b2b_step + ' ' + el.getAttribute('data-step');
        });
        document.getElementById('lang-toggle').textContent = next.toUpperCase();
    }

    document.addEventListener('DOMContentLoaded', function () {
        document.getElementById('lang-toggle').addEventListener('click', function () {
            applyLang(lang === 'en' ? 'ru' : 'en');
        });
        applyLang('en');
    });
})();
