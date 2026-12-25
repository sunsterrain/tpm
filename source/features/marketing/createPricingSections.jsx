import { ShieldIcon } from "../../shared/icons/ShieldIcon.jsx";
import { AlertCircleIcon } from "../../shared/icons/AlertCircleIcon.jsx";
import { UserOutlineIcon } from "../../shared/icons/UserOutlineIcon.jsx";
import {
  ClockSearchAndUtilityIcons,
  SearchIcon,
  LightbulbIcon,
} from "../../shared/icons/ClockSearchAndUtilityIcons.jsx";
import {
  ChatEditIcon,
  BranchSplitIcon,
} from "../../shared/icons/EditChatAndExternalLinkIcons.jsx";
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
import {
  MagicWandIcon,
  PencilLineIcon,
} from "../../services/storage/ChatStorage.jsx";
import { ChatBubbleIcon } from "../../shared/icons/ChatBubbleIcon.jsx";
import { CoinsIcon } from "../../shared/icons/CoinsIcon.jsx";
import { StrokePath } from "../../shared/ui/StrokePath.jsx";
import { SvgIcon } from "../../shared/ui/SvgIcon.jsx";

export function createPricingSections() {
  return [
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
          icon: function ({
            className = "",
            width = "18px",
            height = "18px",
            ...rest
          }) {
            return (
              <SvgIcon
                className={className}
                width={width}
                height={height}
                viewBox="0 0 18 18"
                {...rest}
              >
                <g fill="currentColor">
                  <circle
                    cx="5"
                    cy="13"
                    fill="none"
                    r="2.25"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="13"
                    cy="5"
                    fill="none"
                    r="2.25"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="13"
                    cy="13"
                    fill="none"
                    r="2.25"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="5"
                    cy="5"
                    fill="none"
                    r="2.25"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                  />
                  <line
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    x1="6.5907"
                    x2="11.4095"
                    y1="11.4093"
                    y2="6.5905"
                  />
                </g>
              </SvgIcon>
            );
          },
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
          icon: function ({
            fill = "currentColor",
            secondaryfill,
            width = "1em",
            height = "1em",
            ...rest
          }) {
            secondaryfill = secondaryfill || fill;
            return (
              <SvgIcon
                height={height}
                width={width}
                viewBox="0 0 18 18"
                {...rest}
              >
                <g fill={fill}>
                  <path
                    d="M10.704 6.042L8.396 4.696C7.999 4.464 7.5 4.751 7.5 5.211V7.904C7.5 8.364 7.999 8.651 8.396 8.419L10.704 7.073C11.098 6.843 11.098 6.272 10.704 6.042Z"
                    fill={secondaryfill}
                    stroke="none"
                  />
                  <StrokePath d="M11.75 14.25H16.25" stroke={secondaryfill} />
                  <StrokePath d="M1.75 14.25H8.75" stroke={secondaryfill} />
                  <StrokePath
                    d="M13.75 5.25C13.554 5.25 13.365 5.278 13.182 5.321C12.855 3.299 11.115 1.75 9 1.75C6.885 1.75 5.145 3.299 4.818 5.321C4.635 5.278 4.446 5.25 4.25 5.25C2.869 5.25 1.75 6.369 1.75 7.75C1.75 9.131 2.869 10.25 4.25 10.25H13.75C15.131 10.25 16.25 9.131 16.25 7.75C16.25 6.369 15.131 5.25 13.75 5.25Z"
                    stroke={fill}
                  />
                  <StrokePath d="M8.75 16V12.5" stroke={secondaryfill} />
                </g>
              </SvgIcon>
            );
          },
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
          icons: [
            function ({
              className = "",
              width = "18px",
              height = "18px",
              ...rest
            }) {
              return (
                <SvgIcon
                  className={className}
                  width={width}
                  height={height}
                  viewBox="0 0 18 18"
                  {...rest}
                >
                  <g fill="currentColor">
                    <path
                      d="m9,4.5c-.4141,0-.75-.3359-.75-.75V1.25c0-.4141.3359-.75.75-.75s.75.3359.75.75v2.5c0,.4141-.3359.75-.75.75Z"
                      fill="currentColor"
                      strokeWidth="0"
                    />
                    <path
                      d="m16.75,7.5h-.25v-1.75c0-1.5166-1.2334-2.75-2.75-2.75H4.25c-1.5166,0-2.75,1.2334-2.75,2.75v1.75h-.25c-.4141,0-.75.3359-.75.75v2.5c0,.4141.3359.75.75.75h.25v1.75c0,1.5166,1.2334,2.75,2.75,2.75h9.5c1.5166,0,2.75-1.2334,2.75-2.75v-1.75h.25c.4141,0,.75-.3359.75-.75v-2.5c0-.4141-.3359-.75-.75-.75Zm-11.75,1.5c0-.552.448-1,1-1s1,.448,1,1-.448,1-1,1-1-.448-1-1Zm3.25,5.5h-1.75c-.2761,0-.5-.2239-.5-.5v-1c0-.2761.2239-.5.5-.5h1.75v2Zm3.25,0h-1.75v-2h1.75c.2761,0,.5.2239.5.5v1c0,.2761-.2239.5-.5.5Zm.5-4.5c-.552,0-1-.448-1-1s.448-1,1-1,1,.448,1,1-.448,1-1,1Z"
                      fill="currentColor"
                      strokeWidth="0"
                    />
                  </g>
                </SvgIcon>
              );
            },
            function ({
              className = "",
              width = "18px",
              height = "18px",
              ...rest
            }) {
              return (
                <SvgIcon
                  className={className}
                  width={width}
                  height={height}
                  viewBox="0 0 18 18"
                  {...rest}
                >
                  <g fill="currentColor">
                    <path
                      d="M9.75 2.25C9.75 1.83579 9.41421 1.5 9 1.5C8.58579 1.5 8.25 1.83579 8.25 2.25V5H9.75V2.25Z"
                      fill="currentColor"
                    />
                    <path
                      d="M2 10H1C0.585786 10 0.25 10.3358 0.25 10.75C0.25 11.1642 0.585786 11.5 1 11.5H2V10Z"
                      fill="currentColor"
                    />
                    <path
                      d="M16 11.5H17C17.4142 11.5 17.75 11.1642 17.75 10.75C17.75 10.3358 17.4142 10 17 10H16V11.5Z"
                      fill="currentColor"
                    />
                    <path
                      d="M9 3.25C9.897 3.25 10.625 2.5224 10.625 1.625C10.625 0.7276 9.897 0 9 0C8.103 0 7.375 0.7276 7.375 1.625C7.375 2.5224 8.103 3.25 9 3.25Z"
                      fill="currentColor"
                    />
                    <path
                      d="M1.5 7.25C1.5 5.73079 2.73079 4.5 4.25 4.5H13.75C15.2692 4.5 16.5 5.73079 16.5 7.25V14.25C16.5 15.7692 15.2692 17 13.75 17H4.25C2.73079 17 1.5 15.7692 1.5 14.25V7.25ZM7 10C7 10.552 6.552 11 6 11C5.448 11 5 10.552 5 10C5 9.448 5.448 9 6 9C6.552 9 7 9.448 7 10ZM12 11C12.552 11 13 10.552 13 10C13 9.448 12.552 9 12 9C11.448 9 11 9.448 11 10C11 10.552 11.448 11 12 11ZM10.1666 11.5H7.83331C7.51131 11.5 7.24991 11.7613 7.24991 12.0833C7.24991 13.0493 8.03391 13.8333 8.99991 13.8333C9.96591 13.8333 10.7499 13.0493 10.7499 12.0833C10.7499 11.7613 10.4886 11.5 10.1666 11.5Z"
                      fill="currentColor"
                      fillRule="evenodd"
                    />
                  </g>
                </SvgIcon>
              );
            },
            function ({
              className = "",
              width = "18px",
              height = "18px",
              ...rest
            }) {
              return (
                <SvgIcon
                  className={className}
                  width={width}
                  height={height}
                  viewBox="0 0 18 18"
                  {...rest}
                >
                  <g fill="currentColor">
                    <path
                      d="m9,4.5c-.4141,0-.75-.3359-.75-.75V1.5c0-.4141.3359-.75.75-.75s.75.3359.75.75v2.25c0,.4141-.3359.75-.75.75Z"
                      fill="currentColor"
                      strokeWidth="0"
                    />
                    <path
                      d="m16.5,7.5h-.0253c-.1331-2.501-2.1912-4.5-4.7247-4.5h-5.5c-2.5335,0-4.5917,1.999-4.7247,4.5h-.0253c-.6895,0-1.25.5605-1.25,1.25v1.5c0,.6895.5605,1.25,1.25,1.25h.0253c.1331,2.501,2.1912,4.5,4.7247,4.5h5.5c2.5335,0,4.5917-1.999,4.7247-4.5h.0253c.6895,0,1.25-.5605,1.25-1.25v-1.5c0-.6895-.5605-1.25-1.25-1.25Zm-10.75,3.5c-.6904,0-1.25-.5596-1.25-1.25s.5596-1.25,1.25-1.25,1.25.5596,1.25,1.25-.5596,1.25-1.25,1.25Zm4.75,3.5h-3c-.2761,0-.5-.2239-.5-.5v-.25c0-.6904.5596-1.25,1.25-1.25h1.5c.6904,0,1.25.5596,1.25,1.25v.25c0,.2761-.2239.5-.5.5Zm1.75-3.5c-.6904,0-1.25-.5596-1.25-1.25s.5596-1.25,1.25-1.25,1.25.5596,1.25,1.25-.5596,1.25-1.25,1.25Z"
                      fill="currentColor"
                      strokeWidth="0"
                    />
                  </g>
                </SvgIcon>
              );
            },
          ],
        },
        {
          icon: function ({
            className = "",
            width = "18px",
            height = "18px",
            ...rest
          }) {
            return (
              <SvgIcon
                className={className}
                width={width}
                height={height}
                viewBox="0 0 18 18"
                {...rest}
              >
                <g fill="currentColor">
                  <StrokePath d="M9.5 5.5C9.5 3.96 8.573 2.65005 7.25 2.06995V5.75H4.25V2.06995C2.927 2.65005 2 3.9599 2 5.5C2 7.0401 2.927 8.34995 4.25 8.93005V15.25C4.25 15.8 4.698 16.25 5.25 16.25H6.25C6.802 16.25 7.25 15.8 7.25 15.25V8.93005C8.573 8.34995 9.5 7.0401 9.5 5.5Z" />
                  <StrokePath d="M15.25 9.25V15.25C15.25 15.8 14.802 16.25 14.25 16.25H13.25C12.698 16.25 12.25 15.8 12.25 15.25V9.25" />
                  <StrokePath d="M11.25 9.25H16.25" />
                  <StrokePath d="M13.75 9.25V2.25" />
                  <path
                    d="M13.75 5.25L14.75 3.5L14.25 1.75H13.25L12.75 3.5L13.75 5.25Z"
                    fill="currentColor"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                  />
                </g>
              </SvgIcon>
            );
          },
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
          icon: function ({
            className = "",
            width = "18px",
            height = "18px",
            ...rest
          }) {
            return (
              <SvgIcon
                className={className}
                width={width}
                height={height}
                viewBox="0 0 18 18"
                {...rest}
              >
                <g fill="currentColor">
                  <circle cx="9" cy="12.25" fill="currentColor" r=".75" />
                  <circle cx="11.75" cy="12.25" fill="currentColor" r=".75" />
                  <circle cx="6.25" cy="12.25" fill="currentColor" r=".75" />
                  <path
                    d="M6.25,2h-1c-1.517,0-2.75,1.233-2.75,2.75v2.625c0,.482-.393,.875-.875,.875-.414,0-.75,.336-.75,.75s.336,.75,.75,.75c.482,0,.875,.393,.875,.875v2.625c0,1.517,1.233,2.75,2.75,2.75h1c.414,0,.75-.336,.75-.75s-.336-.75-.75-.75h-1c-.689,0-1.25-.561-1.25-1.25v-2.625c0-.628-.245-1.2-.645-1.625,.399-.425,.645-.997,.645-1.625v-2.625c0-.689,.561-1.25,1.25-1.25h1c.414,0,.75-.336,.75-.75s-.336-.75-.75-.75Z"
                    fill="currentColor"
                  />
                  <path
                    d="M16.375,8.25c-.482,0-.875-.393-.875-.875v-2.625c0-1.517-1.233-2.75-2.75-2.75h-1c-.414,0-.75,.336-.75,.75s.336,.75,.75,.75h1c.689,0,1.25,.561,1.25,1.25v2.625c0,.628,.245,1.2,.645,1.625-.399,.425-.645,.997-.645,1.625v2.625c0,.689-.561,1.25-1.25,1.25h-1c-.414,0-.75,.336-.75,.75s.336,.75,.75,.75h1c1.517,0,2.75-1.233,2.75-2.75v-2.625c0-.482,.393-.875,.875-.875,.414,0,.75-.336,.75-.75s-.336-.75-.75-.75Z"
                    fill="currentColor"
                  />
                </g>
              </SvgIcon>
            );
          },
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
          icon: function ({
            className = "",
            width = "18px",
            height = "18px",
            ...rest
          }) {
            return (
              <SvgIcon
                className={className}
                width={width}
                height={height}
                viewBox="0 0 18 18"
                {...rest}
              >
                <g fill="currentColor">
                  <StrokePath d="M4.372,11.06c1.914-3.398,2.933-4.274,3.491-4.099,.895,.279,.635,3.275,1.583,3.45,.699,.129,1.318-1.41,2.07-1.218,.607,.155,.57,1.249,1.258,1.461,.276,.085,.574,0,.853-.156" />
                  <rect
                    height="12.5"
                    width="14.5"
                    fill="none"
                    rx="2"
                    ry="2"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    x="1.75"
                    y="2.75"
                  />
                </g>
              </SvgIcon>
            );
          },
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
          icon: function ({
            className = "",
            width = "18px",
            height = "18px",
            ...rest
          }) {
            return (
              <SvgIcon
                className={className}
                width={width}
                height={height}
                viewBox="0 0 18 18"
                {...rest}
              >
                <g
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <rect
                    x="2.75"
                    y="2.75"
                    width="4.5"
                    height="4.5"
                    rx={1}
                    ry={1}
                  />
                  <circle cx={5} cy={13} r="2.5" />
                  <line x1={13} y1="10.5" x2={13} y2="15.5" />
                  <line x1="10.5" y1={13} x2="15.5" y2={13} />
                  <path d="M12.567,2.576l-2.266,3.924c-.192,.333,.048,.75,.433,.75h4.531c.385,0,.625-.417,.433-.75l-2.266-3.924c-.192-.333-.674-.333-.866,0Z" />
                </g>
              </SvgIcon>
            );
          },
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
          icon: function ({
            className = "",
            width = "18px",
            height = "18px",
            ...rest
          }) {
            return (
              <SvgIcon
                className={className}
                width={width}
                height={height}
                {...rest}
                viewBox="0 0 18 18"
                fill="none"
              >
                <g fill="currentColor">
                  <line
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    x1="10.75"
                    x2="15.75"
                    y1="9"
                    y2="9"
                  />
                  <line
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    x1="2.25"
                    x2="7.25"
                    y1="9"
                    y2="9"
                  />
                  <line
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    x1="15.75"
                    x2="5.75"
                    y1="3.75"
                    y2="3.75"
                  />
                  <line
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    x1="12.25"
                    x2="2.25"
                    y1="14.25"
                    y2="14.25"
                  />
                  <circle
                    cx="9"
                    cy="9"
                    fill="none"
                    r="1.75"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="4"
                    cy="3.75"
                    fill="none"
                    r="1.75"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="14"
                    cy="14.25"
                    fill="none"
                    r="1.75"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                  />
                </g>
              </SvgIcon>
            );
          },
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
          icon: function ({
            className = "",
            width = "18px",
            height = "18px",
            ...rest
          }) {
            return (
              <SvgIcon
                className={className}
                width={width}
                height={height}
                viewBox="0 0 18 18"
                {...rest}
              >
                <g fill="currentColor">
                  <StrokePath d="M9,4.25V1.75c4.004,0,7.25,3.246,7.25,7.25s-3.246,7.25-7.25,7.25S1.75,13.004,1.75,9c0-2.002,.811-3.815,2.123-5.127" />
                  <line
                    x1="9"
                    y1="9"
                    x2="5.75"
                    y2="5.75"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                  />
                </g>
              </SvgIcon>
            );
          },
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
          icon: function (items) {
            const fill = items.fill || "currentColor";
            const secondaryfill = items.secondaryfill || fill;
            const width = items.width || "1em";
            const height = items.height || "1em";
            return (
              <SvgIcon
                height={height}
                width={width}
                viewBox="0 0 18 18"
                {...items}
              >
                <g fill={fill}>
                  <rect
                    height="13.5"
                    width="5"
                    fill="none"
                    rx="1"
                    ry="1"
                    stroke={fill}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    transform="translate(-3.75 21.75) rotate(-90)"
                    x="6.5"
                    y="6"
                  />
                  <line
                    fill="none"
                    stroke={fill}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    x1="12.75"
                    x2="12.75"
                    y1="15.25"
                    y2="12.75"
                  />
                  <line
                    fill="none"
                    stroke={fill}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    x1="10.25"
                    x2="10.25"
                    y1="15.25"
                    y2="13.75"
                  />
                  <line
                    fill="none"
                    stroke={fill}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    x1="5.25"
                    x2="5.25"
                    y1="15.25"
                    y2="13.75"
                  />
                  <line
                    fill="none"
                    stroke={fill}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    x1="7.75"
                    x2="7.75"
                    y1="15.25"
                    y2="12.75"
                  />
                  <line
                    fill="none"
                    stroke={secondaryfill}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    x1="2.25"
                    x2="2.25"
                    y1="7.5"
                    y2="2.25"
                  />
                  <line
                    fill="none"
                    stroke={secondaryfill}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    x1="15.75"
                    x2="15.75"
                    y1="7.5"
                    y2="2.25"
                  />
                  <line
                    fill="none"
                    stroke={secondaryfill}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    x1="4.75"
                    x2="13.25"
                    y1="4.75"
                    y2="4.75"
                  />
                  <polyline
                    fill="none"
                    points="11.25 2.75 13.25 4.75 11.25 6.75"
                    stroke={secondaryfill}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                  />
                </g>
              </SvgIcon>
            );
          },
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
          icon: function (items) {
            const fill = items.fill || "currentColor";
            const secondaryfill = items.secondaryfill || fill;
            const width = items.width || "1em";
            const height = items.height || "1em";
            return (
              <SvgIcon
                height={height}
                width={width}
                viewBox="0 0 18 18"
                {...items}
              >
                <g fill={fill}>
                  <rect
                    height="12.5"
                    width="12.5"
                    fill="none"
                    rx="2"
                    ry="2"
                    stroke={fill}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    x="2.75"
                    y="2.75"
                  />
                  <line
                    fill="none"
                    stroke={secondaryfill}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    x1="5.75"
                    x2="12.25"
                    y1="12.25"
                    y2="5.75"
                  />
                </g>
              </SvgIcon>
            );
          },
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
          icon: function ({
            className = "",
            width = "18px",
            height = "18px",
            ...rest
          }) {
            return (
              <SvgIcon
                className={className}
                width={width}
                height={height}
                viewBox="0 0 18 18"
                {...rest}
              >
                <g fill="currentColor">
                  <line
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    x1="2.75"
                    x2="2.75"
                    y1="2.75"
                    y2="15.25"
                  />
                  <line
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    x1="15.25"
                    x2="15.25"
                    y1="4.75"
                    y2="15.25"
                  />
                  <line
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    x1="7"
                    x2="7"
                    y1="7.75"
                    y2="15.25"
                  />
                  <line
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    x1="11"
                    x2="11"
                    y1="11.75"
                    y2="15.25"
                  />
                </g>
              </SvgIcon>
            );
          },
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
          icon: ClockSearchAndUtilityIcons,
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
          icon: function ({
            className = "",
            width = "18px",
            height = "18px",
            ...rest
          }) {
            return (
              <SvgIcon
                className={className}
                width={width}
                height={height}
                viewBox="0 0 18 18"
                {...rest}
              >
                <g
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path d="M5.75,6.75V4c0-1.795,1.455-3.25,3.25-3.25h0c1.795,0,3.25,1.455,3.25,3.25v2.75" />
                  <rect
                    x="3.75"
                    y="6.75"
                    width="10.5"
                    height="6.5"
                    rx={1}
                    ry={1}
                  />
                  <circle
                    cx="2.25"
                    cy="16.75"
                    r="1.25"
                    fill="currentColor"
                    data-stroke="none"
                    stroke="none"
                  />
                  <circle
                    cx="6.75"
                    cy="16.75"
                    r="1.25"
                    fill="currentColor"
                    data-stroke="none"
                    stroke="none"
                  />
                  <circle
                    cx="11.25"
                    cy="16.75"
                    r="1.25"
                    fill="currentColor"
                    data-stroke="none"
                    stroke="none"
                  />
                  <circle
                    cx="15.75"
                    cy="16.75"
                    r="1.25"
                    fill="currentColor"
                    data-stroke="none"
                    stroke="none"
                  />
                  <line x1={9} y1="9.5" x2={9} y2="10.5" />
                </g>
              </SvgIcon>
            );
          },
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
}
