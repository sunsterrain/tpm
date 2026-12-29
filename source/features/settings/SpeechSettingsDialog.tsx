import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.tsx";
import { Trans } from "@lingui/react";
import { SpacedRule } from "../../shared/ui/common/SpacedRule.tsx";
import { SpeechVolumeSettings } from "../speech/SpeechVolumeSettings.tsx";
import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";
import { Stack } from "../../shared/ui/Stack.tsx";
import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import type { Dispatch, SetStateAction } from "react";

export function SpeechSettingsDialog({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}) {
  const chatRuntimeContext = useChatRuntimeContext();
  return (
    <AppDialog
      data-element-id="speech-settings-dialog"
      size="lg"
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
      delayMount={true}
    >
      <DialogHeading weight="bold">
        <Trans id="CZer2q" /* Text-to-Speech */ />
      </DialogHeading>
      <SpacedRule />
      <SpeechVolumeSettings
        showOpenAI={
          !chatRuntimeContext.serverHostConfig?.managed ||
          isChatFeatureEnabled(
            "useOpenAITextToSpeech",
            chatRuntimeContext.serverHostConfig?.chatFeatures,
          )
        }
        showElevenLabs={
          !chatRuntimeContext.serverHostConfig?.managed ||
          isChatFeatureEnabled(
            "useElevenLabsTextToSpeech",
            chatRuntimeContext.serverHostConfig?.chatFeatures,
          )
        }
      />
      <Stack textAlign="center" mt="4">
        <ActionButton
          data-element-id="speech-settings-done-button"
          onClick={() => setOpen(false)}
          type="submit"
          gap="2"
          scale="base"
        >
          <span>
            <Trans id="DPfwMq" /* Done */ />
          </span>
        </ActionButton>
      </Stack>
    </AppDialog>
  );
}
