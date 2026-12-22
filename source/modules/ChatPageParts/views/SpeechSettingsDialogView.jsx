import { useChatRuntimeContext } from "../../chat/ChatRuntimeContext.jsx";
import { AppDialog } from "../../Dialog.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Trans } from "@lingui/react";
import { SpacedRule } from "../../components/common/SpacedRule.jsx";
import { SpeechVolumeSettings } from "../../audio/SpeechVolumeSettings.jsx";
import { isChatFeatureEnabled } from "../../ChatUtilities.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { PrimaryButtonLarge } from "../../components/common/PrimaryButtonLarge.jsx";
export function SpeechSettingsDialogView({ open, setOpen }) {
  let chatRuntimeContext = useChatRuntimeContext();
  return (
    <AppDialog
      data-element-id="speech-settings-dialog"
      wide={true}
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
      delayMount={true}
    >
      <Text as="h2" layout="center" scale="xl" weight="bold">
        <Trans id="CZer2q" />
      </Text>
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
        <PrimaryButtonLarge
          data-element-id="speech-settings-done-button"
          onClick={() => setOpen(false)}
          type="submit"
        >
          <span>
            <Trans id="DPfwMq" />
          </span>
        </PrimaryButtonLarge>
      </Stack>
    </AppDialog>
  );
}
