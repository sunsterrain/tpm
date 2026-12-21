import { SharedEnvironmentApi as SharedEnvironmentApiImport } from "../state/SharedEnvironment.jsx";
import SharedEnvironment from "../state/SharedEnvironment.jsx";
const options = {
    exports: {},
  },
  exports = options.exports;
let { sharedEnv } = SharedEnvironment ?? SharedEnvironmentApiImport,
  callback = (...args) => String(args.find(Boolean) || "").replace(/\/+$/, ""),
  callbackResult = callback(
    sharedEnv.INDIVIDUAL_APP_URL,
    sharedEnv.NEXT_PUBLIC_INDIVIDUAL_APP_URL,
  ),
  value = callbackResult || "https://www.typingmind.com",
  callback2 = (url) => {
    try {
      return new URL(url).hostname.toLowerCase();
    } catch {
      return "";
    }
  },
  filtered = [
    callback2(callbackResult),
    callback2(callback(sharedEnv.CHECKOUT_URL)),
  ].filter(Boolean),
  text = `(?:${[...filtered.map((item) => item.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), "(?:[a-z0-9-]+\\.)*typingmind\\.com", "(?:[a-z0-9-]+\\.)+vercel\\.app", "localhost", "\\d{1,3}(?:\\.\\d{1,3}){3}"].join("|")})`,
  items = [
    "/apikey",
    "/apps",
    "/blog/:path*",
    "/bug-report",
    "/buy",
    "/chatgptbot",
    "/contact",
    "/docs",
    "/faqs",
    "/feature-request-form",
    "/guide/:path*",
    "/home",
    "/internal/:path*",
    "/license-manager",
    "/license-manager/:path*",
    "/manage-checkout",
    "/mcp/:path*",
    "/mobile",
    "/r/:code",
    "/refund",
    "/self-host-billing",
    "/self-host-guide",
    "/self-hosted-ai/:path*",
    "/skills/:path*",
    "/static",
    "/subscribe_newsletter",
    "/thankyou",
    "/tools/:path*",
  ],
  mapped = items.map((item) => ({
    source: item,
    missing: [
      {
        type: "host",
        value: text,
      },
    ],
    destination: value + item,
    permanent: false,
  })),
  items2 = [
    "/change-license-email",
    "/claim-referral-bonus",
    "/invoice",
    "/license",
  ],
  value2 = items2.flatMap((item) => [
    {
      source: item,
      has: [
        {
          type: "host",
          value: text,
        },
      ],
      destination: "/license-manager",
      permanent: false,
    },
    {
      source: item,
      missing: [
        {
          type: "host",
          value: text,
        },
      ],
      destination: value + "/license-manager",
      permanent: false,
    },
  ]);
options.exports = {
  FIRST_PARTY_HOSTNAME_PATTERN: text,
  FIRST_PARTY_URL: value,
  FIRST_PARTY_ONLY_PAGES: items,
  artifactSandboxDomainRedirects: [
    {
      source: "/:path((?!sandbox$).*)",
      has: [
        {
          type: "host",
          value: "(?:[a-z0-9-]+\\.)*typing\\.link",
        },
      ],
      destination: value + "/:path",
      permanent: false,
    },
  ],
  firstPartyOnlyPageRedirects: mapped,
  LICENSE_MANAGER_LEGACY_PAGES: items2,
  licenseManagerLegacyPageRedirects: value2,
};
const PublicSiteRouting = options.exports;
export { PublicSiteRouting as default };
