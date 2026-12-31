/* Jazz July Studio: the shared header for every page.
   Change a menu link or the coffee link here and all pages follow.
   Main page:  <site-header id="top" home>   full logo and name, and the menu button.
   Sub page:   logo, the page's own title, and a menu button. The page sets the colors.
     <site-header size="page" on="Maps" style="--sh-bg:#152a20;--sh-ink:#f2ead4">
       <h1 slot="title">Title</h1><p slot="sub">Subtitle</p><div slot="extra">optional</div>
       <a href="../">Jazz July Studio</a>
     </site-header><script src="../site-header.js"></script>
   on: the menu item to underline (Maps, Apps or Docs). */
(function () {
  var COFFEE = 'https://ko-fi.com/jazzjuly';           // set to '' to hide the coffee button
  var LINKS = [['Maps', '#maps'], ['Apps', '#apps'], ['Docs', '#docs'], ['About', '#about']];
  var BASE = new URL('.', document.currentScript.src).href;

  var CSS = `
:host{display:block;position:relative;z-index:950;background:var(--sh-bg,#000);color:var(--sh-ink,#f3f7fa);font:600 18px/1.2 Overpass,"Segoe UI",system-ui,sans-serif}
*{box-sizing:border-box}
a{color:inherit;text-decoration:none}
:focus-visible{outline:3px solid currentColor;outline-offset:2px}
nav{position:relative;display:flex;align-items:center;justify-content:space-between;gap:0 14px;max-width:1240px;margin:0 auto;padding:8px 32px}
.logo{display:flex;align-items:center;gap:12px;padding:6px 6px 6px 0;white-space:nowrap}
.logo svg{width:96px;height:58px;flex:none}
.name{font-size:30px;font-weight:900;line-height:1;letter-spacing:-.03em}
.jz{color:#5aa7e0}.jl{color:#7db561}
.st{display:flex;justify-content:space-between;margin-top:6px;font-size:18px;font-weight:600;letter-spacing:0;color:#d09a6c}.st i{font-style:normal}
/* menu button and the panel it opens */
.more{display:grid;place-items:center;width:48px;height:48px;padding:0;border:0;border-radius:10px;background:none;color:inherit;cursor:pointer;flex:none}
.more svg{width:28px;height:28px}
.more:hover,.more[aria-expanded=true]{background:color-mix(in srgb,currentColor 14%,transparent)}
.panel{display:none;position:absolute;top:100%;right:0;width:min(270px,100%);padding:8px 16px 16px;background:var(--sh-bg,#000);box-shadow:0 10px 24px rgb(0 0 0/.28);border-radius:0 0 14px 14px}
.panel.open{display:block}
ul{margin:0;padding:0;list-style:none}
li a{display:flex;align-items:center;min-height:44px;padding:0 8px;text-decoration:underline;text-decoration-color:transparent;text-decoration-thickness:3px;text-underline-offset:6px}
li a:hover,li a:focus-visible,li a.on{text-decoration-color:currentColor}
li .cup{justify-content:center;gap:8px;margin-top:10px;padding:0 16px;border-radius:10px;background:#f2b01e;color:#231700;font-size:16px;white-space:nowrap;text-decoration:none}
.cup:hover{background:#ffc94a}
.cup svg{width:20px;height:20px;flex:none}
:host([home]) .panel{border:1px solid #2b353d;border-top:0}
@media(max-width:800px){nav{padding:6px 12px 6px 20px}:host([home]) .panel{border-right:0;border-radius:0 0 0 14px}}
@media(max-width:480px){.logo svg{width:72px;height:44px}.name{font-size:25px}.st{font-size:15px;margin-top:4px}}
/* sub pages: small logo, the page's title, menu button */
.mid{display:none}
:host([size=page]){border-bottom:var(--sh-line,0);padding-top:env(safe-area-inset-top,0px);flex:none}
:host([size=page]) nav{max-width:none;min-height:56px;padding:4px 10px 4px 16px;position:static}
:host([size=page]) .logo{padding:0;min-height:44px}
:host([size=page]) .logo svg{width:60px;height:36px}
:host([size=page]) .name{display:none}
:host([size=page]) .panel{border-radius:0 0 0 14px}
:host([size=page]) .mid{display:flex;flex:1;min-width:0;align-items:center;justify-content:space-between;gap:6px 24px}
.ttl{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 12px;min-width:0}
::slotted([slot=title]){margin:0!important;font-size:24px!important;font-weight:800!important;line-height:1.15!important;letter-spacing:-.01em!important;color:inherit!important}
::slotted([slot=sub]){margin:0!important;font-size:15px!important;font-weight:600!important;line-height:1.25!important;color:inherit!important}
::slotted([slot=extra]){flex:none!important;flex-wrap:nowrap!important}
@media(max-width:1000px){
 :host([size=page]) nav{flex-wrap:wrap}
 :host([size=page]) .mid{display:contents}
 .ttl{flex:1}
 ::slotted([slot=extra]){order:3;flex:1 0 100%!important;padding:0 8px 6px 0}
}
@media(max-width:700px){
 :host([size=page]) nav{padding:4px 4px 4px 12px;gap:0 10px}
 :host([size=page]) .logo svg{width:48px;height:29px}
 .ttl{flex-direction:column;flex-wrap:nowrap;gap:1px}
 ::slotted([slot=title]){font-size:clamp(14.5px,4.9vw,20px)!important}
 ::slotted([slot=sub]){font-size:13px!important}
}
@media print{:host{display:none!important}}`;

  var LOGO = '<svg viewBox="0 0 100 60" aria-hidden="true"><path fill="#9a5f38" d="M28 57 60 5 65 20 59 33 67 57z"/><path fill="#dd9a1f" d="M60 5 74 25 79 21 99 57H67L59 33 65 20z"/><path fill="#d3e0ea" d="M60 5 46.5 27 53 24.5 56 30 62.5 25.5 65 20z"/><path fill="#fff" d="M60 5 74 25 70.5 24.5 67.5 29.5 62.5 25.5 65 20z"/><path fill="#4d7a4a" d="M9 57 30 28 37 37 41 34 55 57z"/><path fill="#3f7fb5" d="M1 57V48L10 46.5 18 49 25 48 33 57z"/></svg>';
  var CUP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1.5a2.500 2.500 0 0 1 0 5H17M8 3v2.500M12.500 3v2.500"/></svg>';

  customElements.define('site-header', class extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      var home = this.hasAttribute('home'), on = this.getAttribute('on'), root = this.attachShadow({ mode: 'open' });
      var cup = COFFEE ? '<a class="cup" href="' + COFFEE + '" target="_blank" rel="noopener" aria-label="Buy me a coffee (opens Ko-fi in a new tab)">' + CUP + 'Buy me a coffee</a>' : '';
      root.innerHTML = '<style>' + CSS + '</style><nav aria-label="Main">' +
        '<a class="logo" href="' + (home ? '#top' : BASE) + '" aria-label="Jazz July Studio, ' + (home ? 'back to top' : 'main page') + '">' + LOGO +
        '<span class="name" aria-hidden="true"><span class="jz">Jazz</span> <span class="jl">July</span><span class="st"><i>S</i><i>T</i><i>U</i><i>D</i><i>I</i><i>O</i></span></span></a>' +
        '<div class="mid"><div class="ttl"><slot name="title"></slot><slot name="sub"></slot></div><slot name="extra"></slot></div>' +
        '<div class="panel" id="links"><ul>' + (home ? '' : '<li><a href="' + BASE + '">Home</a></li>') + LINKS.map(function (l) {
          return '<li><a href="' + (home ? '' : BASE) + l[1] + '"' + (l[0] === on ? ' class="on"' : '') + '>' + l[0] + '</a></li>';
        }).join('') + (COFFEE ? '<li>' + cup + '</li>' : '') + '</ul></div>' +
        '<button class="more" type="button" aria-label="Menu" aria-expanded="false" aria-controls="links"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></nav>';
      var ul = root.querySelector('.panel'), btn = root.querySelector('.more'), host = this;
      function set(open) { ul.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); }
      btn.addEventListener('click', function () { set(!ul.classList.contains('open')); });
      ul.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
      root.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ul.classList.contains('open')) { set(false); btn.focus(); } });
      document.addEventListener('pointerdown', function (e) { if (e.target !== host) set(false); }, true);
    }
  });
})();
