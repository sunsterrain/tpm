import { Button } from "../components/ui/Button.jsx";
import { IconButton } from "../components/ui/IconButton.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Text } from "../components/ui/Text.jsx";

export function UserPanelAvatarButton(props) {
  return (
    <IconButton
      rounded="xl"
      layout="inlineCenter"
      gap="1.5"
      padding="icon"
      box="square"
      cursor="default"
      fill="whiteGlassStrong"
      h="11"
      noOutline
      className="md:h-14 px-0.5 md:py-2 flex-col"
      {...props}
    />
  );
}

export function LogoutText(props) {
  return (
    <Text
      layout="row"
      box="10"
      tone="whiteFaint"
      rounded="full"
      transition="some"
      justify="center"
      cursor="default"
      hoverFill="whiteGlassPlain"
      className="hover:text-red-500"
      {...props}
    />
  );
}

export function ManageCloudSyncRow(props) {
  return (
    <SplitRow
      fullWidth
      tone="whiteSoft"
      rounded="md"
      extraClassName="bg-white/10"
      gap="0"
      {...props}
    />
  );
}

export function UserPanelBackupSyncButton(props) {
  return (
    <Button
      cursor="default"
      padding="md"
      grow
      align="start"
      hoverFill="white"
      transition="colors"
      rounded="md"
      layout="rowStart"
      gap="2"
      {...props}
    />
  );
}

export function QuickSyncSlot(props) {
  return <InlineRow gap="1" h="8" w="10" justify="center" {...props} />;
}
