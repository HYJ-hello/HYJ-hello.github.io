/*!
 * "轻问 AI" project entrance for HYJ Space (hyj-hello.github.io).
 *
 * Loaded on every Gmeek-generated page through config.json -> allHead.
 * It reuses Gmeek's own Primer classes (.btn .btn-invisible .circle) and a
 * 16px GitHub Octicon (comment-16) so the new button matches the existing
 * "关于我" and "切换主题" icons in the same .title-right group.
 *
 * Project: https://hyj-hello.github.io/qingwen-ai/
 */
(function () {
  'use strict';

  var PROJECT_URL = 'https://hyj-hello.github.io/qingwen-ai/';
  var ENTRY_ID = 'qingwenEntry';
  // GitHub Octicon "comment-16" (MIT), same family as the other header icons.
  var ICON_PATH = 'M1 2.75C1 1.784 1.784 1 2.75 1h10.5c.966 0 1.75.784 1.75 1.75v7.5A1.75 1.75 0 0 1 13.25 12H9.06l-2.573 2.573A1.458 1.458 0 0 1 4 13.543V12H2.75A1.75 1.75 0 0 1 1 10.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h2a.75.75 0 0 1 .75.75v2.19l2.72-2.72a.749.749 0 0 1 .53-.22h4.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z';

  function addEntry() {
    if (document.getElementById(ENTRY_ID)) return;
    var group = document.querySelector('.title-right');
    if (!group) return;

    var link = document.createElement('a');
    link.id = ENTRY_ID;
    link.className = 'btn btn-invisible circle';
    link.href = PROJECT_URL;
    link.title = '轻问 AI · 把问题，交给思考。';
    link.setAttribute('aria-label', '轻问 AI 项目网站');
    link.setAttribute('data-project', 'qingwen-ai');
    link.target = '_blank';
    link.rel = 'noopener noreferrer';

    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'octicon');
    svg.setAttribute('width', '16');
    svg.setAttribute('height', '16');
    svg.setAttribute('viewBox', '0 0 16 16');
    svg.setAttribute('aria-hidden', 'true');

    var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('fill-rule', 'evenodd');
    path.setAttribute('d', ICON_PATH);
    svg.appendChild(path);
    link.appendChild(svg);

    // Place the new entry immediately before the theme switch, so it sits
    // with the other 16px header icons on list, post, tag and about pages.
    var themePath = document.getElementById('themeSwitch');
    var themeLink = themePath && themePath.closest ? themePath.closest('a') : null;
    if (themeLink && themeLink.parentNode === group) {
      group.insertBefore(link, themeLink);
    } else {
      group.appendChild(link);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addEntry, { once: true });
  } else {
    addEntry();
  }
})();
