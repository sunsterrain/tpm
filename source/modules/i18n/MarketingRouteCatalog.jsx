let t = [
    "/self-hosted-ai",
    "/guide",
    "/tools",
    "/plugins",
    "/skills",
    "/mcp",
    "/characters",
  ],
  r = [
    "/faqs",
    "/self-host-guide",
    "/apps",
    "/home",
    "/chatgptbot",
    "/contact",
  ];
const BUY_PATH = "/buy";
const getSaleBannerDismissedKey = (e) => `tm-sale-banner-dismissed:${e}`;
const isMarketingRoute = (e) => {
  if (!e) return false;
  let a = r.includes(e),
    s = t.some((t) => e === t || e.startsWith(`${t}/`));
  return a || s;
};
export { isMarketingRoute, getSaleBannerDismissedKey, BUY_PATH };
