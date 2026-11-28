// Presentation only: this stylesheet contains no URL records. It renders the
// entries supplied by /sitemap.xml for browsers; crawlers receive the XML data.
const xsl = `<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:s="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <xsl:output method="html" encoding="UTF-8" indent="yes" doctype-system="about:legacy-compat"/>
  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <meta name="robots" content="noindex"/>
        <title>Site index | TechParadice</title>
        <style>
          :root { color-scheme: dark; font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; background: #091313; color: #effafa; }
          * { box-sizing: border-box; }
          body { margin: 0; min-height: 100vh; background: radial-gradient(ellipse at 78% -12%, rgba(45, 212, 191, .18), transparent 34%), #091313; line-height: 1.55; }
          a { color: inherit; }
          .shell { width: min(1180px, calc(100% - 40px)); margin: 0 auto; padding: 28px 0 56px; }
          .topbar { display: flex; justify-content: space-between; align-items: center; gap: 20px; margin-bottom: 52px; }
          .brand { text-decoration: none; font-size: 20px; font-weight: 800; letter-spacing: -.6px; }
          .brand-mark { color: #5eead4; }
          .top-link { color: #9db3b1; font-size: 13px; text-decoration: none; }
          .top-link:hover { color: #5eead4; }
          .eyebrow { display: inline-flex; align-items: center; gap: 8px; color: #5eead4; font-size: 11px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; }
          .eyebrow:before { content: ""; width: 18px; height: 1px; background: #5eead4; }
          h1 { margin: 14px 0 10px; font-size: clamp(34px, 6vw, 58px); line-height: 1.03; letter-spacing: -.045em; }
          .intro { max-width: 670px; margin: 0; color: #a8bcba; font-size: 16px; }
          .stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; margin: 30px 0 34px; }
          .stat { min-height: 98px; padding: 19px 20px; border: 1px solid rgba(180, 220, 216, .12); border-radius: 14px; background: rgba(18, 33, 33, .82); }
          .stat-number { display: block; color: #effafa; font-size: 27px; font-weight: 750; letter-spacing: -.04em; }
          .stat-label { color: #92aaa7; font-size: 12px; }
          .directory { overflow: hidden; border: 1px solid rgba(180, 220, 216, .14); border-radius: 17px; background: #101c1c; box-shadow: 0 24px 80px rgba(0, 0, 0, .2); }
          .tools { display: grid; grid-template-columns: minmax(220px, 1fr) 190px 150px; gap: 10px; padding: 17px; border-bottom: 1px solid rgba(180, 220, 216, .12); }
          .tools input, .tools select { width: 100%; min-height: 42px; padding: 0 13px; border: 1px solid #2b4140; border-radius: 9px; outline: none; background: #0a1515; color: #e7f4f2; font: inherit; font-size: 13px; }
          .tools input:focus, .tools select:focus { border-color: #5eead4; box-shadow: 0 0 0 3px rgba(94, 234, 212, .12); }
          .tools input::placeholder { color: #77918e; }
          .results { padding: 0 18px 10px; color: #7f9996; font-size: 11px; }
          .table-scroll { overflow-x: auto; }
          table { width: 100%; border-collapse: collapse; text-align: left; }
          th { padding: 12px 18px; color: #78928f; background: #0d1818; font-size: 10px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; white-space: nowrap; }
          td { padding: 14px 18px; border-top: 1px solid rgba(180, 220, 216, .08); color: #b4c6c4; font-size: 12px; vertical-align: middle; }
          tbody tr:hover td { background: rgba(94, 234, 212, .035); }
          a.url { display: inline-block; max-width: 620px; color: #e7f4f2; font-size: 13px; font-weight: 600; text-decoration: none; overflow-wrap: anywhere; }
          a.url:hover { color: #5eead4; text-decoration: underline; text-underline-offset: 3px; }
          .kind { display: inline-flex; padding: 4px 8px; border: 1px solid rgba(94, 234, 212, .19); border-radius: 999px; background: rgba(94, 234, 212, .07); color: #8feadd; font-size: 10px; font-weight: 700; white-space: nowrap; }
          .locale { color: #c0d0ce; font-size: 11px; font-weight: 700; }
          .date, .priority { color: #819895; white-space: nowrap; }
          .priority { text-align: right; font-variant-numeric: tabular-nums; }
          .empty { display: none; padding: 30px 18px; color: #9bb0ae; text-align: center; }
          footer { display: flex; justify-content: space-between; gap: 16px; margin-top: 18px; color: #718a87; font-size: 11px; }
          footer a { color: #94cfc7; text-decoration: none; }
          @media (max-width: 720px) {
            .shell { width: min(100% - 26px, 1180px); padding-top: 18px; }
            .topbar { margin-bottom: 38px; }
            .stats { gap: 8px; margin: 24px 0; }
            .stat { min-height: 80px; padding: 13px 12px; }
            .stat-number { font-size: 22px; }
            .stat-label { font-size: 10px; }
            .tools { grid-template-columns: 1fr 1fr; padding: 12px; }
            .tools input { grid-column: 1 / -1; }
            th, td { padding: 12px; }
            table { min-width: 690px; }
            footer { flex-direction: column; }
          }
          @media (max-width: 390px) {
            .stats { grid-template-columns: 1fr; }
            .stat { min-height: 0; }
          }
        </style>
      </head>
      <body>
        <main class="shell">
          <nav class="topbar" aria-label="Site navigation">
            <a class="brand" href="/">Tech<span class="brand-mark">/</span>Paradice</a>
            <a class="top-link" href="/">Visit website <span aria-hidden="true">↗</span></a>
          </nav>
          <section aria-labelledby="page-title">
            <span class="eyebrow">Search index</span>
            <h1 id="page-title">Explore the site.</h1>
            <p class="intro">Browse the published pages available to search engines. Filter by page type or language, or search for a URL directly.</p>
          </section>
          <section class="stats" aria-label="Sitemap summary">
            <div class="stat"><span class="stat-number"><xsl:value-of select="count(s:urlset/s:url)"/></span><span class="stat-label">Published URLs</span></div>
            <div class="stat"><span class="stat-number"><xsl:value-of select="count(s:urlset/s:url[contains(s:loc, '/blog/')])"/></span><span class="stat-label">Blog article URLs</span></div>
            <div class="stat"><span class="stat-number"><xsl:value-of select="count(s:urlset/s:url[xhtml:link[@hreflang='ar']]) div 2"/></span><span class="stat-label">Bilingual page pairs</span></div>
          </section>
          <section class="directory" aria-label="Published sitemap URLs">
            <div class="tools">
              <input id="url-search" type="search" placeholder="Search URLs..." aria-label="Search sitemap URLs"/>
              <select id="type-filter" aria-label="Filter by page type">
                <option value="all">All page types</option><option value="blog">Blog articles</option><option value="service">Services</option><option value="work">Case studies</option><option value="other">Other pages</option>
              </select>
              <select id="locale-filter" aria-label="Filter by language">
                <option value="all">All languages</option><option value="en">English</option><option value="ar">Arabic</option>
              </select>
            </div>
            <p class="results" id="result-count" aria-live="polite"><xsl:value-of select="count(s:urlset/s:url)"/> URLs</p>
            <div class="table-scroll">
              <table>
                <thead><tr><th scope="col">Page URL</th><th scope="col">Type</th><th scope="col">Language</th><th scope="col">Last modified</th><th class="priority" scope="col">Priority</th></tr></thead>
                <tbody id="url-list">
                  <xsl:for-each select="s:urlset/s:url">
                    <tr>
                      <xsl:attribute name="data-type"><xsl:choose><xsl:when test="contains(s:loc, '/blog/')">blog</xsl:when><xsl:when test="contains(s:loc, '/services')">service</xsl:when><xsl:when test="contains(s:loc, '/work/') or contains(s:loc, '/portfolio/')">work</xsl:when><xsl:otherwise>other</xsl:otherwise></xsl:choose></xsl:attribute>
                      <xsl:attribute name="data-locale"><xsl:choose><xsl:when test="contains(s:loc, 'techparadice.com/ar')">ar</xsl:when><xsl:otherwise>en</xsl:otherwise></xsl:choose></xsl:attribute>
                      <td><a class="url" href="{s:loc}"><xsl:value-of select="s:loc"/></a></td>
                      <td><span class="kind"><xsl:choose><xsl:when test="contains(s:loc, '/blog/')">Blog</xsl:when><xsl:when test="contains(s:loc, '/services')">Service</xsl:when><xsl:when test="contains(s:loc, '/work/') or contains(s:loc, '/portfolio/')">Case study</xsl:when><xsl:otherwise>Page</xsl:otherwise></xsl:choose></span></td>
                      <td><span class="locale"><xsl:choose><xsl:when test="contains(s:loc, 'techparadice.com/ar')">AR</xsl:when><xsl:otherwise>EN</xsl:otherwise></xsl:choose></span></td>
                      <td class="date"><xsl:value-of select="substring(s:lastmod, 1, 10)"/></td>
                      <td class="priority"><xsl:value-of select="s:priority"/></td>
                    </tr>
                  </xsl:for-each>
                </tbody>
              </table>
            </div>
            <p class="empty" id="empty-state">No URLs match those filters.</p>
          </section>
          <footer><span>Automatically generated from the published sitemap.</span><span><a href="/robots.txt">Robots.txt</a> · Updated every five minutes</span></footer>
        </main>
        <script><![CDATA[
          (function () {
            var search = document.getElementById('url-search');
            var type = document.getElementById('type-filter');
            var locale = document.getElementById('locale-filter');
            var rows = Array.prototype.slice.call(document.querySelectorAll('#url-list tr'));
            var count = document.getElementById('result-count');
            var empty = document.getElementById('empty-state');
            function filterRows() {
              var query = search.value.toLowerCase().trim();
              var visible = 0;
              rows.forEach(function (row) {
                var matches = row.textContent.toLowerCase().indexOf(query) !== -1 &&
                  (type.value === 'all' || row.getAttribute('data-type') === type.value) &&
                  (locale.value === 'all' || row.getAttribute('data-locale') === locale.value);
                row.hidden = !matches;
                if (matches) visible += 1;
              });
              count.textContent = visible + (visible === 1 ? ' URL' : ' URLs');
              empty.style.display = visible ? 'none' : 'block';
            }
            search.addEventListener('input', filterRows);
            type.addEventListener('change', filterRows);
            locale.addEventListener('change', filterRows);
          }());
        ]]></script>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
`

export async function GET() {
  return new Response(xsl, {
    headers: {
      'Content-Type': 'text/xsl; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
