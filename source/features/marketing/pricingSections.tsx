import { CustomEndpointIcon } from "../../shared/icons/CustomEndpointIcon.tsx";
import { CloudStreamIcon } from "../../shared/icons/CloudStreamIcon.tsx";
import { RobotAntennaIcon } from "../../shared/icons/RobotAntennaIcon.tsx";
import { RobotHeadFilledIcon } from "../../shared/icons/RobotHeadFilledIcon.tsx";
import { RobotRoundHeadIcon } from "../../shared/icons/RobotRoundHeadIcon.tsx";
import { ToolsIcon } from "../../shared/icons/ToolsIcon.tsx";
import { BracesEllipsisIcon } from "../../shared/icons/BracesEllipsisIcon.tsx";
import { SignatureIcon } from "../../shared/icons/SignatureIcon.tsx";
import { ShapesPlusIcon } from "../../shared/icons/ShapesPlusIcon.tsx";
import { HorizontalSlidersIcon } from "../../shared/icons/HorizontalSlidersIcon.tsx";
import { TimerIcon } from "../../shared/icons/TimerIcon.tsx";
import { WideColumnsIcon } from "../../shared/icons/WideColumnsIcon.tsx";
import { SlashKeyIcon } from "../../shared/icons/SlashKeyIcon.tsx";
import { ChatMinimapIcon } from "../../shared/icons/ChatMinimapIcon.tsx";
import { KeyEncryptionIcon } from "../../shared/icons/KeyEncryptionIcon.tsx";
import { ShieldIcon } from "../../shared/icons/ShieldIcon.tsx";
import { AlertCircleIcon } from "../../shared/icons/AlertCircleIcon.tsx";
import { UserOutlineIcon } from "../../shared/icons/UserOutlineIcon.tsx";
import { SearchIcon } from "../../shared/icons/SearchIcon.tsx";
import { LightbulbIcon } from "../../shared/icons/LightbulbIcon.tsx";
import { ClockDottedIcon } from "../../shared/icons/ClockDottedIcon.tsx";
import { BranchSplitIcon } from "../../shared/icons/BranchSplitIcon.tsx";
import { ChatEditIcon } from "../../shared/icons/ChatEditIcon.tsx";
import { PlayIcon } from "../../shared/icons/PlayIcon.tsx";
import { CommandKeyIcon } from "../../shared/icons/CommandKeyIcon.tsx";
import { SidebarLayoutIcon } from "../../shared/icons/SidebarLayoutIcon.tsx";
import { PaletteIcon } from "../../shared/icons/PaletteIcon.tsx";
import { ClockHistoryIcon } from "../../shared/icons/ClockHistoryIcon.tsx";
import { CloudOutlineIcon } from "../../shared/icons/CloudOutlineIcon.tsx";
import { DownloadDocumentIcon } from "../../shared/icons/DownloadDocumentIcon.tsx";
import { ImportIcon } from "../../shared/icons/ImportIcon.tsx";
import { ArchiveBoxIcon } from "../../shared/icons/ArchiveBoxIcon.tsx";
import { PinOutlineIcon } from "../../shared/icons/PinOutlineIcon.tsx";
import { TagIcon } from "../../shared/icons/TagIcon.tsx";
import { FolderIcon } from "../../shared/icons/FolderIcon.tsx";
import { ImageIcon } from "../../shared/icons/ImageIcon.tsx";
import { ScrollIcon } from "../../shared/icons/ScrollIcon.tsx";
import { EyeIcon } from "../../shared/icons/EyeIcon.tsx";
import { GlobeIcon } from "../../shared/icons/GlobeIcon.tsx";
import { ShareIcon } from "../../shared/icons/ShareIcon.tsx";
import { SparkleHexagonIcon } from "../../shared/icons/SparkleHexagonIcon.tsx";
import { CodeFileIcon } from "../../shared/icons/CodeFileIcon.tsx";
import { BookIcon } from "../../shared/icons/BookIcon.tsx";
import { SunIcon } from "../../shared/icons/SunIcon.tsx";
import { SlidersIcon } from "../../shared/icons/SlidersIcon.tsx";
import { ShuffleIcon } from "../../shared/icons/ShuffleIcon.tsx";
import { NetworkNodesIcon } from "../../shared/icons/NetworkNodesIcon.tsx";
import { MagicWandIcon } from "../../shared/icons/MagicWandIcon.tsx";
import { PencilLineIcon } from "../../shared/icons/PencilLineIcon.tsx";
import { ChatBubbleIcon } from "../../shared/icons/ChatBubbleIcon.tsx";
import { CoinsIcon } from "../../shared/icons/CoinsIcon.tsx";

export const pricingSections = [
  {
    title: {
      id: "Models & providers",
    },
    items: [
      {
        label: {
          id: "22+ AI providers available",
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
          id: "Multi-model chats in parallel",
        },
      },
      {
        label: {
          id: "Custom and local models",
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
          id: "Custom endpoint & proxy",
        },
      },
      {
        icon: SlidersIcon,
        label: {
          id: "Model presets",
        },
      },
      {
        icon: SunIcon,
        label: {
          id: "Temperature, presence & frequency control",
        },
      },
      {
        icon: CloudStreamIcon,
        label: {
          id: "Stream response control",
        },
      },
    ],
  },
  {
    title: {
      id: "Agents, prompts & plugins",
    },
    items: [
      {
        label: {
          id: "50+ built-in AI agents",
        },
        icons: [RobotAntennaIcon, RobotHeadFilledIcon, RobotRoundHeadIcon],
      },
      {
        icon: ToolsIcon,
        label: {
          id: "Create & customize your own agents",
        },
      },
      {
        icon: BookIcon,
        label: {
          id: "Prompt library",
        },
      },
      {
        icon: BracesEllipsisIcon,
        label: {
          id: "Prompt templates & variables",
        },
      },
      {
        label: {
          id: "Plugin marketplace",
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
          id: "Custom plugins with JavaScript",
        },
      },
      {
        label: {
          id: "MCP connectors",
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
          id: "Skills",
        },
      },
    ],
  },
  {
    title: {
      id: "Knowledge & context",
    },
    items: [
      {
        label: {
          id: "Knowledge base (RAG)",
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
          id: "Dynamic context from your own endpoints",
        },
      },
      {
        label: {
          id: "Upload documents",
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
          id: "Vision — ask questions about images",
        },
      },
      {
        icon: ScrollIcon,
        label: {
          id: "Automatic context summary for long chats",
        },
      },
      {
        icon: SignatureIcon,
        label: {
          id: "Custom system instruction",
        },
      },
    ],
  },
  {
    title: {
      id: "Content & output",
    },
    items: [
      {
        icon: ShapesPlusIcon,
        label: {
          id: "Artifacts — charts, animations & mini apps",
        },
      },
      {
        icon: PencilLineIcon,
        label: {
          id: "Canvas for long-form writing & code",
        },
      },
      {
        icon: ImageIcon,
        label: {
          id: "Image generation & editing",
        },
      },
      {
        icon: LightbulbIcon,
        label: {
          id: "Thinking process display",
        },
      },
      {
        icon: ChatBubbleIcon,
        label: {
          id: "Language output control",
        },
      },
      {
        icon: HorizontalSlidersIcon,
        label: {
          id: "Output tone, format & writing style",
        },
      },
      {
        label: {
          id: "CodePen integration",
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
      id: "Chat management",
    },
    items: [
      {
        icon: SearchIcon,
        label: {
          id: "Chat history search",
        },
      },
      {
        icon: FolderIcon,
        label: {
          id: "Project folders",
        },
      },
      {
        icon: TagIcon,
        label: {
          id: "Chat tags & filters",
        },
      },
      {
        icon: BranchSplitIcon,
        label: {
          id: "Edit & fork conversations",
        },
      },
      {
        icon: PinOutlineIcon,
        label: {
          id: "Pin favorite chats",
        },
      },
      {
        icon: ArchiveBoxIcon,
        label: {
          id: "Archived chats",
        },
      },
      {
        icon: TimerIcon,
        label: {
          id: "Temporary chats",
        },
      },
      {
        icon: MagicWandIcon,
        label: {
          id: "Auto-generated chat titles",
        },
      },
      {
        label: {
          id: "Share chats, agents & plugins",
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
          id: "Import/export chats",
        },
      },
      {
        label: {
          id: "Migrate from OpenAI ChatGPT",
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
          id: "Export to PDF, ShareGPT & HTML",
        },
      },
      {
        icon: CloudOutlineIcon,
        label: {
          id: "Chats sync & backup",
        },
      },
      {
        icon: ClockHistoryIcon,
        label: {
          id: "Chat snapshots & version history (Cloud)",
        },
      },
    ],
  },
  {
    title: {
      id: "Interface & input",
    },
    items: [
      {
        icon: PaletteIcon,
        label: {
          id: "Beautiful light/dark mode",
        },
      },
      {
        icon: WideColumnsIcon,
        label: {
          id: "Wide screen support",
        },
      },
      {
        icon: SidebarLayoutIcon,
        label: {
          id: "Mobile-friendly support",
        },
      },
      {
        icon: SlashKeyIcon,
        label: {
          id: "Hotkeys & shortcuts",
        },
      },
      {
        icon: CommandKeyIcon,
        label: {
          id: "Command palette (⌘K)",
        },
      },
      {
        label: {
          id: "Interface in 16 languages",
        },
        logos: [
          {
            flag: "🇬🇧",
            alt: {
              id: "English",
            },
          },
          {
            flag: "🇩🇪",
            alt: {
              id: "German",
            },
          },
          {
            flag: "🇫🇷",
            alt: {
              id: "French",
            },
          },
          {
            flag: "🇪🇸",
            alt: {
              id: "Spanish",
            },
          },
          {
            flag: "🇯🇵",
            alt: {
              id: "Japanese",
            },
          },
          {
            flag: "🇨🇳",
            alt: {
              id: "Chinese",
            },
          },
          {
            flag: "🇻🇳",
            alt: {
              id: "Vietnamese",
            },
          },
        ],
      },
      {
        label: {
          id: "Voice input & Whisper transcription",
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
          id: "Text-to-speech",
        },
      },
      {
        icon: ChatMinimapIcon,
        label: {
          id: "Chat minimap",
        },
      },
      {
        icon: ChatEditIcon,
        label: {
          id: "Text selection actions",
        },
      },
      {
        icon: ClockDottedIcon,
        label: {
          id: "Background mode",
        },
      },
      {
        icon: UserOutlineIcon,
        label: {
          id: "Multiple user profile settings",
        },
      },
      {
        icon: AlertCircleIcon,
        label: {
          id: "Sound notification",
        },
      },
    ],
  },
  {
    title: {
      id: "Security & privacy",
    },
    items: [
      {
        icon: ShieldIcon,
        label: {
          id: "Private by default",
        },
      },
      {
        icon: KeyEncryptionIcon,
        label: {
          id: "API key encryption with password",
        },
      },
      {
        icon: CoinsIcon,
        label: {
          id: "API token cost estimation",
        },
      },
    ],
  },
];
