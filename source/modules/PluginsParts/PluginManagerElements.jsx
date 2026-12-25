import { Button } from "../components/ui/Button.jsx";
import { Column } from "../components/ui/Column.jsx";

export function PluginsManagerSkillSignInButton(props) {
  return (
    <Button
      rounded="lg"
      className="bg-white/95"
      padding="cozy"
      scale="sm"
      weight="semibold"
      extraClassName="text-red-700 hover:bg-white"
      {...props}
    />
  );
}

export function PluginManagerColumns(props) {
  return (
    <Column
      align="start"
      justify="start"
      gap="6"
      responsiveRow
      className="sm:flex-1 sm:min-h-0"
      {...props}
    />
  );
}
