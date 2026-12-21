import { useChatRuntimeContext } from "../../chat/ChatRuntimeContext.jsx";
import { AppDialog } from "../../Dialog.jsx";
import { CenteredHeading } from "../../components/text/Headings.jsx";
import { Trans } from "@lingui/react";
import { SpeechVolumeSettings } from "../../audio/SpeechVolumeSettings.jsx";
import { isChatFeatureEnabled } from "../../ChatUtilities.jsx";
import { PrimaryButtonLarge } from "../../components/buttons/PrimaryButtons.jsx";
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
      <CenteredHeading>
        <Trans id="CZer2q" />
      </CenteredHeading>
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
        <PrimaryButtonLarge
          data-element-id="speech-settings-done-button"
          onClick={() => setOpen(false)}
          type="submit"
        >
          <span>
            <Trans id="DPfwMq" />
          </span>
        </PrimaryButtonLarge>
      </div>
    </AppDialog>
  );
}
