import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Box } from "../../../shared/ui/Box.jsx";
import { Button } from "../../../shared/ui/Button.jsx";
import { IconButton } from "../../../shared/ui/IconButton.jsx";
import { InfoCircleIcon } from "../../../shared/icons/InfoCircleIcon.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Text } from "../../../shared/ui/Text.jsx";

export function MultiResponseSelectModeButton(props) {
  return (
    <Button
      layout="inlineCenter"
      gap="2"
      scale="sm"
      tone="captionGray"
      weight="medium"
      extraClassName="hover:text-gray-700 dark:text-white/80 dark:hover:text-white/100 ps-2"
      {...props}
    />
  );
}

export function StickyResponseTabs(props) {
  return (
    <Box
      position="sticky"
      mx="auto"
      insetTo="top"
      className="z-[5]"
      {...props}
    />
  );
}

export function ResponseTabList(props) {
  return (
    <Stack
      layout="wrap"
      fill="main"
      align="center"
      justify="start"
      gap="1"
      px="2"
      gapSm="2"
      fitWidth
      maxWidth="full"
      className="-ms-2 sm:rounded-b-xl sm:flex-wrap"
      {...props}
    />
  );
}

export function MultiResponseTab({ selected, ...props }) {
  return (
    <IconButton
      layout="rowStart"
      gap="2"
      transition="colors"
      padding="icon"
      wrap="nowrap"
      className={joinClassNames(
        "sm:p-2 border-b-2",
        selected
          ? "border-blue-500"
          : "border-transparent hover:border-blue-300",
      )}
      {...props}
    />
  );
}

export function UnreadResponseDot(props) {
  return (
    <Text
      edges="bottomEnd"
      box="2"
      rounded="full"
      position="absolute"
      fill="green"
      pulse
      {...props}
    />
  );
}

export function AddModelTile(props) {
  return (
    <Stack
      line="grayStrong"
      layout="row"
      align="center"
      justify="center"
      gap="4"
      ps="4"
      sideLine="start"
      {...props}
    />
  );
}

export function InfoCircleIconSection(props) {
  return <Stack textSize="xs" pt="4" tone="captionGray" px="2" {...props} />;
}

export function MultiResponseInfoIcon(props) {
  return (
    <InfoCircleIcon className="inline w-4 h-4 me-1 text-green-500" {...props} />
  );
}

export function ResponseScrollControls(props) {
  return (
    <Box
      from="smallFlex"
      align="center"
      justify="between"
      position="sticky"
      mx="auto"
      clickThrough
      maxWidth="full"
      className="-mt-6 top-1/2 z-[5]"
      {...props}
    />
  );
}

export function ResponseColumns(props) {
  return (
    <Stack
      layout="block"
      className="sm:flex"
      align="stretch"
      justify="start"
      gap="4"
      py="4"
      px="2"
      pxSm="4"
      pb="20"
      overflow="xAuto"
      extraClassName="no-scrollbar"
      {...props}
    />
  );
}

export function GroupErrorText(props) {
  return (
    <Stack
      tone="error"
      textSize="sm"
      weight="medium"
      mt="4"
      mx="auto"
      {...props}
    />
  );
}
