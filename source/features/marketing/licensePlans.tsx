import { PremiumIcon, ExtendedIcon, StandardIcon } from "./LicensePlanIcons.tsx";
import SharedEnvironment from "../../services/api/SharedEnvironment.ts";

export const licensePlans = [
  {
    id: "standard",
    name: "Standard",
    subtitle: {
      id: "Start with the basics",
    },
    featuresHeading: {
      id: "Highlights",
    },
    icon: <StandardIcon className="w-6 h-6 shrink-0 text-purple-500 dark:text-purple-400" />,
    price: 39,
    paddlePriceID: SharedEnvironment.sharedEnv.NEXT_PUBLIC_PADDLE_STANDARD_PRICE_ID,
    features: [
      {
        name: {
          id: "Remove ads/popups",
        },
      },
      {
        name: {
          id: "Basic chat features",
        },
      },
      {
        name: {
          id: "Unlock AI agents",
        },
        tooltip: {
          id: "Unlock all 50+ built-in AI agents, plus create and customize your own.",
        },
      },
      {
        name: {
          id: "Share chats, plugins",
        },
        tooltip: {
          id: "Create public share links for your chats, agents, and plugins.",
        },
      },
      {
        name: {
          id: "Voice input",
        },
        tooltip: {
          id: "Dictate your messages instead of typing them, using your browser or Whisper.",
        },
      },
    ],
  },
  {
    id: "extended",
    name: "Extended",
    subtitle: {
      id: "More features",
    },
    featuresHeading: {
      id: "Everything from Standard, plus",
    },
    icon: <ExtendedIcon className="w-6 h-6 shrink-0 text-yellow-500 dark:text-yellow-400" />,
    price: 79,
    paddlePriceID: SharedEnvironment.sharedEnv.NEXT_PUBLIC_PADDLE_EXTENDED_PRICE_ID,
    features: [
      {
        name: {
          id: "Web search",
        },
        tooltip: {
          id: "Access the Web Search plugin that allows AI assistant to access the internet and look up information.",
        },
      },
      {
        name: {
          id: "Vision / images",
        },
        tooltip: {
          id: "Attach images and ask questions. Vision models allow the AI assistant to see and understand images.",
        },
      },
      {
        name: {
          id: "Image generation",
        },
        tooltip: {
          id: "Generate or edit images using the GPT Image Editor plugin. Describe a new image or attach one to edit. (Only available on supported models)",
        },
      },
      {
        name: {
          id: "Text-to-speech",
        },
        tooltip: {
          id: "An extension that allows AI assistant to speak out loud using ElevenLabs or Browser Text-to-Speech API.",
        },
      },
      {
        name: {
          id: "Upload documents",
        },
        tooltip: {
          id: "Upload pdf, docx, xls, txt, markdown, etc. and ask questions about the content.",
        },
      },
    ],
  },
  {
    id: "premium",
    name: "Premium",
    featuresHeading: {
      id: "Everything from Extended, plus",
    },
    icon: <PremiumIcon className="w-6 h-6 shrink-0 text-sky-500 dark:text-sky-400" />,
    paddlePriceID: SharedEnvironment.sharedEnv.NEXT_PUBLIC_PADDLE_PREMIUM_PRICE_ID,
    features: [
      {
        name: {
          id: "Multi-model parallel chats",
        },
        shortName: {
          id: "Multi-model chats",
        },
        tooltip: {
          id: "Chat with multiple models in parallel and compare results.",
        },
        logos: [
          {
            sprite: "openai-gpt",
            alt: "OpenAI",
          },
          {
            sprite: "claude",
            alt: "Claude",
          },
          {
            sprite: "gemini",
            alt: "Gemini",
          },
          {
            sprite: "meta",
            alt: "Meta",
          },
          {
            sprite: "xai",
            alt: "xAI",
          },
          {
            sprite: "mistral",
            alt: "Mistral",
          },
          {
            sprite: "deepseek",
            alt: "DeepSeek",
          },
          {
            sprite: "kimi",
            alt: "Kimi",
          },
        ],
      },
      {
        name: {
          id: "Projects & folders",
        },
        tooltip: {
          id: "Setup projects with relevant context, documents, and specialized agents. Organize your chats into folders for better management.",
        },
      },
      {
        name: {
          id: "Artifacts & Canvas",
        },
        tooltip: {
          id: "Display interactive content like charts, animations, and simple apps with HTML/JS/CSS, plus write and edit long-form documents and code side by side with the AI assistant.",
        },
      },
      {
        name: {
          id: "Unlimited plugins & MCPs",
        },
        shortName: {
          id: "Unlimited plugins",
        },
        tooltip: {
          id: "Use as many plugins as you want at the same time, install external plugins or create your own with JavaScript, connect MCP servers to give the AI assistant access to your own tools and data, and install skills to extend what it can do.",
        },
      },
      {
        name: {
          id: "Free updates",
        },
        tooltip: {
          id: "Buy once, get all future updates for free. We are committed to continuously improving TypingMind.",
        },
      },
    ],
    isPopular: true,
  },
];
