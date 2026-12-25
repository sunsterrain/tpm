import { Box } from "./components/ui/Box.jsx";
import { DialogTitleText } from "./components/ui/DialogTitleText.jsx";
import { Stack } from "./components/ui/Stack.jsx";

export function DialogCenteringFrame(props) {
  return (
    <Stack
      edges="topStart"
      layout="row"
      align="center"
      justify="center"
      fullWidth
      position="absolute"
      textAlign="center"
      fill="grayMist"
      className="modal-handle h-6 cursor-move dark:bg-zinc-700"
      {...props}
    />
  );
}

export function PopUpModalTitleDialog(props) {
  return (
    <DialogTitleText
      tone="grayStrong"
      scale="lg"
      weight="medium"
      layout="center"
      leading="6"
      {...props}
    />
  );
}

export function DialogBodyText(props) {
  return (
    <Box
      textSize="sm"
      textAlign="start"
      className="text-gray-800 dark:text-white"
      {...props}
    />
  );
}

export function TransitionChildSection(props) {
  return (
    <Stack
      layout="row"
      justify="center"
      textAlign="center"
      pb="20"
      px="4"
      paddingSm="0"
      minScreen
      {...props}
    />
  );
}
