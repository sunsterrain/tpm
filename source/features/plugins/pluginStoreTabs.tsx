import { i18n } from "@lingui/core";
import { AppsIcon } from "../../shared/icons/AppsIcon.tsx";
import { ModelContextProtocolIcon } from "../../shared/icons/ModelContextProtocolIcon.tsx";
import { SparkleHexagonIcon } from "../../shared/icons/SparkleHexagonIcon.tsx";

/** Store pages of the plugin manager, titled in the current language. */
export const getPluginStoreTabs = () => [
  {
    id: "STORE",
    title: i18n._({
      id: "ohUJJM" /* Plugins */,
    }),
    icon: <AppsIcon size="4" />,
  },
  {
    id: "MCP_STORE",
    title: i18n._({
      id: "-45XiS" /* MCPs */,
    }),
    icon: <ModelContextProtocolIcon size="4" />,
  },
  {
    id: "SKILL_STORE",
    title: i18n._({
      id: "PCSkw2" /* Skills */,
    }),
    icon: <SparkleHexagonIcon size="4" />,
  },
];
