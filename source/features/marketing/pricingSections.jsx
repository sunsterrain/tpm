import { CustomEndpointIcon } from "../../shared/icons/CustomEndpointIcon.jsx";
import { CloudStreamIcon } from "../../shared/icons/CloudStreamIcon.jsx";
import { RobotAntennaIcon } from "../../shared/icons/RobotAntennaIcon.jsx";
import { RobotHeadFilledIcon } from "../../shared/icons/RobotHeadFilledIcon.jsx";
import { RobotRoundHeadIcon } from "../../shared/icons/RobotRoundHeadIcon.jsx";
import { ToolsIcon } from "../../shared/icons/ToolsIcon.jsx";
import { BracesEllipsisIcon } from "../../shared/icons/BracesEllipsisIcon.jsx";
import { SignatureIcon } from "../../shared/icons/SignatureIcon.jsx";
import { ShapesPlusIcon } from "../../shared/icons/ShapesPlusIcon.jsx";
import { HorizontalSlidersIcon } from "../../shared/icons/HorizontalSlidersIcon.jsx";
import { TimerIcon } from "../../shared/icons/TimerIcon.jsx";
import { WideColumnsIcon } from "../../shared/icons/WideColumnsIcon.jsx";
import { SlashKeyIcon } from "../../shared/icons/SlashKeyIcon.jsx";
import { ChatMinimapIcon } from "../../shared/icons/ChatMinimapIcon.jsx";
import { KeyEncryptionIcon } from "../../shared/icons/KeyEncryptionIcon.jsx";
import { ShieldIcon } from "../../shared/icons/ShieldIcon.jsx";
import { AlertCircleIcon } from "../../shared/icons/AlertCircleIcon.jsx";
import { UserOutlineIcon } from "../../shared/icons/UserOutlineIcon.jsx";
import { SearchIcon } from "../../shared/icons/SearchIcon.jsx";
import { LightbulbIcon } from "../../shared/icons/LightbulbIcon.jsx";
import { ClockDottedIcon } from "../../shared/icons/ClockDottedIcon.jsx";
import { BranchSplitIcon } from "../../shared/icons/BranchSplitIcon.jsx";
import { ChatEditIcon } from "../../shared/icons/ChatEditIcon.jsx";
import { PlayIcon } from "../../shared/icons/PlayIcon.jsx";
import { CommandKeyIcon } from "../../shared/icons/CommandKeyIcon.jsx";
import { SidebarLayoutIcon } from "../../shared/icons/SidebarLayoutIcon.jsx";
import { PaletteIcon } from "../../shared/icons/PaletteIcon.jsx";
import { ClockHistoryIcon } from "../../shared/icons/ClockHistoryIcon.jsx";
import { CloudOutlineIcon } from "../../shared/icons/CloudOutlineIcon.jsx";
import { DownloadDocumentIcon } from "../../shared/icons/DownloadDocumentIcon.jsx";
import { ImportIcon } from "../../shared/icons/ImportIcon.jsx";
import { ArchiveBoxIcon } from "../../shared/icons/ArchiveBoxIcon.jsx";
import { PinOutlineIcon } from "../../shared/icons/PinOutlineIcon.jsx";
import { TagIcon } from "../../shared/icons/TagIcon.jsx";
import { FolderIcon } from "../../shared/icons/FolderIcon.jsx";
import { ImageIcon } from "../../shared/icons/ImageIcon.jsx";
import { ScrollIcon } from "../../shared/icons/ScrollIcon.jsx";
import { EyeIcon } from "../../shared/icons/EyeIcon.jsx";
import { GlobeIcon } from "../../shared/icons/GlobeIcon.jsx";
import { ShareIcon } from "../../shared/icons/ShareIcon.jsx";
import { SparkleHexagonIcon } from "../../shared/icons/SparkleHexagonIcon.jsx";
import { CodeFileIcon } from "../../shared/icons/CodeFileIcon.jsx";
import { BookIcon } from "../../shared/icons/BookIcon.jsx";
import { SunIcon } from "../../shared/icons/SunIcon.jsx";
import { SlidersIcon } from "../../shared/icons/SlidersIcon.jsx";
import { ShuffleIcon } from "../../shared/icons/ShuffleIcon.jsx";
import { NetworkNodesIcon } from "../../shared/icons/NetworkNodesIcon.jsx";
import { MagicWandIcon } from "../../shared/icons/MagicWandIcon.jsx";
import { PencilLineIcon } from "../../shared/icons/PencilLineIcon.jsx";
import { ChatBubbleIcon } from "../../shared/icons/ChatBubbleIcon.jsx";
import { CoinsIcon } from "../../shared/icons/CoinsIcon.jsx";
import { StrokePath } from "../../shared/ui/StrokePath.jsx";
import { SvgIcon } from "../../shared/ui/SvgIcon.jsx";

export const pricingSections = [
  {
    title: {
      id: "95lmiB" /* Models & providers */,
    },
    items: [
      {
        label: {
          id: "BnZ0oQ" /* 22+ AI providers available */,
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
            sprite: "zai",
            alt: "Zai",
          },
        ],
      },
      {
        icon: ShuffleIcon,
        label: {
          id: "dvbfMb" /* Multi-model chats in parallel */,
        },
      },
      {
        label: {
          id: "M91wmX" /* Custom and local models */,
        },
        logos: [
          {
            sprite: "huggingface",
            alt: "Hugging Face",
          },
          {
            sprite: "ollama",
            alt: "Ollama",
          },
          {
            sprite: "azure",
            alt: "Azure",
          },
          {
            sprite: "vercel",
            alt: "Vercel",
          },
        ],
      },
      {
        icon: CustomEndpointIcon,
        label: {
          id: "_PwWjo" /* Custom endpoint & proxy */,
        },
      },
      {
        icon: SlidersIcon,
        label: {
          id: "cE194A" /* Model presets */,
        },
      },
      {
        icon: SunIcon,
        label: {
          id: "mIbUu-" /* Temperature, presence & frequency control */,
        },
      },
      {
        icon: CloudStreamIcon,
        label: {
          id: "_0xgSt" /* Stream response control */,
        },
      },
    ],
  },
  {
    title: {
      id: "g1k9Du" /* Agents, prompts & plugins */,
    },
    items: [
      {
        label: {
          id: "tESA53" /* 50+ built-in AI agents */,
        },
        icons: [RobotAntennaIcon, RobotHeadFilledIcon, RobotRoundHeadIcon],
      },
      {
        icon: ToolsIcon,
        label: {
          id: "0WBjwM" /* Create & customize your own agents */,
        },
      },
      {
        icon: BookIcon,
        label: {
          id: "fLydTz" /* Prompt library */,
        },
      },
      {
        icon: BracesEllipsisIcon,
        label: {
          id: "uzJBpI" /* Prompt templates & variables */,
        },
      },
      {
        label: {
          id: "9BUr0j" /* Plugin marketplace */,
        },
        logos: [
          {
            sprite: "perplexity",
            alt: "Perplexity",
          },
          {
            sprite: "stable-diffusion",
            alt: "Stable Diffusion",
          },
          {
            sprite: "mermaid",
            alt: "Mermaid",
          },
          {
            sprite: "slack",
            alt: "Slack",
          },
          {
            sprite: "zapier",
            alt: "Zapier",
          },
          {
            sprite: "firecrawl",
            alt: "Firecrawl",
          },
          {
            sprite: "google-calendar",
            alt: "Google Calendar",
          },
        ],
      },
      {
        icon: CodeFileIcon,
        label: {
          id: "fm0dNg" /* Custom plugins with JavaScript */,
        },
      },
      {
        label: {
          id: "x2EVv_" /* MCP connectors */,
        },
        logos: [
          {
            sprite: "atlassian",
            alt: "Atlassian",
          },
          {
            sprite: "linear",
            alt: "Linear",
          },
          {
            sprite: "monday",
            alt: "monday.com",
          },
          {
            sprite: "sentry",
            alt: "Sentry",
          },
          {
            sprite: "cloudflare",
            alt: "Cloudflare",
          },
          {
            sprite: "netlify",
            alt: "Netlify",
          },
          {
            sprite: "paypal",
            alt: "PayPal",
          },
          {
            sprite: "amplitude",
            alt: "Amplitude",
          },
        ],
      },
      {
        icon: SparkleHexagonIcon,
        label: {
          id: "PCSkw2" /* Skills */,
        },
      },
    ],
  },
  {
    title: {
      id: "niEmvr" /* Knowledge & context */,
    },
    items: [
      {
        label: {
          id: "sit0ry" /* Knowledge base (RAG) */,
        },
        logos: [
          {
            sprite: "notion",
            alt: "Notion",
          },
          {
            sprite: "github",
            alt: "GitHub",
          },
          {
            sprite: "google-drive",
            alt: "Google Drive",
          },
          {
            icon: ShareIcon,
            alt: "Upload files",
          },
          {
            icon: GlobeIcon,
            alt: "Scrape web",
          },
        ],
      },
      {
        icon: NetworkNodesIcon,
        label: {
          id: "Yp4xZA" /* Dynamic context from your own endpoints */,
        },
      },
      {
        label: {
          id: "4-jlrW" /* Upload documents */,
        },
        logos: [
          {
            text: "pdf",
            color: "bg-red-500 text-white",
          },
          {
            text: "docx",
            color: "bg-blue-600 text-white",
          },
          {
            text: "xlsx",
            color: "bg-emerald-600 text-white",
          },
          {
            text: "md",
            color: "bg-slate-900 text-white",
          },
        ],
      },
      {
        icon: EyeIcon,
        label: {
          id: "uVCqZQ" /* Vision — ask questions about images */,
        },
      },
      {
        icon: ScrollIcon,
        label: {
          id: "1A3LKO" /* Automatic context summary for long chats */,
        },
      },
      {
        icon: SignatureIcon,
        label: {
          id: "lt0eyp" /* Custom system instruction */,
        },
      },
    ],
  },
  {
    title: {
      id: "i_zef4" /* Content & output */,
    },
    items: [
      {
        icon: ShapesPlusIcon,
        label: {
          id: "EoOcHi" /* Artifacts — charts, animations & mini apps */,
        },
      },
      {
        icon: PencilLineIcon,
        label: {
          id: "xmOWeB" /* Canvas for long-form writing & code */,
        },
      },
      {
        icon: ImageIcon,
        label: {
          id: "qrGXFr" /* Image generation & editing */,
        },
      },
      {
        icon: LightbulbIcon,
        label: {
          id: "LrKaMn" /* Thinking process display */,
        },
      },
      {
        icon: ChatBubbleIcon,
        label: {
          id: "NOyBlS" /* Language output control */,
        },
      },
      {
        icon: HorizontalSlidersIcon,
        label: {
          id: "PG5EON" /* Output tone, format & writing style */,
        },
      },
      {
        label: {
          id: "JCTnqU" /* CodePen integration */,
        },
        logos: [
          {
            sprite: "codepen",
            alt: "CodePen",
          },
        ],
      },
    ],
  },
  {
    title: {
      id: "IGC4FI" /* Chat management */,
    },
    items: [
      {
        icon: SearchIcon,
        label: {
          id: "7Tn40S" /* Chat history search */,
        },
      },
      {
        icon: FolderIcon,
        label: {
          id: "VIi_jK" /* Project folders */,
        },
      },
      {
        icon: TagIcon,
        label: {
          id: "f0-Mj2" /* Chat tags & filters */,
        },
      },
      {
        icon: BranchSplitIcon,
        label: {
          id: "cD3VwM" /* Edit & fork conversations */,
        },
      },
      {
        icon: PinOutlineIcon,
        label: {
          id: "MdXPN_" /* Pin favorite chats */,
        },
      },
      {
        icon: ArchiveBoxIcon,
        label: {
          id: "s0Eafh" /* Archived chats */,
        },
      },
      {
        icon: TimerIcon,
        label: {
          id: "NpbAn7" /* Temporary chats */,
        },
      },
      {
        icon: MagicWandIcon,
        label: {
          id: "cdWY-d" /* Auto-generated chat titles */,
        },
      },
      {
        label: {
          id: "m_AtJp" /* Share chats, agents & plugins */,
        },
        logos: [
          {
            sprite: "x",
            alt: "X",
          },
          {
            sprite: "facebook",
            alt: "Facebook",
          },
          {
            sprite: "instagram",
            alt: "Instagram",
          },
          {
            sprite: "threads",
            alt: "Threads",
          },
          {
            sprite: "linkedin",
            alt: "LinkedIn",
          },
        ],
      },
      {
        icon: ImportIcon,
        label: {
          id: "b9vsxh" /* Import/export chats */,
        },
      },
      {
        label: {
          id: "y40OOL" /* Migrate from OpenAI ChatGPT */,
        },
        logos: [
          {
            sprite: "openai",
            alt: "OpenAI",
          },
        ],
      },
      {
        icon: DownloadDocumentIcon,
        label: {
          id: "U3AvBp" /* Export to PDF, ShareGPT & HTML */,
        },
      },
      {
        icon: CloudOutlineIcon,
        label: {
          id: "0YY0Hf" /* Chats sync & backup */,
        },
      },
      {
        icon: ClockHistoryIcon,
        label: {
          id: "knS-o-" /* Chat snapshots & version history (Cloud) */,
        },
      },
    ],
  },
  {
    title: {
      id: "u8-Lb7" /* Interface & input */,
    },
    items: [
      {
        icon: PaletteIcon,
        label: {
          id: "am7FV0" /* Beautiful light/dark mode */,
        },
      },
      {
        icon: WideColumnsIcon,
        label: {
          id: "OVXiYq" /* Wide screen support */,
        },
      },
      {
        icon: SidebarLayoutIcon,
        label: {
          id: "jtRC43" /* Mobile-friendly support */,
        },
      },
      {
        icon: SlashKeyIcon,
        label: {
          id: "vThi2d" /* Hotkeys & shortcuts */,
        },
      },
      {
        icon: CommandKeyIcon,
        label: {
          id: "SBbaJm" /* Command palette (⌘K) */,
        },
      },
      {
        label: {
          id: "BnK_tv" /* Interface in 16 languages */,
        },
        logos: [
          {
            flag: "🇬🇧",
            alt: {
              id: "lYGfRP" /* English */,
            },
          },
          {
            flag: "🇩🇪",
            alt: {
              id: "DDcvSo" /* German */,
            },
          },
          {
            flag: "🇫🇷",
            alt: {
              id: "nLC6tu" /* French */,
            },
          },
          {
            flag: "🇪🇸",
            alt: {
              id: "65A04M" /* Spanish */,
            },
          },
          {
            flag: "🇯🇵",
            alt: {
              id: "dFtidv" /* Japanese */,
            },
          },
          {
            flag: "🇨🇳",
            alt: {
              id: "h1IXFK" /* Chinese */,
            },
          },
          {
            flag: "🇻🇳",
            alt: {
              id: "fROFIL" /* Vietnamese */,
            },
          },
        ],
      },
      {
        label: {
          id: "uFORj8" /* Voice input & Whisper transcription */,
        },
        logos: [
          {
            sprite: "elevenlabs",
            alt: "ElevenLabs",
          },
          {
            sprite: "openai",
            alt: "OpenAI Whisper",
          },
          {
            icon: GlobeIcon,
            alt: "Browser",
          },
        ],
      },
      {
        icon: PlayIcon,
        label: {
          id: "TTBVi5" /* Text-to-speech */,
        },
      },
      {
        icon: ChatMinimapIcon,
        label: {
          id: "wx4YAt" /* Chat minimap */,
        },
      },
      {
        icon: ChatEditIcon,
        label: {
          id: "wEv60K" /* Text selection actions */,
        },
      },
      {
        icon: ClockDottedIcon,
        label: {
          id: "rWBNca" /* Background mode */,
        },
      },
      {
        icon: UserOutlineIcon,
        label: {
          id: "2FEXnN" /* Multiple user profile settings */,
        },
      },
      {
        icon: AlertCircleIcon,
        label: {
          id: "wV0Knm" /* Sound notification */,
        },
      },
    ],
  },
  {
    title: {
      id: "rzHSGO" /* Security & privacy */,
    },
    items: [
      {
        icon: ShieldIcon,
        label: {
          id: "aE9H91" /* Private by default */,
        },
      },
      {
        icon: KeyEncryptionIcon,
        label: {
          id: "7wr5Q2" /* API key encryption with password */,
        },
      },
      {
        icon: CoinsIcon,
        label: {
          id: "AaJQ3n" /* API token cost estimation */,
        },
      },
    ],
  },
];
