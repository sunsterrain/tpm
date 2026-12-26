import { Button } from "../../../shared/ui/Button.jsx";
import { Box } from "../../../shared/ui/Box.jsx";
import { IconButton } from "../../../shared/ui/IconButton.jsx";

export function FolderSelectRootButton(props) {
  return (
    <IconButton
      className="hover:bg-gray-300 hover:dark:bg-gray-700 duration-300"
      rounded="md"
      align="start"
      {...props}
    />
  );
}

export function FolderSelectItem(props) {
  return (
    <Box
      position="relative"
      fill="white"
      className="sticky dark:bg-zinc-950"
      {...props}
    />
  );
}

export function FolderChoiceButton({ isDisabled, ...props }) {
  return (
    <Button
      rounded="md"
      fullWidth
      padding="y2"
      align="start"
      position="relative"
      pe="2"
      duration="300"
      className={
        isDisabled
          ? "opacity-50 cursor-not-allowed"
          : "hover:bg-black/10 dark:hover:bg-white/20 cursor-default"
      }
      {...props}
    />
  );
}
