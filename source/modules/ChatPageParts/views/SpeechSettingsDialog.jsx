import { useChatRuntimeContext } from "../../chat/ChatRuntimeContext.jsx";
import { AppDialog } from "../../Dialog.jsx";
import { DialogHeading } from "../../components/ui/DialogHeading.jsx";
import { Trans } from "@lingui/react";
import { SpacedRule } from "../../components/common/SpacedRule.jsx";
import { SpeechVolumeSettings } from "../../audio/SpeechVolumeSettings.jsx";
import { isChatFeatureEnabled } from "../../ChatUtilities.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { ActionButton } from "../../components/ui/ActionButton.jsx";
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
