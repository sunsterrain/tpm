import { useChatRuntimeContext } from "../../chat/ChatRuntimeContext.jsx";
import { AppDialog } from "../../Dialog.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Trans } from "@lingui/react";
import { SpeechVolumeSettings } from "../../audio/SpeechVolumeSettings.jsx";
import { isChatFeatureEnabled } from "../../ChatUtilities.jsx";
import { Button } from "../../components/ui/Button.jsx";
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
      <Text as="h2" scale="xl" weight="bold" layout="center">
        <Trans id="CZer2q" />
      </Text>
      <hr className="my-4" />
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
      <div className="text-center mt-4">
        <Button
          data-element-id="speech-settings-done-button"
          onClick={() => setOpen(false)}
          type="submit"
          variant="primary"
          rounded="md"
          weight="medium"
          layout="inlineRow"
          gap="2"
          focusRing
          scale="base"
          padding="md"
        >
          <span>
            <Trans id="DPfwMq" />
          </span>
        </Button>
      </div>
    </AppDialog>
  );
}
