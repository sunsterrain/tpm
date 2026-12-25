import { Button } from "../../shared/ui/Button.jsx";
import { ConnectedSquaresIcon } from "../../shared/icons/ConnectedSquaresIcon.jsx";
import { Text } from "../../shared/ui/Text.jsx";

export function PresetIcon(props) {
  return (
    <ConnectedSquaresIcon
      className="w-6 h-6 p-0.5 flex-none text-slate-600 dark:text-slate-400"
      {...props}
    />
  );
}

export function PresetActiveMark(props) {
  return (
    <Text
      layout="row"
      box="5"
      tone="accent"
      justify="center"
      className="dark:text-blue-500"
      {...props}
    />
  );
}

export function PluginPresetEditButton(props) {
  return (
    <Button
      variant="faint"
      layout="rowCenter"
      box="8"
      rounded="lg"
      className="sm:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100 transition-opacity"
      {...props}
    />
  );
}
