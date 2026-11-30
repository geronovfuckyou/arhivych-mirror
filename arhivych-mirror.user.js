// ==UserScript==
// @name         АРХИВЫЧ / ЗЕРКАЛО
// @namespace    arhivych
// @version      1.4.4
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
// @icon         https://raw.githubusercontent.com/geronovfuckyou/arhivych-mirror/main/mirror-icon16.png
// @icon64       https://raw.githubusercontent.com/geronovfuckyou/arhivych-mirror/main/mirror-icon64.png
// ==/UserScript==

(() => {
    'use strict';

    const MEDIA = 'video.player-media';
    const TIMER = '.controls-left > .time';

    let enabled = false;
    let video = null;
    let timer = null;
    let originalScale = null;
    let hostSelector = '';
    let lastUrl = location.href;
    let routeHref = lastUrl;
    let routeKey = getRouteKey();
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

    function routeIdentity(pathname, z, w, hash) {
        for (const part of [z, w, pathname, hash]) {
            const match = part?.match(/(?:^|[\/#?=&])video(-?\d+_\d+)(?!\d)/);
            if (match) return 'video:' + match[1];
        }
        return 'page:' + pathname;
    }

    function getRouteKey() {
        const url = new URL(location.href);
        return routeIdentity(
            url.pathname,
            url.searchParams.get('z'),
            url.searchParams.get('w'),
            url.hash
        );
    }

    function resetMirror() {
        if (!enabled) return;
        enabled = false;
        syncMirror();
        updateButton();
    }

    function checkRoute() {
        if (routeHref === location.href) return;
        routeHref = location.href;

        const next = getRouteKey();
        if (next === routeKey) return;

        routeKey = next;
        resetMirror();
    }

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

        checkRoute();
        enabled = !enabled;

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

    function bind(next, interactive = false) {
        if (next === video) return;

        if (video && ((!next && !routeKey.startsWith('video:')) ||
            (next && video.getRootNode() !== next.getRootNode() &&
             (!routeKey.startsWith('video:') || (interactive && video.isConnected))))) {
            resetMirror();
        }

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
        checkRoute();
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
        checkRoute();
        for (const node of event.composedPath()) {
            if (!(node instanceof ShadowRoot)) continue;

            const media = node.querySelector(MEDIA);

            if (media && area(media) > 0) {
                bind(media, true);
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

    window.navigation?.addEventListener('currententrychange', checkRoute);
    window.addEventListener('hashchange', checkRoute);

    updateButton();
    update(true);

    setInterval(update, 2000);
})();
