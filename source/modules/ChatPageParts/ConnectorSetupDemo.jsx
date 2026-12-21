import { WifiIcon } from "../icons/WifiIcon.jsx";
import "../ChatPage.jsx";
import { SpriteImage } from "../i18n/SiteLocaleHook.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
export const ConnectorSetupDemo = () => (
  <Stack
    layout="row"
    align="center"
    justify="center"
    position="relative"
    textSize="sm"
    className="cursor-default p-6 h-full"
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
      <div
        className={joinClassNames(
          "z-10 absolute flex items-center gap-1.5 max-w-[120px]",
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
          as="span"
          noShrink
          block
          rounded="md"
          className="w-8 h-8 overflow-hidden"
        >
          <SpriteImage
            src={item.logo}
            alt={item.name}
            className="block w-full h-full object-cover"
          />
        </Text>
        <span className="flex items-start flex-col gap-0.5">
          <Text
            as="span"
            scale="xs"
            weight="medium"
            layout="start"
            nowrap
            className="text-slate-500 leading-tight"
          >
            {item.name}
          </Text>
        </span>
      </div>
    ))}
    <span className="absolute bg-transparent border-[1px] border-dashed rounded-full border-slate-200 left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[240px] shrink-0 aspect-square" />
    <span className="absolute bg-transparent border-[1px] border-dashed rounded-full border-slate-200/80 left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[350px] shrink-0 aspect-square" />
    <span className="absolute bg-transparent border-[1px] border-dashed rounded-full border-slate-200/60 left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[450px] shrink-0 aspect-square" />
    <span className="flex items-center gap-2 shadow-2xl py-2.5 px-3 bg-slate-900 text-white rounded-xl font-medium relative z-10">
      <WifiIcon className="w-4 h-4" /> <Trans id="CBXVBx" />
    </span>
    <span
      style={{
        background: "#3feefb",
        background:
          "radial-gradient(circle, rgba(63, 238, 251, 0.2) 0%, rgba(252, 70, 107, 0.02) 40%, rgba(255, 255, 255, 1) 80%)",
      }}
      className="absolute inset-0 w-[400px] aspect-square shrink-0 rounded-full left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2"
    />
  </Stack>
);
