import { i18n } from "@lingui/core";
import { AppsIcon } from "../../shared/icons/AppsIcon.jsx";
import { ModelContextProtocolIcon } from "../../shared/icons/ModelContextProtocolIcon.jsx";
import { SparkleHexagonIcon } from "../../shared/icons/SparkleHexagonIcon.jsx";

/** Store pages of the plugin manager, titled in the current language. */
export const getPluginStoreTabs = () => [
  {
    id: "STORE",
    title: i18n._({
      id: "ohUJJM" /* Plugins */,
    }),
    icon: <AppsIcon className="w-4 h-4" />,
  },
  {
    id: "MCP_STORE",
    title: i18n._({
      id: "-45XiS" /* MCPs */,
    }),
    icon: <ModelContextProtocolIcon className="w-4 h-4" />,
  },
  {
    id: "SKILL_STORE",
    title: i18n._({
      id: "PCSkw2" /* Skills */,
    }),
    icon: <SparkleHexagonIcon className="w-4 h-4" />,
  },
];
