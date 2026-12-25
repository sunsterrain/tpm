import { ActionButton } from "../../shared/ui/ActionButton.jsx";
import { ShareOutlineIcon } from "../../shared/icons/ReactIconsMediumPack.js";

export function SettingsDataManageSharedLinksButton(props) {
  return (
    <ActionButton
      transition="colors"
      padding="mini"
      disabledCursor
      className="mt-2"
      {...props}
    />
  );
}

export function SettingsShareIcon(props) {
  return (
    <ShareOutlineIcon
      className="me-2 h-5 w-5 text-white/90 group-hover:text-white"
      {...props}
    />
  );
}
