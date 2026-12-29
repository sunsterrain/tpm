import type { Plugin } from "../../shared/types";
import { Box } from "../../shared/ui/Box.tsx";
import { ModularGridIcon } from "../../shared/icons/ModularGridIcon.tsx";
import { HammerIcon } from "../../shared/icons/HammerIcon.tsx";
import { OpenPackageIcon } from "../../shared/icons/OpenPackageIcon.tsx";
import { BookIcon } from "../../shared/icons/BookIcon.tsx";
import { SparkleHexagonIcon } from "../../shared/icons/SparkleHexagonIcon.tsx";
import { PaperclipIcon } from "../../shared/icons/PaperclipIcon.tsx";
import { ATTACHMENT_CMD_TYPE } from "../attachments/attachmentsPlugin.ts";
import { MEMORY_RUNTIME_ID } from "../agents/MemoryCommandRuntime.ts";
import { isSkillPlugin, SKILL_RUNTIME_ID } from "../agents/skills.ts";
import { TOOLBOX_PLUGIN } from "./Toolbox.ts";

function PluginIconImage({ plugin }: { plugin: Plugin }) {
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

interface PluginIconProps {
  plugin?: any;
  size?: "extra-small" | "medium" | "regular" | "size6" | "small";
  className?: string;
}

export function PluginIcon({ plugin, size = "small", className }: PluginIconProps) {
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
