import { SharedEnvironmentApi as SharedEnvironmentApiImport } from "../state/SharedEnvironment.jsx";
import SharedEnvironment from "../state/SharedEnvironment.jsx";
const { sharedEnv } = SharedEnvironment ?? SharedEnvironmentApiImport;
const firstBaseUrl = (...args) =>
  String(args.find(Boolean) || "").replace(/\/+$/, "");
const firstBaseUrlResult = firstBaseUrl(
  sharedEnv.INDIVIDUAL_APP_URL,
  sharedEnv.NEXT_PUBLIC_INDIVIDUAL_APP_URL,
);
const callbackResult2 = firstBaseUrlResult || "https://www.typingmind.com";
const getHostname = (url) => {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return "";
  }
};
const filtered = [
  getHostname(firstBaseUrlResult),
  getHostname(firstBaseUrl(sharedEnv.CHECKOUT_URL)),
].filter(Boolean);
const text = `(?:${[...filtered.map((item) => item.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), "(?:[a-z0-9-]+\\.)*typingmind\\.com", "(?:[a-z0-9-]+\\.)+vercel\\.app", "localhost", "\\d{1,3}(?:\\.\\d{1,3}){3}"].join("|")})`;
const items = [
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
];
const mapped = items.map((item) => ({
  source: item,
  missing: [
    {
      type: "host",
      value: text,
    },
  ],
  destination: callbackResult2 + item,
  permanent: false,
}));
const LICENSE_PATHS = [
  "/change-license-email",
  "/claim-referral-bonus",
  "/invoice",
  "/license",
];
const licenseRedirects = LICENSE_PATHS.flatMap((item) => [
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
    destination: callbackResult2 + "/license-manager",
    permanent: false,
  },
]);
const PublicSiteRouting = {
  FIRST_PARTY_HOSTNAME_PATTERN: text,
  FIRST_PARTY_URL: callbackResult2,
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
      destination: callbackResult2 + "/:path",
      permanent: false,
    },
  ],
  firstPartyOnlyPageRedirects: mapped,
  LICENSE_MANAGER_LEGACY_PAGES: LICENSE_PATHS,
  licenseManagerLegacyPageRedirects: licenseRedirects,
};
export { PublicSiteRouting as default };
