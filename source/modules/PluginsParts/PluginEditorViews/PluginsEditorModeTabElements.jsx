import { Box } from "../../components/ui/Box.jsx";
import { TextLinkButton } from "../../components/ui/TextLinkButton.jsx";

export function PluginsEditorFillExampleSettingsTextLink(props) {
  return <TextLinkButton className="ms-auto flex items-end mb-2" {...props} />;
}

export function AuthenticationSettingsGroup(props) {
  return <Box line="slateGlass" ps="4" ms="1.5" sideLine="start" {...props} />;
}
