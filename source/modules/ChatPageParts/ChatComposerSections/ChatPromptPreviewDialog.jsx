import { AppDialog } from "../../Dialog.jsx";
import { i18n as CoreI18n } from "@lingui/core";
import { Stack } from "../../components/ui/Stack.jsx";
import { Trans } from "@lingui/react";
export function ChatPromptPreviewDialog({
  callback42,
  isOpen6,
  setFlag6,
  setIsOpen6,
  state10,
}) {
  return (
    <AppDialog
      data-element-id="chat-prompt-preview-dialog"
      open={isOpen6}
      setOpen={setIsOpen6}
      title={
        state10?.title ||
        CoreI18n._({
          id: "mryL0B",
        })
      }
      wide2={true}
      customZ="z-[80]"
      showCloseButton={false}
    >
      <Stack mt="4" space="4">
        <div className="whitespace-pre-wrap break-words text-sm">
          {state10?.prompt || ""}
        </div>
        <Stack layout="row" align="center" justify="end" gap="2">
          <button
            data-element-id="chat-prompt-preview-use-button"
            className="text-white bg-blue-600 hover:bg-blue-600/80 active:bg-blue-600/75 focus-visible:outline-blue-600 py-2.5 px-4 rounded-xl antialiased justify-center items-center gap-1.5 inline-flex text-center text-sm sm:text-base font-semibold leading-normal disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:text-neutral-500 focus-visible:outline-offset-2 transition-colors"
            onClick={() => {
              setFlag6(false);
              callback42(state10);
              setIsOpen6(false);
            }}
          >
            <Trans id="v5uSXR" />
          </button>
          <button
            data-element-id="chat-prompt-preview-close-button"
            onClick={() => {
              setIsOpen6(false);
            }}
            className="focus-visible:outline-white bg-white text-slate-800 hover:bg-slate-200 active:bg-slate-300 py-2.5 px-4 rounded-xl antialiased justify-center items-center gap-1.5 inline-flex text-center text-sm sm:text-base font-semibold leading-normal disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:text-neutral-500 focus-visible:outline-offset-2 transition-colors"
          >
            <Trans id="yz7wBu" />
          </button>
        </Stack>
      </Stack>
    </AppDialog>
  );
}
