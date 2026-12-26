import { Box } from "../../shared/ui/Box.jsx";
import { ModularGridIcon } from "../../shared/icons/ModularGridIcon.jsx";
import { HammerIcon } from "../../shared/icons/HammerIcon.jsx";
import { OpenPackageIcon } from "../../shared/icons/OpenPackageIcon.jsx";
import { BookIcon } from "../../shared/icons/BookIcon.jsx";
import { SparkleHexagonIcon } from "../../shared/icons/SparkleHexagonIcon.jsx";
import { PaperclipIcon } from "../../shared/icons/PaperclipIcon.jsx";
import { ATTACHMENT_CMD_TYPE } from "../attachments/attachmentsPlugin.ts";
import { MEMORY_RUNTIME_ID } from "../agents/MemoryCommandRuntime.ts";
import { isSkillPlugin, SKILL_RUNTIME_ID } from "../agents/skills.ts";
import { TOOLBOX_PLUGIN } from "./Toolbox.ts";

function PluginIconImage({ plugin }) {
  if (plugin?.iconURL)
    return (
      <Box
        as="img"
        src={plugin.iconURL}
        fullWidth
        rounded="base"
        fullHeight
        fit="contain"
        invert={plugin.iconURL?.endsWith(".svg") ? "dark base" : undefined}
      />
    );
  if (plugin?.emoji) return <span>{plugin?.emoji}</span>;
  if (isSkillPlugin(plugin) || plugin?.id === SKILL_RUNTIME_ID)
    return <SparkleHexagonIcon size="full" />;
  if (plugin?.id === MEMORY_RUNTIME_ID) return <BookIcon size="full" />;
  if (plugin?.id === ATTACHMENT_CMD_TYPE) return <PaperclipIcon size="full" />;
  if (plugin?.id === TOOLBOX_PLUGIN.id) return <OpenPackageIcon className="w-full h-full" />;
  if (plugin?.mcpDetails?.generated) return <HammerIcon size="7" />;
  return <ModularGridIcon size="4" />;
}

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
        }[size] + " align-middle inline-flex items-center justify-center text-center"
      }
    >
      <PluginIconImage plugin={plugin} />
    </div>
  );
}
