import { NewspaperIcon } from "../../shared/icons/NewspaperIcon.jsx";
import { ScrollIcon } from "../../shared/icons/ScrollIcon.jsx";
import { DocumentIcon } from "../../shared/icons/DocumentIcon.jsx";
import { DisconnectedPlugIcon } from "../../shared/icons/DisconnectedPlugIcon.jsx";
import { MagicWandIcon } from "../../services/storage/ChatStorage.jsx";
import { ChipIcon } from "../providers/ChipIcon.jsx";

export const footerBlogLinks = [
  {
    name: "Blog",
    nameMsg: {
      id: "astDB-" /* Blog */,
    },
    link: "/blog",
    icon: NewspaperIcon,
  },
  {
    name: "Changelog",
    nameMsg: {
      id: "CWe7wB" /* Changelog */,
    },
    link: "https://typingmind.com/changelog",
    newTab: true,
    icon: ScrollIcon,
  },
  {
    name: "Documents",
    nameMsg: {
      id: "E_muDO" /* Documents */,
    },
    link: "https://docs.typingmind.com/",
    icon: DocumentIcon,
  },
  {
    name: "MCP Directory",
    nameMsg: {
      id: "9ipU48" /* MCP Directory */,
    },
    link: "/mcp",
    icon: DisconnectedPlugIcon,
  },
  {
    name: "Skills Directory",
    nameMsg: {
      id: "8RFK9d" /* Skills Directory */,
    },
    link: "/skills",
    icon: MagicWandIcon,
  },
  {
    name: "Self-Hosted AI Models",
    nameMsg: {
      id: "WGghZo" /* Self-Hosted AI Models */,
    },
    link: "/self-hosted-ai",
    icon: ChipIcon,
  },
];
