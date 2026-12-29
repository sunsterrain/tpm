import type { ComponentProps } from "react";

import { SpriteImage } from "../../i18n/SiteLocaleHook.tsx";
import { useLingui } from "@lingui/react";
import { Marquee } from "./Marquee.tsx";

export function WebSearchDemo() {
  const { _: translate } = useLingui();
  const items = [
    {
      name: translate("Web Search"),
      description: translate("Search the web for real-time information and resources."),
      imageSrc: "/assets/landing-page/plugins/web-search-plugin.webp",
    },
    {
      name: translate("PowerPoint Generator"),
      description: translate("Create PowerPoint presentations from structured data."),
      imageSrc: "/assets/landing-page/plugins/powerpoint-generator-plugin.webp",
    },
    {
      name: translate("Mermaid Diagram"),
      description: translate("Generate diagrams using Mermaid.js for your projects."),
      imageSrc: "/assets/landing-page/plugins/mermaid-diagram-plugin.webp",
    },
    {
      name: translate("GPT Image Editor"),
      description: translate("Generate AI-based images using GPT Image."),
      imageSrc: "/assets/landing-page/plugins/dalle-3-plugin.webp",
    },
    {
      name: translate("Azure AI Search"),
      description: translate("Explore AI-powered search capabilities with Azure."),
      imageSrc: "/assets/landing-page/plugins/azure-ai-search-plugin.webp",
    },
    {
      name: translate("Image Search"),
      description: translate("Search for images quickly and efficiently."),
      imageSrc: "/assets/landing-page/plugins/image-search-plugin.webp",
    },
    {
      name: translate("Slack Message Notifier"),
      description: translate("Send Slack notifications and stay updated."),
      imageSrc: "/assets/landing-page/plugins/slack-message-notifier-plugin.webp",
    },
    {
      name: translate("Word Generator"),
      description: translate("Generate structured Word documents easily."),
      imageSrc: "/assets/landing-page/plugins/word-generator-plugin.webp",
    },
    {
      name: translate("Firecrawl Web Page Reader"),
      description: translate("Retrieve web page content using Firecrawl technology."),
      imageSrc: "/assets/landing-page/plugins/firecrawl-web-page-reader-plugin.webp",
    },
    {
      name: translate("Web Page Reader"),
      description: translate("Load and analyze web pages within your projects."),
      imageSrc: "/assets/landing-page/plugins/web-page-reader-plugin.webp",
    },
    {
      name: translate("Perplexity Search"),
      description: translate("Find answers and resources with Perplexity."),
      imageSrc: "/assets/landing-page/plugins/perplexity-search-plugin.webp",
    },
    {
      name: translate("Interactive Canvas"),
      description: translate("Run and debug code snippets in real time."),
      imageSrc: "/assets/landing-page/plugins/interactive-canvas.webp",
    },
    {
      name: translate("Render Chart"),
      description: translate("Visualize your data by rendering charts seamlessly."),
      imageSrc: "/assets/landing-page/plugins/render-chart-plugin.webp",
    },
    {
      name: "Stable Diffusion",
      description: translate("Generate stunning AI artwork using Stable Diffusion."),
      imageSrc: "/assets/landing-page/plugins/stable-diffusion-plugin.webp",
    },
    {
      name: "Zapier",
      description: translate("Integrate workflows across popular services using Zapier."),
      imageSrc: "/assets/landing-page/plugins/zapier-plugin.webp",
    },
    {
      name: translate("Google Search"),
      description: translate("Search the web using Google’s powerful search engine."),
      imageSrc: "/assets/landing-page/plugins/google-search-plugin.webp",
    },
    {
      name: translate("Simple Calculator"),
      description: translate("Perform simple and quick calculations."),
      imageSrc: "/assets/landing-page/plugins/simple-calculator-plugin.webp",
    },
    {
      name: translate("Market News"),
      description: translate("Stay updated with the latest market news and trends."),
      imageSrc: "/assets/landing-page/plugins/market-news-plugin.webp",
    },
    {
      name: translate("JavaScript Interpreter"),
      description: translate("Run and debug JavaScript code snippets in real time."),
      imageSrc: "/assets/landing-page/plugins/javascript-interpreter-plugin.webp",
    },
    {
      name: translate("Render HTML"),
      description: translate("Render custom HTML content dynamically in your projects."),
      imageSrc: "/assets/landing-page/plugins/render-html-plugin.webp",
    },
  ];
  const renderPluginDemo = ({
    plugin,
  }: {
    plugin: { name: string; description: string; imageSrc: string };
  }) => (
    <div className="cursor-default w-full max-w-xs p-4 rounded-2xl bg-slate-100">
      <div className="flex items-center gap-3">
        <WebSearchDemoLogo>
          <SpriteImage src={plugin.imageSrc} className="block w-7 h-7" alt={plugin.name} />
        </WebSearchDemoLogo>
        <div className="text-start">
          <h3 className="font-medium text-base">{plugin.name}</h3>
          <p className="text-slate-600 text-sm line-clamp-1">{plugin.description}</p>
        </div>
      </div>
    </div>
  );
  return (
    <div className="relative">
      <div
        className="absolute h-full z-10 inset-0 start-0 w-20"
        style={{
          background:
            "radial-gradient(circle at 0%, rgba(255, 255, 255, 1), rgba(255, 255, 255, 0.45) 50%, rgba(255, 255, 255, 0.25) 55%, rgba(255, 255, 255, 0.1) 75%)",
        }}
      />
      <div
        className="absolute h-full z-10 inset-y-0 end-0 w-20"
        style={{
          background:
            "radial-gradient(circle at 100%, rgba(255, 255, 255, 1), rgba(255, 255, 255, 0.45) 50%, rgba(255, 255, 255, 0.25) 55%, rgba(255, 255, 255, 0.1) 75%)",
        }}
      />
      <Marquee pauseOnHover={true} className="bg-white rounded-lg">
        <div className="flex items-center gap-x-4">
          {items.slice(0, 10).map((plugin) => (
            <div className="flex items-center justify-center" key={plugin.name}>
              {renderPluginDemo({
                plugin,
              })}
            </div>
          ))}
        </div>
      </Marquee>
      <Marquee pauseOnHover={true} reverse={true} className="bg-white rounded-lg">
        <div className="flex items-center gap-x-4">
          {items.slice(10, 20).map((plugin) => (
            <div className="flex items-center justify-center" key={plugin.name}>
              {renderPluginDemo({
                plugin,
              })}
            </div>
          ))}
        </div>
      </Marquee>
    </div>
  );
}

function WebSearchDemoLogo(props: ComponentProps<"div">) {
  return (
    <div
      className="h-12 w-12 flex items-center justify-center shrink-0 rounded-full overflow-hidden bg-white ring-1 ring-slate-200"
      {...props}
    />
  );
}
