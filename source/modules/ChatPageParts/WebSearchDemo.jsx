import "../ChatPage.jsx";
import { SpriteImage } from "../i18n/SiteLocaleHook.jsx";
import { useLingui } from "@lingui/react";
import { Marquee } from "./Marquee.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
export function WebSearchDemo() {
  const { _ } = useLingui();
  const items = [
    {
      name: _({
        id: "LnnVIT" /* Web Search */,
      }),
      description: _({
        id: "DhXN18" /* Search the web for real-time information and resources. */,
      }),
      imageSrc: "/assets/landing-page/plugins/web-search-plugin.webp",
    },
    {
      name: _({
        id: "KixH8l" /* PowerPoint Generator */,
      }),
      description: _({
        id: "QXEuV6" /* Create PowerPoint presentations from structured data. */,
      }),
      imageSrc: "/assets/landing-page/plugins/powerpoint-generator-plugin.webp",
    },
    {
      name: _({
        id: "MQN1pB" /* Mermaid Diagram */,
      }),
      description: _({
        id: "a2FAMn" /* Generate diagrams using Mermaid.js for your projects. */,
      }),
      imageSrc: "/assets/landing-page/plugins/mermaid-diagram-plugin.webp",
    },
    {
      name: _({
        id: "qaf-cR" /* GPT Image Editor */,
      }),
      description: _({
        id: "QQFW8t" /* Generate AI-based images using GPT Image. */,
      }),
      imageSrc: "/assets/landing-page/plugins/dalle-3-plugin.webp",
    },
    {
      name: _({
        id: "Qyt9x1" /* Azure AI Search */,
      }),
      description: _({
        id: "WHOKtc" /* Explore AI-powered search capabilities with Azure. */,
      }),
      imageSrc: "/assets/landing-page/plugins/azure-ai-search-plugin.webp",
    },
    {
      name: _({
        id: "90Pp3Z" /* Image Search */,
      }),
      description: _({
        id: "mU5amz" /* Search for images quickly and efficiently. */,
      }),
      imageSrc: "/assets/landing-page/plugins/image-search-plugin.webp",
    },
    {
      name: _({
        id: "eariPy" /* Slack Message Notifier */,
      }),
      description: _({
        id: "VcVejF" /* Send Slack notifications and stay updated. */,
      }),
      imageSrc:
        "/assets/landing-page/plugins/slack-message-notifier-plugin.webp",
    },
    {
      name: _({
        id: "NApPg7" /* Word Generator */,
      }),
      description: _({
        id: "b-KyQz" /* Generate structured Word documents easily. */,
      }),
      imageSrc: "/assets/landing-page/plugins/word-generator-plugin.webp",
    },
    {
      name: _({
        id: "6WlJcj" /* Firecrawl Web Page Reader */,
      }),
      description: _({
        id: "1TBFSY" /* Retrieve web page content using Firecrawl technology. */,
      }),
      imageSrc:
        "/assets/landing-page/plugins/firecrawl-web-page-reader-plugin.webp",
    },
    {
      name: _({
        id: "E4gAiu" /* Web Page Reader */,
      }),
      description: _({
        id: "45k5b0" /* Load and analyze web pages within your projects. */,
      }),
      imageSrc: "/assets/landing-page/plugins/web-page-reader-plugin.webp",
    },
    {
      name: _({
        id: "tkM_Jc" /* Perplexity Search */,
      }),
      description: _({
        id: "hex81-" /* Find answers and resources with Perplexity. */,
      }),
      imageSrc: "/assets/landing-page/plugins/perplexity-search-plugin.webp",
    },
    {
      name: _({
        id: "PqTtnG" /* Interactive Canvas */,
      }),
      description: _({
        id: "Y4U3FB" /* Run and debug code snippets in real time. */,
      }),
      imageSrc: "/assets/landing-page/plugins/interactive-canvas.webp",
    },
    {
      name: _({
        id: "VPxKsy" /* Render Chart */,
      }),
      description: _({
        id: "-xxU3L" /* Visualize your data by rendering charts seamlessly. */,
      }),
      imageSrc: "/assets/landing-page/plugins/render-chart-plugin.webp",
    },
    {
      name: "Stable Diffusion",
      description: _({
        id: "TgN39l" /* Generate stunning AI artwork using Stable Diffusion. */,
      }),
      imageSrc: "/assets/landing-page/plugins/stable-diffusion-plugin.webp",
    },
    {
      name: "Zapier",
      description: _({
        id: "QepGip" /* Integrate workflows across popular services using Zapier. */,
      }),
      imageSrc: "/assets/landing-page/plugins/zapier-plugin.webp",
    },
    {
      name: _({
        id: "1T4fqI" /* Google Search */,
      }),
      description: _({
        id: "fw6IyX" /* Search the web using Google’s powerful search engine. */,
      }),
      imageSrc: "/assets/landing-page/plugins/google-search-plugin.webp",
    },
    {
      name: _({
        id: "EY1LPw" /* Simple Calculator */,
      }),
      description: _({
        id: "rM5Spv" /* Perform simple and quick calculations. */,
      }),
      imageSrc: "/assets/landing-page/plugins/simple-calculator-plugin.webp",
    },
    {
      name: _({
        id: "qpT0lM" /* Market News */,
      }),
      description: _({
        id: "79Sypu" /* Stay updated with the latest market news and trends. */,
      }),
      imageSrc: "/assets/landing-page/plugins/market-news-plugin.webp",
    },
    {
      name: _({
        id: "MeLQRw" /* JavaScript Interpreter */,
      }),
      description: _({
        id: "Pk_lo7" /* Run and debug JavaScript code snippets in real time. */,
      }),
      imageSrc:
        "/assets/landing-page/plugins/javascript-interpreter-plugin.webp",
    },
    {
      name: _({
        id: "oQf8X_" /* Render HTML */,
      }),
      description: _({
        id: "wNVjrV" /* Render custom HTML content dynamically in your projects. */,
      }),
      imageSrc: "/assets/landing-page/plugins/render-html-plugin.webp",
    },
  ];
  const renderStack = ({ plugin }) => (
    <Stack
      cursor="default"
      fullWidth
      maxWidth="xs"
      padding="4"
      rounded="2xl"
      extraClassName="bg-slate-100"
    >
      <Row gap="3">
        <Stack
          box="12"
          layout="row"
          align="center"
          justify="center"
          noShrink
          rounded="full"
          overflow="hidden"
          fill="white"
          className="ring-1 ring-slate-200"
        >
          <SpriteImage
            src={plugin.imageSrc}
            className="block w-7 h-7"
            alt={plugin.name}
          />
        </Stack>
        <Stack textAlign="start">
          <Heading level={3} weight="medium" scale="base">
            {plugin.name}
          </Heading>
          <Paragraph tone="captionSlate" scale="sm" lineClamp="1">
            {plugin.description}
          </Paragraph>
        </Stack>
      </Row>
    </Stack>
  );
  return (
    <Stack position="relative">
      <Box
        style={{
          background:
            "radial-gradient(circle at 0%, rgba(255, 255, 255, 1), rgba(255, 255, 255, 0.45) 50%, rgba(255, 255, 255, 0.25) 55%, rgba(255, 255, 255, 0.1) 75%)",
        }}
        position="absolute"
        fullHeight
        layer="10"
        edges="all"
        insetTo="start"
        w="20"
      />
      <Box
        style={{
          background:
            "radial-gradient(circle at 100%, rgba(255, 255, 255, 1), rgba(255, 255, 255, 0.45) 50%, rgba(255, 255, 255, 0.25) 55%, rgba(255, 255, 255, 0.1) 75%)",
        }}
        position="absolute"
        fullHeight
        layer="10"
        edges="row"
        insetTo="end"
        w="20"
      />
      <Marquee pauseOnHover={true} className="bg-white rounded-lg">
        <Row gapX="4">
          {items.slice(0, 10).map((plugin) => (
            <CenteredRow key={plugin.name}>
              {renderStack({
                plugin,
              })}
            </CenteredRow>
          ))}
        </Row>
      </Marquee>
      <Marquee
        pauseOnHover={true}
        reverse={true}
        className="bg-white rounded-lg"
      >
        <Row gapX="4">
          {items.slice(10, 20).map((plugin) => (
            <CenteredRow key={plugin.name}>
              {renderStack({
                plugin,
              })}
            </CenteredRow>
          ))}
        </Row>
      </Marquee>
    </Stack>
  );
}
