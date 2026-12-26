import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { CenteredActions } from "../../../shared/ui/CenteredActions.jsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";

export function EditMessageLabel(props) {
  return (
    <Stack
      layout="inline"
      align="center"
      justify="center"
      gap="1"
      textSize="xs"
      weight="normal"
      px="3"
      py="1"
      truncate
      fitWidth
      tone="white"
      fill="accent"
      className="rounded-ss-lg rounded-se-lg leading-4"
      {...props}
    />
  );
}

export function DropFilesHereCenteredActions(props) {
  return (
    <CenteredActions
      className="border-dashed border-2 border-gray-500"
      rounded="lg"
      padding="4"
      extraClassName="text-gray-500"
      weight="medium"
      gap="2"
      {...props}
    />
  );
}

export function ComposerHintRow(props) {
  return <CenteredRow wrapItems tone="captionGray" gap="2" px="4" pb="2" {...props} />;
}

export function ComposerFrame({ inert, editing, showFirstMsgTooltip, ...props }) {
  return (
    <div
      className={joinClassNames(
        "transition-colors rounded-xl pt-0 mb-4",
        inert ? "bg-gray-200 dark:bg-neutral-900" : "bg-slate-100 dark:bg-slate-950",
        editing ? "border border-blue-600 rounded-ss-none" : "",
        showFirstMsgTooltip ? "outline-2 outline-blue-500 outline" : "",
      )}
      {...props}
    />
  );
}
