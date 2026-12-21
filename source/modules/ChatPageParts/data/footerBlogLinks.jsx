import { NewspaperIcon } from "../icons/NewspaperIcon.jsx";
import { ScrollIcon } from "../../icons/ScrollIcon.jsx";
import { DocumentIcon } from "../../icons/DocumentIcon.jsx";
import { DisconnectedPlugIcon } from "../../icons/DisconnectedPlugIcon.jsx";
import { MagicWandIcon } from "../../ChatStorage.jsx";
import { ChipIcon } from "../../providers/ModelAndProviderIcons.jsx";
export let footerBlogLinks = [
  {
    name: "Blog",
    nameMsg: {
      id: "astDB-",
    },
    link: "/blog",
    icon: NewspaperIcon,
  },
  {
    name: "Changelog",
    nameMsg: {
      id: "CWe7wB",
    },
    link: "https://typingmind.com/changelog",
    newTab: true,
    icon: ScrollIcon,
  },
  {
    name: "Documents",
    nameMsg: {
      id: "E_muDO",
    },
    link: "https://docs.typingmind.com/",
    icon: DocumentIcon,
  },
  {
    name: "MCP Directory",
    nameMsg: {
      id: "9ipU48",
    },
    link: "/mcp",
    icon: DisconnectedPlugIcon,
  },
  {
    name: "Skills Directory",
    nameMsg: {
      id: "8RFK9d",
    },
    link: "/skills",
    icon: MagicWandIcon,
  },
  {
    name: "Self-Hosted AI Models",
    nameMsg: {
      id: "WGghZo",
    },
    link: "/self-hosted-ai",
    icon: ChipIcon,
  },
];
