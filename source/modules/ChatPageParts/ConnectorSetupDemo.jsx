import { WifiIcon } from "../icons/WifiIcon.jsx";
import "../ChatPage.jsx";
import { SpriteImage } from "../i18n/SiteLocaleHook.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";

import { Row } from "../components/ui/Row.jsx";

import {
  ConnectorDemoLogo,
  ConnectorDemoName,
  ConnectorDemoStage,
  ConnectorDemoTextColumn,
  ConnectorDotBottom,
  ConnectorDotEnd,
  ConnectorDotStart,
  ConnectorDotTop,
  ConnectorSetupPill,
} from "./ConnectorSetupDemoElements.jsx";
export const ConnectorSetupDemo = () => (
  <ConnectorDemoStage>
    {[
      {
        name: "Figma MCP",
        logo: "/assets/landing-page/figma-logo.webp",
        position: {
          top: "8%",
          left: "5%",
        },
      },
      {
        name: "GitHub",
        logo: "/assets/landing-page/github-logo.webp",
        position: {
          top: "26%",
          right: "-35%",
        },
      },
      {
        name: "GitLab",
        logo: "/assets/landing-page/gitlab-logo.webp",
        position: {
          bottom: "20%",
          left: "-25%",
        },
      },
      {
        name: "Redis DBs",
        logo: "/assets/landing-page/redis-logo.webp",
        position: {
          bottom: "28%",
          right: "-43%",
        },
      },
      {
        name: "Make",
        logo: "/assets/landing-page/make-logo.webp",
        position: {
          top: "32%",
          left: "-40%",
        },
      },
      {
        name: "Apify",
        logo: "/assets/landing-page/apify-logo.webp",
        position: {
          bottom: "2%",
          right: "5%",
        },
      },
    ].map((item) => (
      <Row
        gap="1.5"
        position="absolute"
        layer="10"
        className={joinClassNames(
          "max-w-[120px]",
          item.position?.transform || "",
        )}
        style={{
          top: item?.position?.top,
          left: item?.position?.left,
          right: item?.position?.right,
          bottom: item?.position?.bottom,
        }}
        key={item.name}
      >
        <ConnectorDemoLogo>
          <SpriteImage
            src={item.logo}
            alt={item.name}
            className="block w-full h-full object-cover"
          />
        </ConnectorDemoLogo>
        <ConnectorDemoTextColumn>
          <ConnectorDemoName>{item.name}</ConnectorDemoName>
        </ConnectorDemoTextColumn>
      </Row>
    ))}
    <ConnectorDotTop />
    <ConnectorDotBottom />
    <ConnectorDotStart />
    <ConnectorSetupPill>
      <WifiIcon className="w-4 h-4" />{" "}
      <Trans id="CBXVBx" /* Setup connector */ />
    </ConnectorSetupPill>
    <ConnectorDotEnd
      style={{
        background: "#3feefb",
        background:
          "radial-gradient(circle, rgba(63, 238, 251, 0.2) 0%, rgba(252, 70, 107, 0.02) 40%, rgba(255, 255, 255, 1) 80%)",
      }}
    />
  </ConnectorDemoStage>
);
