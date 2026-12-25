import {
  useWorkspaceOptions,
  useComposerDraft,
  useChatPanels,
} from "./context/composerContexts.js";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Trans } from "@lingui/react";
import { PencilFilledIcon } from "../../../shared/icons/PencilFilledIcon.jsx";
import { CaretDownIcon } from "../../../shared/icons/ReactIconsMediumPack.js";
import { isChatFeatureEnabled } from "../chatFeatures.js";
import { Text } from "../../../shared/ui/Text.jsx";
import { InputRow } from "./InputRow.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import {
  ComposerHintRow,
  DropFilesHereCenteredActions,
  EditMessageLabel,
} from "./ChatSpaceEndPartElements.jsx";

function hasPromptVariables(contentText) {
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
  const { setIsChatLimitsDialogOpen } = useChatPanels();

  return (
    <div data-element-id="chat-space-end-part" className="pb-safe">
      {editingIndex > -1 ? (
        <EditMessageLabel data-element-id="edit-message-label">
          <span>
            <Trans id="QjH-ZX" /* Edit message */ />
          </span>
          <PencilFilledIcon className="w-3 h-3 shrink-0" />
        </EditMessageLabel>
      ) : null}
      <div
        {...getRootProps()}
        className={joinClassNames(
          "transition-colors rounded-xl pt-0 mb-4",
          inert ? "bg-gray-200 dark:bg-neutral-900" : "bg-slate-100 dark:bg-slate-950",
          editingIndex > -1 ? "border border-blue-600 rounded-ss-none" : "",
          showFirstMsgTooltip ? "outline-2 outline-blue-500 outline" : "",
        )}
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
      </div>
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
                    <button
                      data-element-id="chat-input-usage-limits-details-button"
                      onClick={() => {
                        setIsChatLimitsDialogOpen(true);
                      }}
                      className="underline font-bold"
                    />
                  ),
                }}
              />
            </Text>
          ) : null}
        </ComposerHintRow>
      ) : null}
    </div>
  );
}
