import { Box } from "../../../shared/ui/Box.tsx";
import { TextLinkButton } from "../../../shared/ui/TextLinkButton.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function PluginsEditorFillExampleSettingsTextLink(props: ButtonProps) {
  return <TextLinkButton className="ms-auto flex items-end mb-2" {...props} />;
}

export function AuthenticationSettingsGroup(props: StackProps) {
  return <Box line="slateGlass" ps="4" ms="1.5" sideLine="start" {...props} />;
}
