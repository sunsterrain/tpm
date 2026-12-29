import { NewspaperIcon } from "../../shared/icons/NewspaperIcon.tsx";
import { ScrollIcon } from "../../shared/icons/ScrollIcon.tsx";
import { DocumentIcon } from "../../shared/icons/DocumentIcon.tsx";
import { DisconnectedPlugIcon } from "../../shared/icons/DisconnectedPlugIcon.tsx";
import { MagicWandIcon } from "../../shared/icons/MagicWandIcon.tsx";
import { ChipIcon } from "../providers/ChipIcon.tsx";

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
