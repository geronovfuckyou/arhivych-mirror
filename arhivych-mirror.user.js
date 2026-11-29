// ==UserScript==
// @name         АРХИВЫЧ / ЗЕРКАЛО
// @namespace    arhivych
// @version      1.4.1
// @description  Зеркальное отражение видео ВКонтакте и VK Видео.
// @author       АРХИВЫЧ
// @match        https://vk.ru/*
// @match        https://*.vk.ru/*
// @match        https://vk.com/*
// @match        https://*.vk.com/*
// @match        https://vkvideo.ru/*
// @match        https://*.vkvideo.ru/*
// @grant        none
// @run-at       document-idle
// @noframes
// @homepageURL  https://github.com/geronovfuckyou/arhivych-mirror
// @supportURL   https://github.com/geronovfuckyou/arhivych-mirror/issues
// @updateURL    https://raw.githubusercontent.com/geronovfuckyou/arhivych-mirror/main/arhivych-mirror.meta.js
// @downloadURL  https://raw.githubusercontent.com/geronovfuckyou/arhivych-mirror/main/arhivych-mirror.user.js
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAMAAAAoLQ9TAAAAYFBMVEWGcWyno52Hgn7CurNBQD8WFhgAAAAKCgz///8mJic2NTaMiIRJR0bLw7r///90a2h2c3AgHyBnXFmalZCpdnBVVVVkYV6loJu0raa6sqy5tK3MdW3BubGWa2VeWliRYFsS73wjAAAAIHRSTlP2/+T//v4A/AT///H+lTn+/P/+/v8D+/++pP//of/9/2ipcJcAAACcSURBVHjaZY9LAoQgDEPrOOXTgqCgKPi5/y0HHV2ZVd8iSQNCCdGt7D2vnagASig7aazSk60Ao5pJIvY9oqRZjSDsyX9JsgK64WJ9ueTQwaIlSr2Vsl3HAoDGGBcPiI7I4Ad210Ab2Dc5BZeZwYfU7Mwp5JRbzwG4N4bcdgzRGfOtluWM17GUWEOxht61RE/t67HX669xz3x3z/8BEtELcPSOND8AAAAASUVORK5CYII=
// @icon64       data:image/png;base64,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
// ==/UserScript==

(() => {
    'use strict';

    const KEY = 'arhivych:mirror';
    const MEDIA = 'video.player-media';
    const TIMER = '.controls-left > .time';

    let enabled = sessionStorage.getItem(KEY) === '1';
    let video = null;
    let timer = null;
    let originalScale = null;
    let hostSelector = '';
    let lastUrl = location.href;
    let lastScan = -Infinity;
    let searchUntil = performance.now() + 10000;
    let pendingSearch = 0;
    let needsSearch = false;

    const button = document.createElement('button');
    button.id = 'arhivych-player-mirror';
    button.type = 'button';

    // Solar Icons — 480 Design, CC BY 4.0
    // https://icon-sets.iconify.design/solar/flip-horizontal-line-duotone/
    // https://creativecommons.org/licenses/by/4.0/

    button.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg"
             width="24" height="24" viewBox="0 0 24 24"
             aria-hidden="true">
            <g fill="none" stroke="currentColor"
               stroke-width="1.5" stroke-linecap="round">
                <path d="M2 5.88641V18.1136C2 19.8158 2 20.6669 2.54242 20.946C3.08484 21.2251 3.77738 20.7305 5.16248 19.7411L6.74372 18.6117C7.35957 18.1718 7.6675 17.9518 7.83375 17.6288C8 17.3057 8 16.9273 8 16.1705V7.8296C8 7.07277 8 6.69435 7.83375 6.3713C7.6675 6.04825 7.35957 5.8283 6.74371 5.3884L5.16247 4.25894C3.77738 3.26959 3.08484 2.77491 2.54242 3.05405C2 3.33319 2 4.18426 2 5.88641Z"/>
                <path d="M22 5.88641V18.1136C22 19.8158 22 20.6669 21.4576 20.946C20.9152 21.2251 20.2226 20.7305 18.8375 19.7411L17.2563 18.6117C16.6404 18.1718 16.3325 17.9518 16.1662 17.6288C16 17.3057 16 16.9273 16 16.1705V7.8296C16 7.07277 16 6.69435 16.1662 6.3713C16.3325 6.04825 16.6404 5.8283 17.2563 5.3884L18.8375 4.25894C20.2226 3.26959 20.9152 2.77491 21.4576 3.05405C22 3.33319 22 4.18426 22 5.88641Z"/>
                <path d="M12 14V10M12 6V2M12 22V18"
                      opacity=".5"/>
            </g>
        </svg>`;

    button.style.cssText = `
        display:inline-flex;
        align-items:center;
        justify-content:center;
        flex:0 0 36px;
        width:36px;
        height:36px;
        margin:0 0 0 8px;
        padding:0;
        border:0;
        border-radius:4px;
        background:transparent;
        color:#fff;
        cursor:pointer;
        transition:color .15s,background-color .15s;
    `;

    function updateButton() {
        const label = enabled
            ? 'Вернуть исходное изображение'
            : 'Зеркальное отражение';

        button.style.color = enabled ? '#71aaff' : '#fff';
        button.title = label;
        button.setAttribute('aria-label', label);
        button.setAttribute('aria-pressed', String(enabled));
    }

    function apply() {
        if (!enabled || !video?.isConnected) return;

        const style = video.style;

        if (!originalScale) {
            originalScale = {
                value: style.getPropertyValue('scale'),
                priority: style.getPropertyPriority('scale')
            };
        }

        if (style.getPropertyValue('scale') !== '-1 1' ||
            style.getPropertyPriority('scale') !== 'important') {
            style.setProperty('scale', '-1 1', 'important');
        }
    }

    function restore() {
        if (!video || !originalScale) return;

        const style = video.style;

        if (style.getPropertyValue('scale') === '-1 1' &&
            style.getPropertyPriority('scale') === 'important') {
            if (originalScale.value) {
                style.setProperty(
                    'scale',
                    originalScale.value,
                    originalScale.priority
                );
            } else {
                style.removeProperty('scale');
            }
        }

        originalScale = null;
    }

    const styleObserver = new MutationObserver(apply);

    function syncMirror() {
        styleObserver.disconnect();

        if (!enabled) {
            restore();
            return;
        }

        if (!video?.isConnected) return;

        apply();

        styleObserver.observe(video, {
            attributes: true,
            attributeFilter: ['style']
        });
    }

    button.addEventListener('click', event => {
        event.preventDefault();
        event.stopPropagation();

        enabled = !enabled;
        sessionStorage.setItem(KEY, enabled ? '1' : '0');

        syncMirror();
        updateButton();
    });

    for (const type of ['pointerdown', 'dblclick']) {
        button.addEventListener(type, event => {
            event.stopPropagation();
        });
    }

    button.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.stopPropagation();
        }
    });

    button.addEventListener('mouseenter', () => {
        button.style.background = 'rgba(255,255,255,.1)';
    });

    button.addEventListener('mouseleave', () => {
        button.style.background = 'transparent';
    });

    const controlsObserver = new MutationObserver(() => {
        if (!timer?.isConnected ||
            timer.nextElementSibling !== button) {
            placeButton();
        }
    });

    function placeButton() {
        if (!video?.isConnected) return;

        const next = video.getRootNode().querySelector(TIMER);

        if (!next) {
            controlsObserver.disconnect();
            button.remove();
            timer = null;
            return;
        }

        if (next !== timer) {
            controlsObserver.disconnect();
            timer = next;

            controlsObserver.observe(timer.parentElement, {
                childList: true
            });
        }

        if (timer.nextElementSibling !== button) {
            timer.after(button);
        }
    }

    const resizeObserver = new ResizeObserver(entries => {
        for (const entry of entries) {
            if (entry.target !== video) continue;

            const { width, height } = entry.contentRect;

            if (!width || !height) {
                needsSearch = true;
            }
        }
    });

    function area(el) {
        const r = el.getBoundingClientRect();

        if (r.width < 160 || r.height < 90) return 0;

        const width = Math.max(
            0, Math.min(r.right, innerWidth) - Math.max(r.left, 0)
        );

        const height = Math.max(
            0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)
        );

        return width * height;
    }

    function findVideo(force = false) {
        const now = performance.now();
        const delay = now < searchUntil ? 2000 : 15000;

        if (!force && now - lastScan < delay) return null;

        lastScan = now;

        let best = null;
        let bestArea = 0;

        function inspect(root) {
            for (const el of root.querySelectorAll(MEDIA)) {
                const size = area(el);

                if (size > bestArea) {
                    best = el;
                    bestArea = size;
                }
            }
        }

        if (hostSelector) {
            for (const host of document.querySelectorAll(hostSelector)) {
                if (host.shadowRoot) inspect(host.shadowRoot);
            }
        }

        if (!best) {
            function scan(root) {
                inspect(root);

                for (const el of root.querySelectorAll('*')) {
                    if (el.shadowRoot) scan(el.shadowRoot);
                }
            }

            scan(document);
        }

        const host = best?.getRootNode().host;

        if (host) {
            if (host.localName.includes('-')) {
                hostSelector = host.localName;
            } else if (host.id) {
                hostSelector = '#' + CSS.escape(host.id);
            } else if (host.classList.length) {
                hostSelector = host.localName + '.' +
                    CSS.escape(host.classList[0]);
            }
        }

        return best;
    }

    function bind(next) {
        if (next === video) return;

        styleObserver.disconnect();
        controlsObserver.disconnect();
        resizeObserver.disconnect();

        restore();
        button.remove();

        video = next;
        timer = null;
        needsSearch = false;

        if (!video) return;

        resizeObserver.observe(video);
        syncMirror();
        placeButton();
    }

    function update(force = false) {
        if (document.hidden) return;

        const now = performance.now();
        const navigated = lastUrl !== location.href;

        if (navigated) {
            lastUrl = location.href;
            searchUntil = now + 10000;
        }

        if (video && !video.isConnected) {
            bind(null);
            searchUntil = now + 10000;
            force = true;
        }

        if (video && !navigated && !needsSearch &&
            !force && now >= searchUntil) {

            if (!timer?.isConnected ||
                timer.nextElementSibling !== button) {
                placeButton();
            }

            return;
        }

        const next = findVideo(
            force || navigated || needsSearch
        );

        needsSearch = false;

        if (next) {
            bind(next);
        }

        if (video?.isConnected) {
            if (!timer?.isConnected ||
                timer.nextElementSibling !== button) {
                placeButton();
            }
        }
    }

    document.addEventListener('click', event => {
        for (const node of event.composedPath()) {
            if (!(node instanceof ShadowRoot)) continue;

            const media = node.querySelector(MEDIA);

            if (media && area(media) > 0) {
                bind(media);
                searchUntil = 0;
                return;
            }
        }

        if (video?.isConnected) return;

        clearTimeout(pendingSearch);

        pendingSearch = setTimeout(() => {
            searchUntil = performance.now() + 8000;
            update();
        }, 350);
    }, true);

    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) update(true);
    });

    window.addEventListener('popstate', () => {
        update(true);
    });

    updateButton();
    update(true);

    setInterval(update, 2000);
})();
