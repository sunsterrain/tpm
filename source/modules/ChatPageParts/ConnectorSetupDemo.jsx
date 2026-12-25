import { WifiIcon } from "../icons/WifiIcon.jsx";
import "../ChatPage.jsx";
import { SpriteImage } from "../i18n/SiteLocaleHook.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Text } from "../components/ui/Text.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
export const ConnectorSetupDemo = () => (
  <CenteredRow
    position="relative"
    cursor="default"
    padding="6"
    textSize="sm"
    fullHeight
  >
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
        <Text
          box="8"
          rounded="md"
          extraClassName="overflow-hidden"
          noShrink
          block
        >
          <SpriteImage
            src={item.logo}
            alt={item.name}
            className="block w-full h-full object-cover"
          />
        </Text>
        <Text flex alignItems="start" column gap="0.5">
          <Text
            layout="start"
            nowrap
            scale="xs"
            weight="medium"
            tone="slateMuted"
            leading="tight"
          >
            {item.name}
          </Text>
        </Text>
      </Row>
    ))}
    <Text
      edges="center"
      noShrink
      rounded="full"
      position="absolute"
      fill="clear"
      line="slateLight"
      squareAspect
      className="border-[1px] border-dashed w-[240px]"
    />
    <Text
      edges="center"
      noShrink
      rounded="full"
      position="absolute"
      fill="clear"
      squareAspect
      className="border-[1px] border-dashed border-slate-200/80 w-[350px]"
    />
    <Text
      edges="center"
      noShrink
      rounded="full"
      position="absolute"
      fill="clear"
      squareAspect
      className="border-[1px] border-dashed border-slate-200/60 w-[450px]"
    />
    <InlineRow
      weight="medium"
      gap="2"
      px="3"
      py="2.5"
      position="relative"
      tone="white"
      rounded="xl"
      layer="10"
      className="shadow-2xl bg-slate-900"
    >
      <WifiIcon className="w-4 h-4" />{" "}
      <Trans id="CBXVBx" /* Setup connector */ />
    </InlineRow>
    <Text
      style={{
        background: "#3feefb",
        background:
          "radial-gradient(circle, rgba(63, 238, 251, 0.2) 0%, rgba(252, 70, 107, 0.02) 40%, rgba(255, 255, 255, 1) 80%)",
      }}
      edges="center"
      noShrink
      rounded="full"
      position="absolute"
      squareAspect
      className="inset-0 w-[400px]"
    />
  </CenteredRow>
);
