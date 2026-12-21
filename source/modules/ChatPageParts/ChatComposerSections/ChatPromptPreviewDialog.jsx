import { AppDialog } from "../../Dialog.jsx";
import { i18n as CoreI18n } from "@lingui/core";
import { Stack } from "../../components/ui/Stack.jsx";
import { Button } from "../../components/ui/Button.jsx";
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
      <div className="mt-4 space-y-4">
        <div className="whitespace-pre-wrap break-words text-sm">
          {state10?.prompt || ""}
        </div>
        <Stack layout="row" align="center" justify="end" gap="2">
          <Button
            data-element-id="chat-prompt-preview-use-button"
            variant="solid"
            rounded="xl"
            weight="semibold"
            layout="inlineCenter"
            gap="1.5"
            transition="colors"
            scale="sm"
            padding="wide"
            align="center"
            antialiased
            outlineOffset
            className="py-2.5 sm:text-base leading-normal"
            onClick={() => {
              setFlag6(false);
              callback42(state10);
              setIsOpen6(false);
            }}
          >
            <Trans id="v5uSXR" />
          </Button>
          <Button
            data-element-id="chat-prompt-preview-close-button"
            onClick={() => {
              setIsOpen6(false);
            }}
            mutedWhenDisabled
            rounded="xl"
            weight="semibold"
            layout="inlineCenter"
            gap="1.5"
            transition="colors"
            scale="sm"
            padding="wide"
            align="center"
            antialiased
            outlineOffset
            className="focus-visible:outline-white bg-white text-slate-800 hover:bg-slate-200 active:bg-slate-300 py-2.5 sm:text-base leading-normal disabled:bg-gray-200"
          >
            <Trans id="yz7wBu" />
          </Button>
        </Stack>
      </div>
    </AppDialog>
  );
}
