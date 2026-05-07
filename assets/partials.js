// Shared nav + footer renderer
(function () {
  const PAGES = [
    { href: 'index.html', label: 'HOME', key: 'home' },
    { href: 'services.html', label: 'SERVICES', key: 'services' },
    { href: 'work.html', label: 'WORK', key: 'work' },
    { href: 'process.html', label: 'PROCESS', key: 'process' },
    { href: 'pricing.html', label: 'PRICING', key: 'pricing' },
    { href: 'about.html', label: 'ABOUT', key: 'about' },
    { href: 'blog.html', label: 'INSIGHTS', key: 'blog' },
  ];

  function renderNav(active) {
    const links = PAGES.map(p =>
      `<a href="${p.href}" class="${p.key === active ? 'active' : ''}">${p.label}</a>`
    ).join('');
    return `
      <nav class="nav">
        <div class="nav-inner">
          <a href="index.html" class="brand">
            <span class="brand-mark">ab</span>
            <span>AGENTBUILDERS</span>
          </a>
          <div class="nav-links">${links}</div>
          <div class="nav-cta">
            <a class="btn" href="contact.html">BOOK CALL</a>
            <a class="btn btn-light" href="contact.html">START PROJECT →</a>
          </div>
        </div>
      </nav>
    `;
  }

  function renderFooter() {
    return `
      <section class="section-pad-sm" style="border-top:1px solid var(--border); background: var(--bg-2);">
        <div class="container" style="display:flex; justify-content:space-between; align-items:flex-end; gap:48px; flex-wrap:wrap;">
          <div>
            <span class="label">READY TO SHIP</span>
            <h2 class="h-1" style="margin-top:18px; max-width: 14ch;">Ready to build<br/>what's next?</h2>
            <p class="body-lg" style="margin-top:18px;">Free 30-minute scoping call. No decks, no fluff — we map your AI opportunity and give you a plan.</p>
            <div style="margin-top:28px; display:flex; gap:10px;">
              <a class="btn btn-accent" href="contact.html">START A PROJECT →</a>
              <a class="btn" href="pricing.html">SEE PRICING</a>
            </div>
          </div>
          <div class="foot-cta">
            <span class="label" style="color:var(--text-mute);">DIRECT LINE</span>
            <div class="serif" style="font-size:32px; line-height:1;">hello@<br/>agentbuilders.io</div>
            <div class="mono" style="font-size:11px; letter-spacing:0.1em; color:var(--text-mute);">RESPONSE WITHIN 24H · MON–FRI</div>
          </div>
        </div>
      </section>

      <footer class="site-foot">
        <div class="container">
          <div class="foot-grid">
            <div>
              <div class="brand" style="margin-bottom:18px;">
                <span class="brand-mark">ab</span>
                <span>AGENTBUILDERS</span>
              </div>
              <p class="body-sm" style="max-width:36ch;">An AI engineering studio. We design, build & deploy production agents and AI products for ambitious teams.</p>
              <p class="mono" style="font-size:11px; color:var(--text-mute); margin-top:24px; letter-spacing:0.1em;">EST. 2024 · REMOTE-FIRST · GLOBAL</p>
            </div>
            <div>
              <div class="foot-h">SERVICES</div>
              <ul class="foot-list">
                <li><a href="services.html#agents">Agent development</a></li>
                <li><a href="services.html#automation">AI automation</a></li>
                <li><a href="services.html#mvp">MVP product dev</a></li>
                <li><a href="services.html#apps">AI web & app dev</a></li>
                <li><a href="services.html#aeo">AEO / GEO</a></li>
              </ul>
            </div>
            <div>
              <div class="foot-h">COMPANY</div>
              <ul class="foot-list">
                <li><a href="about.html">About</a></li>
                <li><a href="work.html">Case studies</a></li>
                <li><a href="process.html">Process</a></li>
                <li><a href="blog.html">Insights</a></li>
                <li><a href="contact.html">Contact</a></li>
              </ul>
            </div>
            <div>
              <div class="foot-h">CONNECT</div>
              <ul class="foot-list">
                <li><a href="#">LinkedIn ↗</a></li>
                <li><a href="#">X / Twitter ↗</a></li>
                <li><a href="#">GitHub ↗</a></li>
                <li><a href="#">YouTube ↗</a></li>
              </ul>
            </div>
          </div>
          <div class="foot-bottom">
            <div>© 2026 AGENTBUILDERS · ALL RIGHTS RESERVED</div>
            <div style="display:flex; gap:24px;">
              <a href="#">PRIVACY</a>
              <a href="#">TERMS</a>
              <a href="#">SECURITY</a>
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  window.AB = { renderNav, renderFooter };

  // Auto-mount if data-ab-page is set on <body>
  document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.getAttribute('data-ab-page');
    if (page === null) return;
    const navHost = document.getElementById('ab-nav');
    const footHost = document.getElementById('ab-foot');
    if (navHost) navHost.innerHTML = renderNav(page);
    if (footHost) footHost.innerHTML = renderFooter();
  });
})();
