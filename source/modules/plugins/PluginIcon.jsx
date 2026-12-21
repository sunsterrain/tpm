import { ModularGridIcon } from "../icons/ModularGridIcon.jsx";
import { HammerIcon } from "../icons/HammerIcon.jsx";
import { OpenPackageIcon } from "../icons/OpenPackageIcon.jsx";
import { BookIcon } from "../icons/BookIcon.jsx";
import { SparkleHexagonIcon } from "../icons/SparkleHexagonIcon.jsx";
import "react/jsx-runtime";
import { PaperclipIcon } from "../ChatStorage.jsx";
import { ATTACHMENT_CMD_TYPE } from "../state/ApplicationConstants.jsx";
import { MemoryCommandRuntimeApi as MemoryCommandRuntimeApiImport } from "../agents/MemoryCommandRuntime.jsx";
import { MEMORY_RUNTIME_ID } from "../agents/MemoryCommandRuntime.jsx";
import { isSkillPlugin, SKILL_RUNTIME_ID } from "../ChatUtilities.jsx";
import { ToolboxSection6 as ToolboxSection6Import } from "../Toolbox.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
MemoryCommandRuntimeApiImport;
var ToolboxSection6 = ToolboxSection6Import;
function PluginIcon({ plugin, size = "small", className }) {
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
      ) : plugin?.id === ToolboxSection6.f.id ? (
        <OpenPackageIcon className="w-full h-full" />
      ) : plugin?.mcpDetails?.generated ? (
        <HammerIcon className="w-7 h-7" />
      ) : (
        <ModularGridIcon className="w-4 h-4" />
      )}
    </div>
  );
}
export { PluginIcon };
