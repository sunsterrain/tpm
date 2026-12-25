import { Button } from "../components/ui/Button.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";

export function WorkspaceExpandButton(props) {
  return (
    <Button
      transition="colors"
      cursor="default"
      noShrink
      noOutline
      {...props}
    />
  );
}

export function WorkspaceTabLabel(props) {
  return (
    <Text layout="center" noShrink nowrap fullWidth overflowHidden {...props} />
  );
}

export function NewChatRow(props) {
  return (
    <Row
      justify="start"
      grow
      overflow="xAuto"
      className="fade-right-edge scrollbar-hide sm:block"
      {...props}
    />
  );
}

export function NewChatSection(props) {
  return (
    <Stack
      layout="row"
      align="center"
      justify="start"
      gap="1"
      fullWidth
      fullHeight
      pe="5"
      {...props}
    />
  );
}

export function WorkspaceLogoButtonCompactButton(props) {
  return (
    <Button
      rounded="tenPx"
      layout="rowCenter"
      transition="colors"
      box="9"
      cursor="default"
      noShrink
      noOutline
      {...props}
    />
  );
}

export function WorkspaceLogoFrame(props) {
  return (
    <Text
      box="7"
      rounded="lg"
      overflowHidden
      shrinkNone
      className="group-hover:hidden"
      {...props}
    />
  );
}
