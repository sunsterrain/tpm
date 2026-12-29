import { i18n } from "@lingui/core";
import { AppsIcon } from "../../shared/icons/AppsIcon.tsx";
import { ModelContextProtocolIcon } from "../../shared/icons/ModelContextProtocolIcon.tsx";
import { SparkleHexagonIcon } from "../../shared/icons/SparkleHexagonIcon.tsx";

/** Store pages of the plugin manager, titled in the current language. */
export const getPluginStoreTabs = () => [
  {
    id: "STORE",
    title: i18n._("Plugins"),
    icon: <AppsIcon className="w-4 h-4" />,
  },
  {
    id: "MCP_STORE",
    title: i18n._("MCPs"),
    icon: <ModelContextProtocolIcon className="w-4 h-4" />,
  },
  {
    id: "SKILL_STORE",
    title: i18n._("Skills"),
    icon: <SparkleHexagonIcon className="w-4 h-4" />,
  },
];
