let t = ["/self-hosted-ai", "/guide", "/tools", "/plugins", "/skills", "/mcp", "/characters"],
  r = ["/faqs", "/self-host-guide", "/apps", "/home", "/chatgptbot", "/contact"];
const MarketingRouteCatalog_d = "/buy";
const MarketingRouteCatalog_A = e => `tm-sale-banner-dismissed:${e}`;
const MarketingRouteCatalog_Q = e => {
  if (!e) return false;
  let a = r.includes(e),
    s = t.some(t => e === t || e.startsWith(`${t}/`));
  return a || s;
};
export { MarketingRouteCatalog_Q, MarketingRouteCatalog_A, MarketingRouteCatalog_d };
