import { Box } from "../../../shared/ui/Box.tsx";
import { CloseCircleIcon } from "../../../shared/icons/libraryIcons.ts";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function ChatPinnedMessageItem(props: StackProps) {
  return (
    <Box
      position="relative"
      rounded="md"
      my="4"
      cursor="pointer"
      fill="grayFaint"
      className="hover:first:[&>div]:bg-[unset] hover:bg-gray-100 dark:bg-zinc-800 dark:hover:bg-zinc-600"
      {...props}
    />
  );
}

export function UnpinMessageIcon(props: {}) {
  return (
    <CloseCircleIcon
      className="w-5 h-5 text-gray-400 hover:text-gray-600
                      dark:text-zinc-100 dark:hover:text-zinc-400
                    "
      {...props}
    />
  );
}
