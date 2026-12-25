import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.jsx";
import { Trans } from "@lingui/react";
import { SpacedRule } from "../../shared/ui/common/SpacedRule.jsx";
import { SpeechVolumeSettings } from "../speech/SpeechVolumeSettings.jsx";
import { isChatFeatureEnabled } from "../chat/chatFeatures.js";
import { Stack } from "../../shared/ui/Stack.jsx";
import { ActionButton } from "../../shared/ui/ActionButton.jsx";

export function SpeechSettingsDialog({ open, setOpen }) {
  const chatRuntimeContext = useChatRuntimeContext();
  return (
    <AppDialog
      data-element-id="speech-settings-dialog"
      wide={true}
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
