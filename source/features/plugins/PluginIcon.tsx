import type { Plugin } from "../../shared/types";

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

/** The part of a plugin the icon is drawn from. */
type PluginIconSource =
  | {
      id?: string;
      iconURL?: string | null;
      emoji?: string | null;
      mcpDetails?: any;
      [key: string]: any;
    }
  | null
  | undefined;

function PluginIconImage({ plugin }: { plugin: PluginIconSource }) {
  if (plugin?.iconURL)
    return (
      <img
        src={plugin.iconURL}
        className={`w-full rounded h-full object-contain ${plugin.iconURL?.endsWith(".svg") ? "dark:invert" : ""}`}
      />
    );
  if (plugin?.emoji) return <span>{plugin?.emoji}</span>;
  if (isSkillPlugin(plugin) || plugin?.id === SKILL_RUNTIME_ID)
    return <SparkleHexagonIcon className="w-full h-full" />;
  if (plugin?.id === MEMORY_RUNTIME_ID) return <BookIcon className="w-full h-full" />;
  if (plugin?.id === ATTACHMENT_CMD_TYPE) return <PaperclipIcon className="w-full h-full" />;
  if (plugin?.id === TOOLBOX_PLUGIN.id) return <OpenPackageIcon className="w-full h-full" />;
  if (plugin?.mcpDetails?.generated) return <HammerIcon className="w-7 h-7" />;
  return <ModularGridIcon className="w-4 h-4" />;
}

interface PluginIconProps {
  plugin?: PluginIconSource;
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
