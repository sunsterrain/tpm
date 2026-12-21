let items = [
    "/self-hosted-ai",
    "/guide",
    "/tools",
    "/plugins",
    "/skills",
    "/mcp",
    "/characters",
  ],
  items2 = [
    "/faqs",
    "/self-host-guide",
    "/apps",
    "/home",
    "/chatgptbot",
    "/contact",
  ];
const BUY_PATH = "/buy";
const getSaleBannerDismissedKey = (value) =>
  `tm-sale-banner-dismissed:${value}`;
const isMarketingRoute = (text) => {
  if (!text) return false;
  let value = items2.includes(text),
    value2 = items.some((item) => text === item || text.startsWith(`${item}/`));
  return value || value2;
};
export { isMarketingRoute, getSaleBannerDismissedKey, BUY_PATH };
