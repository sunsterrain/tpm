import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { ShareOutlineIcon } from "../../shared/icons/libraryIcons.ts";
import type { ComponentProps } from "react";

export function SettingsDataManageSharedLinksButton(props: ComponentProps<typeof ActionButton>) {
  return (
    <ActionButton transition="colors" padding="mini" disabledCursor className="mt-2" {...props} />
  );
}

export function SettingsShareIcon(props: { "aria-hidden"?: boolean | "true" | "false" }) {
  return (
    <ShareOutlineIcon className="me-2 h-5 w-5 text-white/90 group-hover:text-white" {...props} />
  );
}
