import { ModularGridIcon } from "../../shared/icons/ModularGridIcon.jsx";
import { HammerIcon } from "../../shared/icons/HammerIcon.jsx";
import { OpenPackageIcon } from "../../shared/icons/OpenPackageIcon.jsx";
import { BookIcon } from "../../shared/icons/BookIcon.jsx";
import { SparkleHexagonIcon } from "../../shared/icons/SparkleHexagonIcon.jsx";
import { PaperclipIcon } from "../../services/storage/ChatStorage.jsx";
import { ATTACHMENT_CMD_TYPE } from "../../shared/constants/ApplicationConstants.js";
import { MEMORY_RUNTIME_ID } from "../agents/MemoryCommandRuntime.js";
import { isSkillPlugin, SKILL_RUNTIME_ID } from "../agents/skills.js";
import { TOOLBOX_PLUGIN } from "./Toolbox.js";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";

export function PluginIcon({ plugin, size = "small", className }) {
  return (
    <div
      className={
        {
          "extra-small": "w-[18px] h-[18px] text-sm",
          small: "w-4 h-4 text-base",
          regular: "w-6 h-6 text-xl",
          medium: "w-8 h-8 text-2xl",
          size6: "w-6 h-6 text-lg",
        }[size] +
        " align-middle inline-flex items-center justify-center text-center"
      }
    >
      {plugin?.iconURL ? (
        <img
          src={plugin.iconURL}
          className={joinClassNames(
            "w-full h-full rounded object-contain",
            plugin.iconURL?.endsWith(".svg") ? "dark:invert " : "",
          )}
        />
      ) : plugin?.emoji ? (
        <span>{plugin?.emoji}</span>
      ) : isSkillPlugin(plugin) || plugin?.id === SKILL_RUNTIME_ID ? (
        <SparkleHexagonIcon className="w-full h-full" />
      ) : plugin?.id === MEMORY_RUNTIME_ID ? (
        <BookIcon className="w-full h-full" />
      ) : plugin?.id === ATTACHMENT_CMD_TYPE ? (
        <PaperclipIcon className="w-full h-full" />
      ) : plugin?.id === TOOLBOX_PLUGIN.id ? (
        <OpenPackageIcon className="w-full h-full" />
      ) : plugin?.mcpDetails?.generated ? (
        <HammerIcon className="w-7 h-7" />
      ) : (
        <ModularGridIcon className="w-4 h-4" />
      )}
    </div>
  );
}
