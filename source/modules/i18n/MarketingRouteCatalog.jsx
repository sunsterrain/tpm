let MarketingRouteCatalogApi;
let t = ["/self-hosted-ai", "/guide", "/tools", "/plugins", "/skills", "/mcp", "/characters"],
  r = ["/faqs", "/self-host-guide", "/apps", "/home", "/chatgptbot", "/contact"];
MarketingRouteCatalogApi = {
  d: "/buy",
  A: e => `tm-sale-banner-dismissed:${e}`,
  Q: e => {
    if (!e) return false;
    let a = r.includes(e),
      s = t.some(t => e === t || e.startsWith(`${t}/`));
    return a || s;
  }
};
export { MarketingRouteCatalogApi };
