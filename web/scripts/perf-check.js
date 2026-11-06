// Throttled first-visit vs repeat-visit check (slow 4G + 4x CPU, Lighthouse-like).
// Run with the Playwright MCP `browser_run_code_unsafe` tool (filename: web/scripts/perf-check.js),
// after setting BASE below. Reports LCP, load time, bytes over the wire and request counts.
async (page) => {
  const BASE = "https://dr-khalidalattar.com";
  const paths = ["/", "/cases", "/certificates", "/reviews"];
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Network.enable");
  await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 });
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await page.setViewportSize({ width: 390, height: 844 });

  let bytes = 0, reqs = 0, revalidated = 0;
  cdp.on("Network.loadingFinished", (e) => { bytes += e.encodedDataLength; });
  cdp.on("Network.responseReceived", (e) => { reqs++; if (e.response.status === 304) revalidated++; });

  const visit = async (url) => {
    bytes = 0; reqs = 0; revalidated = 0;
    await page.goto(url, { waitUntil: "load" });
    await page.waitForTimeout(1500);
    const m = await page.evaluate(() => {
      const nav = performance.getEntriesByType("navigation")[0];
      const lcp = window.__lcp;
      const fcp = performance.getEntriesByName("first-contentful-paint")[0];
      return { ttfb: Math.round(nav.responseStart), fcp: Math.round(fcp?.startTime ?? 0), lcp: Math.round(lcp?.startTime ?? 0), load: Math.round(nav.loadEventEnd) };
    });
    return { ...m, kb: Math.round(bytes / 1024), reqs, revalidated };
  };

  // LCP entries need a buffered observer on each page.
  await page.addInitScript(() => new PerformanceObserver((l) => { window.__lcp = l.getEntries().at(-1); }).observe({ type: "largest-contentful-paint", buffered: true }));
  const out = {};
  for (const p of paths) {
    await cdp.send("Network.clearBrowserCache");
    const first = await visit(BASE + p);
    const repeat = await visit(BASE + p);
    out[p] = { first, repeat };
  }
  return out;
}
