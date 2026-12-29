import { ComposerFrame } from "./ChatSpaceEndPartElements.tsx";
import { Button } from "../../../shared/ui/Button.tsx";
import { Box } from "../../../shared/ui/Box.tsx";
import {
  useWorkspaceOptions,
  useComposerDraft,
  useChatPanels,
} from "./context/composerContexts.ts";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Trans } from "@lingui/react";
import { PencilFilledIcon } from "../../../shared/icons/PencilFilledIcon.tsx";
import { CaretDownIcon } from "../../../shared/icons/libraryIcons.ts";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { Text } from "../../../shared/ui/Text.tsx";
import { InputRow } from "./InputRow.tsx";
import {
  ComposerHintRow,
  DropFilesHereCenteredActions,
  EditMessageLabel,
} from "./ChatSpaceEndPartElements.tsx";

function hasPromptVariables(contentText: any[]) {
  const draftText =
    typeof contentText == "string"
      ? contentText
      : Array.isArray(contentText)
        ? contentText.find((item) => item.type === "text")?.text
        : "";
  if (!draftText) return false;
  const match = draftText.match(/{{(.*?)}}/g);
  return !!match && !!(match.length > 1);
}

export function ChatSpaceEndPart() {
  const { chatFeatures, footerMessage, showFirstMsgTooltip, hasUsageLimits } =
    useWorkspaceOptions();
  const {
    draftContent,
    hasDraftContent,
    editingIndex,
    isDragActive,
    getRootProps,
    maxLength,
    messageCharacterLimit,
    inert,
  } = useComposerDraft();
  const { dialogs } = useChatPanels();

  return (
    <Box data-element-id="chat-space-end-part" pb="safe">
      {editingIndex > -1 ? (
        <EditMessageLabel data-element-id="edit-message-label">
          <span>
            <Trans id="QjH-ZX" /* Edit message */ />
          </span>
          <PencilFilledIcon size="3" noShrink />
        </EditMessageLabel>
      ) : null}
      <ComposerFrame
        {...getRootProps()}
        inert={inert}
        editing={editingIndex > -1}
        showFirstMsgTooltip={showFirstMsgTooltip}
      >
        {isDragActive ? (
          <DropFilesHereCenteredActions>
            <CaretDownIcon className="w-6 h-6 animate-bounce" />
            <span>
              <Trans id="jZbL7w" /* Drop files here... */ />
            </span>
          </DropFilesHereCenteredActions>
        ) : null}
        <Stack data-element-id="message-input" fullWidth>
          <InputRow />
        </Stack>
        {hasDraftContent && hasPromptVariables(draftContent) ? (
          <Stack textSize="xs" padding="2">
            {"💡"}{" "}
            <Trans id="PeRQRx" /* Press [Tab] to move to the next fill-in-the-blank position. */ />
          </Stack>
        ) : null}
      </ComposerFrame>
      {messageCharacterLimit ||
      footerMessage ||
      isChatFeatureEnabled("showUsageLimitsMessage", chatFeatures) ? (
        <ComposerHintRow>
          {hasDraftContent && messageCharacterLimit ? (
            <Stack textSize="xs" textAlign="center">
              ({draftContent?.length || 0}/{maxLength})
            </Stack>
          ) : null}
          {footerMessage ? (
            <Stack textSize="xs" textAlign="center">
              {footerMessage}
            </Stack>
          ) : isChatFeatureEnabled("showUsageLimitsMessage", chatFeatures) && hasUsageLimits ? (
            <Text scale="xs" layout="center">
              <Trans
                id="SaOL3y"
                /* The current chat may come with limits. <0>See details</0> */ components={{
                  0: (
                    <Button
                      data-element-id="chat-input-usage-limits-details-button"
                      onClick={() => {
                        dialogs.chatLimits.setOpen(true);
                      }}
                      weight="bold"
                      underline
                    />
                  ),
                }}
              />
            </Text>
          ) : null}
        </ComposerHintRow>
      ) : null}
    </Box>
  );
}
