import { SharedEnvironmentApi as SharedEnvironmentApiImport } from "../state/SharedEnvironment.jsx";
import SharedEnvironment from "../state/SharedEnvironment.jsx";
const t = {
    exports: {},
  },
  exports = t.exports;
let { sharedEnv } = SharedEnvironment ?? SharedEnvironmentApiImport,
  s = (...e) => String(e.find(Boolean) || "").replace(/\/+$/, ""),
  i = s(sharedEnv.INDIVIDUAL_APP_URL, sharedEnv.NEXT_PUBLIC_INDIVIDUAL_APP_URL),
  n = i || "https://www.typingmind.com",
  o = (e) => {
    try {
      return new URL(e).hostname.toLowerCase();
    } catch {
      return "";
    }
  },
  l = [o(i), o(s(sharedEnv.CHECKOUT_URL))].filter(Boolean),
  d = `(?:${[...l.map((e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), "(?:[a-z0-9-]+\\.)*typingmind\\.com", "(?:[a-z0-9-]+\\.)+vercel\\.app", "localhost", "\\d{1,3}(?:\\.\\d{1,3}){3}"].join("|")})`,
  c = [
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
  u = c.map((e) => ({
    source: e,
    missing: [
      {
        type: "host",
        value: d,
      },
    ],
    destination: n + e,
    permanent: false,
  })),
  m = [
    "/change-license-email",
    "/claim-referral-bonus",
    "/invoice",
    "/license",
  ],
  f = m.flatMap((e) => [
    {
      source: e,
      has: [
        {
          type: "host",
          value: d,
        },
      ],
      destination: "/license-manager",
      permanent: false,
    },
    {
      source: e,
      missing: [
        {
          type: "host",
          value: d,
        },
      ],
      destination: n + "/license-manager",
      permanent: false,
    },
  ]);
t.exports = {
  FIRST_PARTY_HOSTNAME_PATTERN: d,
  FIRST_PARTY_URL: n,
  FIRST_PARTY_ONLY_PAGES: c,
  artifactSandboxDomainRedirects: [
    {
      source: "/:path((?!sandbox$).*)",
      has: [
        {
          type: "host",
          value: "(?:[a-z0-9-]+\\.)*typing\\.link",
        },
      ],
      destination: n + "/:path",
      permanent: false,
    },
  ],
  firstPartyOnlyPageRedirects: u,
  LICENSE_MANAGER_LEGACY_PAGES: m,
  licenseManagerLegacyPageRedirects: f,
};
const PublicSiteRouting = t.exports;
export { PublicSiteRouting as default };
