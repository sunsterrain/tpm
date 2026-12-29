import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";

import { Trans } from "@lingui/react";
import { SpacedRule } from "../../shared/ui/common/SpacedRule.tsx";
import { SpeechVolumeSettings } from "../speech/SpeechVolumeSettings.tsx";
import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";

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
      <h2 className="text-center text-xl font-bold">
        <Trans id="Text-to-Speech" />
      </h2>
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
      <div className="text-center mt-4">
        <ActionButton
          data-element-id="speech-settings-done-button"
          onClick={() => setOpen(false)}
          type="submit"
          className="gap-2"
          scale="base"
        >
          <span>
            <Trans id="Done" />
          </span>
        </ActionButton>
      </div>
    </AppDialog>
  );
}
