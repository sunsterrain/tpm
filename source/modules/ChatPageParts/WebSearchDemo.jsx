import "../ChatPage.jsx";
import { SpriteImage } from "../i18n/SiteLocaleHook.jsx";
import { useLingui } from "@lingui/react";
import { ReversePauseOnHoverView } from "./ReversePauseOnHoverView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
export function WebSearchDemo() {
  let { _: _ } = useLingui(),
    items = [
      {
        name: _({
          id: "LnnVIT",
        }),
        description: _({
          id: "DhXN18",
        }),
        imageSrc: "/assets/landing-page/plugins/web-search-plugin.webp",
      },
      {
        name: _({
          id: "KixH8l",
        }),
        description: _({
          id: "QXEuV6",
        }),
        imageSrc:
          "/assets/landing-page/plugins/powerpoint-generator-plugin.webp",
      },
      {
        name: _({
          id: "MQN1pB",
        }),
        description: _({
          id: "a2FAMn",
        }),
        imageSrc: "/assets/landing-page/plugins/mermaid-diagram-plugin.webp",
      },
      {
        name: _({
          id: "qaf-cR",
        }),
        description: _({
          id: "QQFW8t",
        }),
        imageSrc: "/assets/landing-page/plugins/dalle-3-plugin.webp",
      },
      {
        name: _({
          id: "Qyt9x1",
        }),
        description: _({
          id: "WHOKtc",
        }),
        imageSrc: "/assets/landing-page/plugins/azure-ai-search-plugin.webp",
      },
      {
        name: _({
          id: "90Pp3Z",
        }),
        description: _({
          id: "mU5amz",
        }),
        imageSrc: "/assets/landing-page/plugins/image-search-plugin.webp",
      },
      {
        name: _({
          id: "eariPy",
        }),
        description: _({
          id: "VcVejF",
        }),
        imageSrc:
          "/assets/landing-page/plugins/slack-message-notifier-plugin.webp",
      },
      {
        name: _({
          id: "NApPg7",
        }),
        description: _({
          id: "b-KyQz",
        }),
        imageSrc: "/assets/landing-page/plugins/word-generator-plugin.webp",
      },
      {
        name: _({
          id: "6WlJcj",
        }),
        description: _({
          id: "1TBFSY",
        }),
        imageSrc:
          "/assets/landing-page/plugins/firecrawl-web-page-reader-plugin.webp",
      },
      {
        name: _({
          id: "E4gAiu",
        }),
        description: _({
          id: "45k5b0",
        }),
        imageSrc: "/assets/landing-page/plugins/web-page-reader-plugin.webp",
      },
      {
        name: _({
          id: "tkM_Jc",
        }),
        description: _({
          id: "hex81-",
        }),
        imageSrc: "/assets/landing-page/plugins/perplexity-search-plugin.webp",
      },
      {
        name: _({
          id: "PqTtnG",
        }),
        description: _({
          id: "Y4U3FB",
        }),
        imageSrc: "/assets/landing-page/plugins/interactive-canvas.webp",
      },
      {
        name: _({
          id: "VPxKsy",
        }),
        description: _({
          id: "-xxU3L",
        }),
        imageSrc: "/assets/landing-page/plugins/render-chart-plugin.webp",
      },
      {
        name: "Stable Diffusion",
        description: _({
          id: "TgN39l",
        }),
        imageSrc: "/assets/landing-page/plugins/stable-diffusion-plugin.webp",
      },
      {
        name: "Zapier",
        description: _({
          id: "QepGip",
        }),
        imageSrc: "/assets/landing-page/plugins/zapier-plugin.webp",
      },
      {
        name: _({
          id: "1T4fqI",
        }),
        description: _({
          id: "fw6IyX",
        }),
        imageSrc: "/assets/landing-page/plugins/google-search-plugin.webp",
      },
      {
        name: _({
          id: "EY1LPw",
        }),
        description: _({
          id: "rM5Spv",
        }),
        imageSrc: "/assets/landing-page/plugins/simple-calculator-plugin.webp",
      },
      {
        name: _({
          id: "qpT0lM",
        }),
        description: _({
          id: "79Sypu",
        }),
        imageSrc: "/assets/landing-page/plugins/market-news-plugin.webp",
      },
      {
        name: _({
          id: "MeLQRw",
        }),
        description: _({
          id: "Pk_lo7",
        }),
        imageSrc:
          "/assets/landing-page/plugins/javascript-interpreter-plugin.webp",
      },
      {
        name: _({
          id: "oQf8X_",
        }),
        description: _({
          id: "wNVjrV",
        }),
        imageSrc: "/assets/landing-page/plugins/render-html-plugin.webp",
      },
    ],
    callback = ({ plugin }) => (
      <Stack
        cursor="default"
        fullWidth
        className="max-w-xs"
        padding="4"
        rounded="2xl"
        extraClassName="bg-slate-100"
      >
        <Stack layout="row" align="center" gap="3">
          <div className="ring-1 ring-slate-200 w-12 h-12 flex items-center justify-center rounded-full overflow-hidden bg-white shrink-0">
            <SpriteImage
              src={plugin.imageSrc}
              className="block w-7 h-7"
              alt={plugin.name}
            />
          </div>
          <Stack textAlign="start">
            <Text as="h3" weight="medium" scale="base">
              {plugin.name}
            </Text>
            <p className="text-sm text-slate-600 line-clamp-1">
              {plugin.description}
            </p>
          </Stack>
        </Stack>
      </Stack>
    );
  return (
    <Stack position="relative">
      <div
        style={{
          background:
            "radial-gradient(circle at 0%, rgba(255, 255, 255, 1), rgba(255, 255, 255, 0.45) 50%, rgba(255, 255, 255, 0.25) 55%, rgba(255, 255, 255, 0.1) 75%)",
        }}
        className="h-full w-20 start-0 inset-0 absolute z-10"
      />
      <div
        style={{
          background:
            "radial-gradient(circle at 100%, rgba(255, 255, 255, 1), rgba(255, 255, 255, 0.45) 50%, rgba(255, 255, 255, 0.25) 55%, rgba(255, 255, 255, 0.1) 75%)",
        }}
        className="h-full w-20 end-0 inset-y-0 absolute z-10"
      />
      <ReversePauseOnHoverView
        pauseOnHover={true}
        className="bg-white rounded-lg"
      >
        <Stack layout="row" align="center" gapX="4">
          {items.slice(0, 10).map((item) => (
            <Stack layout="row" justify="center" align="center" key={item.name}>
              {callback({
                plugin: item,
              })}
            </Stack>
          ))}
        </Stack>
      </ReversePauseOnHoverView>
      <ReversePauseOnHoverView
        pauseOnHover={true}
        reverse={true}
        className="bg-white rounded-lg"
      >
        <Stack layout="row" align="center" gapX="4">
          {items.slice(10, 20).map((item) => (
            <Stack layout="row" justify="center" align="center" key={item.name}>
              {callback({
                plugin: item,
              })}
            </Stack>
          ))}
        </Stack>
      </ReversePauseOnHoverView>
    </Stack>
  );
}
