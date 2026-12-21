import "../ChatPage.jsx";
import { SpriteImage } from "../i18n/SiteLocaleHook.jsx";
import { useLingui } from "@lingui/react";
import { ReversePauseOnHoverView } from "./ReversePauseOnHoverView.jsx";
export function WebSearchDemo() {
  let { _: e } = useLingui(),
    t = [
      {
        name: e({
          id: "LnnVIT",
        }),
        description: e({
          id: "DhXN18",
        }),
        imageSrc: "/assets/landing-page/plugins/web-search-plugin.webp",
      },
      {
        name: e({
          id: "KixH8l",
        }),
        description: e({
          id: "QXEuV6",
        }),
        imageSrc:
          "/assets/landing-page/plugins/powerpoint-generator-plugin.webp",
      },
      {
        name: e({
          id: "MQN1pB",
        }),
        description: e({
          id: "a2FAMn",
        }),
        imageSrc: "/assets/landing-page/plugins/mermaid-diagram-plugin.webp",
      },
      {
        name: e({
          id: "qaf-cR",
        }),
        description: e({
          id: "QQFW8t",
        }),
        imageSrc: "/assets/landing-page/plugins/dalle-3-plugin.webp",
      },
      {
        name: e({
          id: "Qyt9x1",
        }),
        description: e({
          id: "WHOKtc",
        }),
        imageSrc: "/assets/landing-page/plugins/azure-ai-search-plugin.webp",
      },
      {
        name: e({
          id: "90Pp3Z",
        }),
        description: e({
          id: "mU5amz",
        }),
        imageSrc: "/assets/landing-page/plugins/image-search-plugin.webp",
      },
      {
        name: e({
          id: "eariPy",
        }),
        description: e({
          id: "VcVejF",
        }),
        imageSrc:
          "/assets/landing-page/plugins/slack-message-notifier-plugin.webp",
      },
      {
        name: e({
          id: "NApPg7",
        }),
        description: e({
          id: "b-KyQz",
        }),
        imageSrc: "/assets/landing-page/plugins/word-generator-plugin.webp",
      },
      {
        name: e({
          id: "6WlJcj",
        }),
        description: e({
          id: "1TBFSY",
        }),
        imageSrc:
          "/assets/landing-page/plugins/firecrawl-web-page-reader-plugin.webp",
      },
      {
        name: e({
          id: "E4gAiu",
        }),
        description: e({
          id: "45k5b0",
        }),
        imageSrc: "/assets/landing-page/plugins/web-page-reader-plugin.webp",
      },
      {
        name: e({
          id: "tkM_Jc",
        }),
        description: e({
          id: "hex81-",
        }),
        imageSrc: "/assets/landing-page/plugins/perplexity-search-plugin.webp",
      },
      {
        name: e({
          id: "PqTtnG",
        }),
        description: e({
          id: "Y4U3FB",
        }),
        imageSrc: "/assets/landing-page/plugins/interactive-canvas.webp",
      },
      {
        name: e({
          id: "VPxKsy",
        }),
        description: e({
          id: "-xxU3L",
        }),
        imageSrc: "/assets/landing-page/plugins/render-chart-plugin.webp",
      },
      {
        name: "Stable Diffusion",
        description: e({
          id: "TgN39l",
        }),
        imageSrc: "/assets/landing-page/plugins/stable-diffusion-plugin.webp",
      },
      {
        name: "Zapier",
        description: e({
          id: "QepGip",
        }),
        imageSrc: "/assets/landing-page/plugins/zapier-plugin.webp",
      },
      {
        name: e({
          id: "1T4fqI",
        }),
        description: e({
          id: "fw6IyX",
        }),
        imageSrc: "/assets/landing-page/plugins/google-search-plugin.webp",
      },
      {
        name: e({
          id: "EY1LPw",
        }),
        description: e({
          id: "rM5Spv",
        }),
        imageSrc: "/assets/landing-page/plugins/simple-calculator-plugin.webp",
      },
      {
        name: e({
          id: "qpT0lM",
        }),
        description: e({
          id: "79Sypu",
        }),
        imageSrc: "/assets/landing-page/plugins/market-news-plugin.webp",
      },
      {
        name: e({
          id: "MeLQRw",
        }),
        description: e({
          id: "Pk_lo7",
        }),
        imageSrc:
          "/assets/landing-page/plugins/javascript-interpreter-plugin.webp",
      },
      {
        name: e({
          id: "oQf8X_",
        }),
        description: e({
          id: "wNVjrV",
        }),
        imageSrc: "/assets/landing-page/plugins/render-html-plugin.webp",
      },
    ],
    s = ({ plugin }) => (
      <div className="cursor-default w-full max-w-xs p-4 rounded-2xl bg-slate-100">
        <div className="flex items-center gap-3">
          <div className="ring-1 ring-slate-200 w-12 h-12 flex items-center justify-center rounded-full overflow-hidden bg-white shrink-0">
            <SpriteImage
              src={plugin.imageSrc}
              className="block w-7 h-7"
              alt={plugin.name}
            />
          </div>
          <div className="text-start">
            <h3 className="font-medium text-base">{plugin.name}</h3>
            <p className="text-sm text-slate-600 line-clamp-1">
              {plugin.description}
            </p>
          </div>
        </div>
      </div>
    );
  return (
    <div className="relative">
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
        pauseOnHover={!0}
        className="bg-white rounded-lg"
      >
        <div className="flex items-center gap-x-4">
          {t.slice(0, 10).map((e) => (
            <div className="flex justify-center items-center" key={e.name}>
              {s({
                plugin: e,
              })}
            </div>
          ))}
        </div>
      </ReversePauseOnHoverView>
      <ReversePauseOnHoverView
        pauseOnHover={!0}
        reverse={!0}
        className="bg-white rounded-lg"
      >
        <div className="flex items-center gap-x-4">
          {t.slice(10, 20).map((e) => (
            <div className="flex justify-center items-center" key={e.name}>
              {s({
                plugin: e,
              })}
            </div>
          ))}
        </div>
      </ReversePauseOnHoverView>
    </div>
  );
}
