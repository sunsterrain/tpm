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
