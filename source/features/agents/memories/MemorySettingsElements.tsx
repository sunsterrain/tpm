import { CenteredRow } from "../../../shared/ui/CenteredRow.tsx";
import { ChatbotIcon } from "../../../shared/icons/ChatbotIcon.tsx";
import { FolderFilledIcon } from "../../../shared/icons/FolderFilledIcon.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function GlobalMemoryPicture(props: StackProps) {
  return (
    <CenteredRow
      fullWidth
      noShrink
      rounded="xl"
      mt="4"
      px="2"
      mtSm="0"
      className="h-36 sm:w-[20rem] bg-blue-50/70 dark:bg-blue-500/10"
      {...props}
    />
  );
}

export function AgentMemoryIcon(props: ComponentProps<typeof ChatbotIcon>) {
  return (
    <ChatbotIcon className="h-6 w-6 shrink-0 text-purple-600 dark:text-purple-400" {...props} />
  );
}

export function AgentMemoryPicture(props: StackProps) {
  return (
    <CenteredRow
      fullWidth
      noShrink
      rounded="xl"
      mt="4"
      px="2"
      mtSm="0"
      className="h-36 sm:w-[20rem] bg-purple-50/70 dark:bg-purple-500/10"
      {...props}
    />
  );
}

export function ProjectMemoryIcon(props: ComponentProps<typeof FolderFilledIcon>) {
  return (
    <FolderFilledIcon className="h-6 w-6 shrink-0 text-amber-600 dark:text-amber-400" {...props} />
  );
}

export function ProjectMemoryPicture(props: StackProps) {
  return (
    <CenteredRow
      fullWidth
      noShrink
      rounded="xl"
      mt="4"
      px="2"
      mtSm="0"
      className="h-36 sm:w-[20rem] bg-amber-50/70 dark:bg-amber-500/10"
      {...props}
    />
  );
}
