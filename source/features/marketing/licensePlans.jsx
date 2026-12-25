import { PremiumIcon } from "./LicensePlanIcons.jsx";
import { ExtendedIcon } from "./LicensePlanIcons.jsx";
import { StandardIcon } from "./LicensePlanIcons.jsx";
import SharedEnvironment from "../../services/api/SharedEnvironment.js";

export const licensePlans = [
  {
    id: "standard",
    name: "Standard",
    subtitle: {
      id: "Bl5yTT" /* Start with the basics */,
    },
    featuresHeading: {
      id: "qbgW-C" /* Highlights */,
    },
    icon: (
      <StandardIcon className="w-6 h-6 shrink-0 text-purple-500 dark:text-purple-400" />
    ),
    price: 39,
    paddlePriceID:
      SharedEnvironment.sharedEnv.NEXT_PUBLIC_PADDLE_STANDARD_PRICE_ID,
    features: [
      {
        name: {
          id: "xpoKGG" /* Remove ads/popups */,
        },
      },
      {
        name: {
          id: "fOApHh" /* Basic chat features */,
        },
      },
      {
        name: {
          id: "jkutLw" /* Unlock AI agents */,
        },
        tooltip: {
          id: "7Yr0Od" /* Unlock all 50+ built-in AI agents, plus create and customize your own. */,
        },
      },
      {
        name: {
          id: "Mj9U2E" /* Share chats, plugins */,
        },
        tooltip: {
          id: "Y0XYbn" /* Create public share links for your chats, agents, and plugins. */,
        },
      },
      {
        name: {
          id: "gPuz_0" /* Voice input */,
        },
        tooltip: {
          id: "JCdj88" /* Dictate your messages instead of typing them, using your browser or Whisper. */,
        },
      },
    ],
  },
  {
    id: "extended",
    name: "Extended",
    subtitle: {
      id: "aMpa5e" /* More features */,
    },
    featuresHeading: {
      id: "rlIAuV" /* Everything from Standard, plus */,
    },
    icon: (
      <ExtendedIcon className="w-6 h-6 shrink-0 text-yellow-500 dark:text-yellow-400" />
    ),
    price: 79,
    paddlePriceID:
      SharedEnvironment.sharedEnv.NEXT_PUBLIC_PADDLE_EXTENDED_PRICE_ID,
    features: [
      {
        name: {
          id: "AD2cb3" /* Web search */,
        },
        tooltip: {
          id: "VuFDmS" /* Access the Web Search plugin that allows AI assistant to access the internet and look up i... */,
        },
      },
      {
        name: {
          id: "pFfOU8" /* Vision / images */,
        },
        tooltip: {
          id: "sDyIIU" /* Attach images and ask questions. Vision models allow the AI assistant to see and understan... */,
        },
      },
      {
        name: {
          id: "H2gY7X" /* Image generation */,
        },
        tooltip: {
          id: "n1FV9W" /* Generate or edit images using the GPT Image Editor plugin. Describe a new image or attach... */,
        },
      },
      {
        name: {
          id: "TTBVi5" /* Text-to-speech */,
        },
        tooltip: {
          id: "stJ7GC" /* An extension that allows AI assistant to speak out loud using ElevenLabs or Browser Text-t... */,
        },
      },
      {
        name: {
          id: "4-jlrW" /* Upload documents */,
        },
        tooltip: {
          id: "j_w_y_" /* Upload pdf, docx, xls, txt, markdown, etc. and ask questions about the content. */,
        },
      },
    ],
  },
  {
    id: "premium",
    name: "Premium",
    featuresHeading: {
      id: "Uawwp7" /* Everything from Extended, plus */,
    },
    icon: (
      <PremiumIcon className="w-6 h-6 shrink-0 text-sky-500 dark:text-sky-400" />
    ),
    paddlePriceID:
      SharedEnvironment.sharedEnv.NEXT_PUBLIC_PADDLE_PREMIUM_PRICE_ID,
    features: [
      {
        name: {
          id: "G18e0q" /* Multi-model parallel chats */,
        },
        shortName: {
          id: "tYRwZN" /* Multi-model chats */,
        },
        tooltip: {
          id: "m1uVvQ" /* Chat with multiple models in parallel and compare results. */,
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
          id: "kgOS87" /* Projects & folders */,
        },
        tooltip: {
          id: "aPBpF6" /* Setup projects with relevant context, documents, and specialized agents. Organize your cha... */,
        },
      },
      {
        name: {
          id: "JXABrV" /* Artifacts & Canvas */,
        },
        tooltip: {
          id: "sjq32Z" /* Display interactive content like charts, animations, and simple apps with HTML/JS/CSS, plu... */,
        },
      },
      {
        name: {
          id: "h9yjLC" /* Unlimited plugins & MCPs */,
        },
        shortName: {
          id: "WMrPrH" /* Unlimited plugins */,
        },
        tooltip: {
          id: "azSvm-" /* Use as many plugins as you want at the same time, install external plugins or create your... */,
        },
      },
      {
        name: {
          id: "bwps6N" /* Free updates */,
        },
        tooltip: {
          id: "FrVDaq" /* Buy once, get all future updates for free. We are committed to continuously improving Typi... */,
        },
      },
    ],
    isPopular: true,
  },
];
