const items = [
  "/self-hosted-ai",
  "/guide",
  "/tools",
  "/plugins",
  "/skills",
  "/mcp",
  "/characters",
];
const OTHER_MARKETING_PATHS = [
  "/faqs",
  "/self-host-guide",
  "/apps",
  "/home",
  "/chatgptbot",
  "/contact",
];
const BUY_PATH = "/buy";
const getSaleBannerDismissedKey = (promotionId) =>
  `tm-sale-banner-dismissed:${promotionId}`;
const isMarketingRoute = (text) => {
  if (!text) return false;
  const isKnownPath = OTHER_MARKETING_PATHS.includes(text);
  const isInKnownSection = items.some(
    (item) => text === item || text.startsWith(`${item}/`),
  );
  return isKnownPath || isInKnownSection;
};
export { isMarketingRoute, getSaleBannerDismissedKey, BUY_PATH };
