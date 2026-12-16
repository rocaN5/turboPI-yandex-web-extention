(function() {
    'use strict';

    //! ─── CONFIG ─────────────────────────────────────────────────────
    const TARGET_PATH      = 'orders/ar';
    const BLOCK_SELECTOR   = '.tpi-ar--content-section';
    const APP_SELECTOR     = '#app';
    const HEADER_SELECTOR  = '.p-layout__header-wrapper';
    const CONTENT_SELECTOR = '.p-layout__content';
    const PAGE_TITLE       = 'Формирование АР';

    let hiddenApp = null;
    let hiddenHeader = null;

    //! ─── Проверка страницы ──────────────────────────────────────────
    function isTargetPage() {
        return location.pathname.includes(TARGET_PATH);
    }

    //! ─── Монтирование ───────────────────────────────────────────────
    function addTurboBlock() {
        if (document.querySelector(BLOCK_SELECTOR)) return;

        const app = document.querySelector(APP_SELECTOR);
        const header = document.querySelector(HEADER_SELECTOR);
        if (app && app.style.display !== 'none') {
            app.remove();
            hiddenApp = app;
        }
        if (header && header.style.display !== 'none') {
            header.style.display = 'none';
            hiddenHeader = header;
        }

        const overlay = document.createElement('div');
        overlay.className = BLOCK_SELECTOR.slice(1);
        overlay.innerHTML = /*html*/`
            <h1>Заголовок</h1>
        `;

        const content = document.querySelector(CONTENT_SELECTOR);
        if (content) {
            content.appendChild(overlay);
            content.classList.add('tpi-ar--custom-full-page');
        }

        if (typeof tpi_page_listeners === 'function') tpi_page_listeners();

        document.title = PAGE_TITLE;
    }

    //! ─── Размонтирование ────────────────────────────────────────────
    function removeTurboBlock() {
        const block = document.querySelector(BLOCK_SELECTOR);
        if (block) block.remove();

        if (hiddenApp) {
            hiddenApp.style.display = '';
            hiddenApp = null;
        }
        if (hiddenHeader) {
            hiddenHeader.style.display = '';
            hiddenHeader = null;
        }
        if (document.title === PAGE_TITLE) {
            document.title = 'Яндекс Маркет';
        }
    }

    //! ─── Роутинг ────────────────────────────────────────────────────
    function handleUrlChange() {
        if (isTargetPage()) {
            addTurboBlock();
        } else {
            removeTurboBlock();
        }
    }

    //! ─── Инициализация ──────────────────────────────────────────────
    function tpi_page_init() {
        handleUrlChange();

        let lastPathname = location.pathname;
        const observer = new MutationObserver(() => {
            if (lastPathname !== location.pathname) {
                lastPathname = location.pathname;
                handleUrlChange();
            }
        });
        observer.observe(document, { subtree: true, childList: true });

        window.addEventListener('popstate', handleUrlChange);

        const originalPush = history.pushState;
        const originalReplace = history.replaceState;
        history.pushState = function() {
            originalPush.apply(this, arguments);
            handleUrlChange();
        };
        history.replaceState = function() {
            originalReplace.apply(this, arguments);
            handleUrlChange();
        };
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', tpi_page_init);
    } else {
        tpi_page_init();
    }
})();

//! ─── Слушатели событий глобальные ─────────────────────────────────────
function tpi_page_listeners() {
    console.log('🆗 | Слушатели готовы к подключению');
}