import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

import { Button } from "../../../shared/ui/Button.tsx";

import {
  useWorkspaceOptions,
  useComposerDraft,
  useChatPanels,
} from "./context/composerContexts.ts";

import { Trans } from "@lingui/react";
import { PencilFilledIcon } from "../../../shared/icons/PencilFilledIcon.tsx";
import { CaretDownIcon } from "../../../shared/icons/libraryIcons.ts";
import { isChatFeatureEnabled } from "../chatFeatures.ts";

import { InputRow } from "./InputRow.tsx";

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
    <div data-element-id="chat-space-end-part" className="pb-safe">
      {editingIndex > -1 ? (
        <EditMessageLabel data-element-id="edit-message-label">
          <span>
            <Trans id="Edit message" />
          </span>
          <PencilFilledIcon className="w-3 h-3 shrink-0" />
        </EditMessageLabel>
      ) : null}
      <ComposerFrame
        {...getRootProps()}
        inert={inert}
        editing={editingIndex > -1}
        showFirstMsgTooltip={showFirstMsgTooltip}
      >
        {isDragActive ? (
          <div className="text-center flex items-center justify-center border-dashed border-2 border-gray-500 rounded-lg p-4 text-gray-500 font-medium gap-2">
            <CaretDownIcon className="w-6 h-6 animate-bounce" />
            <span>
              <Trans id="Drop files here..." />
            </span>
          </div>
        ) : null}
        <div data-element-id="message-input" className="w-full">
          <InputRow />
        </div>
        {hasDraftContent && hasPromptVariables(draftContent) ? (
          <div className="text-xs p-2">
            {"💡"} <Trans id="Press [Tab] to move to the next fill-in-the-blank position." />
          </div>
        ) : null}
      </ComposerFrame>
      {messageCharacterLimit ||
      footerMessage ||
      isChatFeatureEnabled("showUsageLimitsMessage", chatFeatures) ? (
        <div className="flex items-center justify-center flex-wrap text-gray-500 gap-2 px-4 pb-2">
          {hasDraftContent && messageCharacterLimit ? (
            <div className="text-xs text-center">
              ({draftContent?.length || 0}/{maxLength})
            </div>
          ) : null}
          {footerMessage ? (
            <div className="text-xs text-center">{footerMessage}</div>
          ) : isChatFeatureEnabled("showUsageLimitsMessage", chatFeatures) && hasUsageLimits ? (
            <span className="text-xs text-center">
              <Trans
                id="The current chat may come with limits. <0>See details</0>"
                components={{
                  0: (
                    <Button
                      data-element-id="chat-input-usage-limits-details-button"
                      onClick={() => {
                        dialogs.chatLimits.setOpen(true);
                      }}
                      className="font-bold underline"
                    />
                  ),
                }}
              />
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function EditMessageLabel(props: ComponentProps<"div">) {
  return (
    <div
      className="inline-flex items-center justify-center gap-1 text-xs font-normal px-3 py-1 truncate w-fit text-white bg-blue-600 rounded-ss-lg rounded-se-lg leading-4"
      {...props}
    />
  );
}

type ComposerFrameProps = Omit<
  ComponentProps<"div">,
  "inert" | "editing" | "showFirstMsgTooltip"
> & {
  inert: boolean;
  editing: boolean;
  showFirstMsgTooltip: boolean;
};

function ComposerFrame({ inert, editing, showFirstMsgTooltip, ...props }: ComposerFrameProps) {
  return (
    <div
      className={joinClassNames(
        "transition-colors rounded-xl pt-0 mb-4",
        inert ? "bg-gray-200 dark:bg-neutral-900" : "bg-slate-100 dark:bg-slate-950",
        editing ? "border border-blue-600 rounded-ss-none" : "",
        showFirstMsgTooltip ? "outline-2 outline-blue-500 outline" : "",
      )}
      {...props}
    />
  );
}
