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
