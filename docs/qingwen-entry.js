/*!
 * HYJ Space project entries (hyj-hello.github.io).
 *
 * Loaded on every Gmeek-generated page through config.json -> allHead.
 * 1. "轻问 AI" header icon: reuses Gmeek's Primer classes and a 16px Octicon,
 *    matching the existing title-right icons.
 * 2. "2027 元旦 · 你说我猜" homepage entry: a primary button styled after the
 *    qingwen-ai official site's .btn.btn-primary (green, rounded, 600 weight,
 *    trailing arrow, same hover / active feedback), plus a small project card.
 *
 * Projects:
 *   https://hyj.dpdns.org/qingwen-ai/
 *   https://hyj.dpdns.org/you-say-i-guess-2027/
 *
 * Project URLs are root-relative so the entries keep working on both the
 * custom domain (hyj.dpdns.org) and the github.io address, with no redirect
 * or mixed-content blocking.
 */
(function () {
  'use strict';

  var QINGWEN_URL = '/qingwen-ai/';
  var NEWYEAR_URL = '/you-say-i-guess-2027/';
  var ENTRY_ID = 'qingwenEntry';
  var NEWYEAR_ID = 'newyearEntry';
  var NEWYEAR_STYLE_ID = 'newyearEntryStyle';
  // GitHub Octicon "comment-16" (MIT), same family as the other header icons.
  var ICON_PATH = 'M1 2.75C1 1.784 1.784 1 2.75 1h10.5c.966 0 1.75.784 1.75 1.75v7.5A1.75 1.75 0 0 1 13.25 12H9.06l-2.573 2.573A1.458 1.458 0 0 1 4 13.543V12H2.75A1.75 1.75 0 0 1 1 10.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h2a.75.75 0 0 1 .75.75v2.19l2.72-2.72a.749.749 0 0 1 .53-.22h4.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z';

  function addQingwenEntry() {
    if (document.getElementById(ENTRY_ID)) return;
    var group = document.querySelector('.title-right');
    if (!group) return;

    var link = document.createElement('a');
    link.id = ENTRY_ID;
    link.className = 'btn btn-invisible circle';
    link.href = QINGWEN_URL;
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

    // Place the entry immediately before the theme switch, so it sits
    // with the other 16px header icons on list, post, tag and about pages.
    var themePath = document.getElementById('themeSwitch');
    var themeLink = themePath && themePath.closest ? themePath.closest('a') : null;
    if (themeLink && themeLink.parentNode === group) {
      group.insertBefore(link, themeLink);
    } else {
      group.appendChild(link);
    }
  }

  function isHomePage() {
    var pathname = window.location.pathname || '/';
    return pathname === '/' || pathname === '' || /\/index\.html?$/i.test(pathname);
  }

  var NEWYEAR_CSS = [
    '.ny-entry{box-sizing:border-box;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px 22px;margin:0 0 18px;padding:16px 18px 16px 20px;border:1px solid #d1d9e0;border-radius:12px;background:#fff;color:#1f2328;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","Noto Sans SC","PingFang SC","Microsoft YaHei",Helvetica,Arial,sans-serif;line-height:1.5;box-shadow:0 1px 0 rgba(31,35,40,.04);}',
    '.ny-entry *{box-sizing:border-box;}',
    '.ny-entry::before{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:linear-gradient(180deg,#cf222e 0%,#f4bd42 100%);}',
    '.ny-entry__copy{min-width:0;flex:1 1 380px;}',
    '.ny-entry__kicker{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin:0 0 4px;font-size:11px;font-weight:700;line-height:1.5;letter-spacing:.08em;color:#57606a;}',
    '.ny-entry__spark{color:#cf222e;font-size:12px;line-height:1;}',
    '.ny-entry__sep{opacity:.45;margin:0 1px;}',
    '.ny-entry__title{margin:0 0 4px;font-size:17px;font-weight:700;line-height:1.4;letter-spacing:.01em;color:#1f2328;}',
    '.ny-entry__desc{margin:0;max-width:620px;font-size:12.5px;line-height:1.65;color:#59636e;}',
    '.ny-entry__side{display:flex;align-items:center;flex-wrap:wrap;gap:8px;flex:0 0 auto;}',
    '.ny-entry__meta{display:inline-flex;align-items:center;padding:4px 8px;border:1px solid #d4a72c;border-radius:999px;background:#fff8c5;color:#7d4e00;font-size:11px;font-weight:600;line-height:1.25;white-space:nowrap;}',
    '.ny-entry__btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:10px 16px;border:1px solid #1f883d;border-radius:10px;background:#1f883d;color:#fff;font-family:inherit;font-size:14px;font-weight:600;line-height:1.2;text-decoration:none;white-space:nowrap;cursor:pointer;transition:background .15s,border-color .15s,transform .15s;-webkit-tap-highlight-color:transparent;}',
    '.ny-entry__btn:hover{background:#1a7f37;border-color:#1a7f37;color:#fff;text-decoration:none;}',
    '.ny-entry__btn:active{transform:translateY(1px);}',
    '.ny-entry__btn:focus-visible{outline:2px solid #0969da;outline-offset:2px;}',
    '.ny-entry__arrow{font-size:13px;line-height:1;transform:translateY(-1px);}',
    '@media (max-width:640px){.ny-entry{align-items:flex-start;gap:10px;padding:14px 14px 14px 16px;}.ny-entry__title{font-size:16px;}.ny-entry__side{width:100%;justify-content:flex-start;}.ny-entry__btn{flex:1 1 auto;min-height:44px;}}',
    'html[data-color-mode="dark"] .ny-entry{background:#161b22;border-color:#30363d;color:#e6edf3;box-shadow:none;}',
    'html[data-color-mode="dark"] .ny-entry__kicker{color:#8b949e;}',
    'html[data-color-mode="dark"] .ny-entry__title{color:#e6edf3;}',
    'html[data-color-mode="dark"] .ny-entry__desc{color:#8b949e;}',
    'html[data-color-mode="dark"] .ny-entry__meta{background:#3b2a00;border-color:#9e6a03;color:#ffd580;}',
    'html[data-color-mode="dark"] .ny-entry__btn{background:#238636;border-color:#2ea043;color:#fff;}',
    'html[data-color-mode="dark"] .ny-entry__btn:hover{background:#2ea043;border-color:#2ea043;}'
  ].join('\n');

  function injectNewyearStyle() {
    if (document.getElementById(NEWYEAR_STYLE_ID)) return;
    var style = document.createElement('style');
    style.id = NEWYEAR_STYLE_ID;
    style.appendChild(document.createTextNode(NEWYEAR_CSS));
    (document.head || document.documentElement).appendChild(style);
  }

  function addNewyearEntry() {
    if (document.getElementById(NEWYEAR_ID)) return;
    var content = document.getElementById('content');
    if (!content) return;
    injectNewyearStyle();

    var section = document.createElement('section');
    section.id = NEWYEAR_ID;
    section.className = 'ny-entry';
    section.setAttribute('aria-labelledby', 'ny-entry-title');
    section.setAttribute('data-project', 'you-say-i-guess-2027');

    var copy = document.createElement('div');
    copy.className = 'ny-entry__copy';

    var kicker = document.createElement('div');
    kicker.className = 'ny-entry__kicker';
    kicker.innerHTML = '<span class="ny-entry__spark" aria-hidden="true">✦</span><span>NEW YEAR PROJECT</span><span class="ny-entry__sep" aria-hidden="true">/</span><span>2027 元旦特别企划</span>';

    var title = document.createElement('h2');
    title.id = 'ny-entry-title';
    title.className = 'ny-entry__title';
    title.textContent = '新岁有「化」说，快乐猜出来。';

    var desc = document.createElement('p');
    desc.className = 'ny-entry__desc';
    desc.textContent = '「你说我猜」双模式互动小游戏：常规看图猜词，特别篇只给化合物名称。红黄白喜庆视觉，支持希沃触控与大屏。';

    copy.appendChild(kicker);
    copy.appendChild(title);
    copy.appendChild(desc);

    var side = document.createElement('div');
    side.className = 'ny-entry__side';

    var meta = document.createElement('span');
    meta.className = 'ny-entry__meta';
    meta.textContent = '高一 · 元旦联欢';

    var link = document.createElement('a');
    link.className = 'ny-entry__btn';
    link.href = NEWYEAR_URL;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.title = '打开 2027 元旦「你说我猜」互动小游戏';
    link.setAttribute('aria-label', '打开 2027 元旦「你说我猜」互动小游戏（新窗口）');
    link.setAttribute('data-project', 'you-say-i-guess-2027');
    link.innerHTML = '<span>打开「你说我猜」</span><span class="ny-entry__arrow" aria-hidden="true">↗</span>';

    side.appendChild(meta);
    side.appendChild(link);
    section.appendChild(copy);
    section.appendChild(side);

    // On Gmeek's homepage, #content holds the tagline, the post list (.SideNav)
    // and the footer. Put the project card between the tagline and the list.
    var nav = content.querySelector('.SideNav');
    if (nav && nav.parentNode) {
      nav.parentNode.insertBefore(section, nav);
    } else {
      content.insertBefore(section, content.firstChild);
    }
  }

  function initProjectEntries() {
    addQingwenEntry();
    if (isHomePage()) addNewyearEntry();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProjectEntries, { once: true });
  } else {
    initProjectEntries();
  }
})();
