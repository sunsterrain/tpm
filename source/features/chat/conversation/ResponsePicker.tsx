import type { TextProps } from "../../../shared/ui/Text.tsx";
import { MultiResponseSelectModeButton } from "./MultiResponseGroupElements.tsx";
import { Trans } from "@lingui/react";
import { Text } from "../../../shared/ui/Text.tsx";
import { ResponseIconBadge } from "../ui/ResponseIconBadge.tsx";
import { ArrowRightFromFrameIcon } from "../../../shared/icons/ArrowRightFromFrameIcon.tsx";
import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.tsx";
import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.tsx";
import { ChevronRightIcon } from "../../../shared/icons/ChevronRightIcon.tsx";
import type { Message, ModelBranch } from "../../../shared/types";
import type { Dispatch, SetStateAction } from "react";

function ResponsePickerIcon({
  primary,
  ...props
}: Omit<TextProps, "primary"> & { primary: boolean }) {
  return (
    <Text
      position="relative"
      ms="-2"
      className={
        primary
          ? "outline outline-1 outline-green-500 rounded-full border border-white dark:border-gray-600"
          : ""
      }
      {...props}
    />
  );
}

interface ResponsePickerProps {
  showsAllResponses: boolean;
  setShowsAllResponses: Dispatch<SetStateAction<boolean>>;
  readOnly: boolean;
  primaryResponse: ModelBranch | undefined;
  message: Message;
  isLastMessageInThread: boolean | undefined;
  onSetPrimaryResponse?: (value: any) => void;
  responses: ModelBranch[];
  modelInfoByResponse: Record<string, any>;
}

export function ResponsePicker({
  showsAllResponses,
  setShowsAllResponses,
  readOnly,
  primaryResponse,
  message,
  isLastMessageInThread,
  onSetPrimaryResponse,
  responses,
  modelInfoByResponse,
}: ResponsePickerProps) {
  return (
    <MultiResponseSelectModeButton
      data-element-id="multi-response-select-mode-button"
      type="button"
      aria-expanded={showsAllResponses}
      onClick={() => {
        const willShowAllResponses = !showsAllResponses;
        setShowsAllResponses(willShowAllResponses);
        if (!readOnly) {
          if (willShowAllResponses || primaryResponse) {
            if (willShowAllResponses && message.primaryResponseID && isLastMessageInThread) {
              onSetPrimaryResponse!({
                messageUUID: message.uuid,
                responseID: null,
              });
            }
          } else {
            onSetPrimaryResponse!({
              messageUUID: message.uuid,
              responseID: responses[0].id,
            });
          }
        }
      }}
    >
      {showsAllResponses ? (
        <span>
          <Trans id="4naYOx" /* Multi-model response */ />
        </span>
      ) : (
        <Text layout="rowStart" ms="2">
          {responses.map((response) => (
            <ResponsePickerIcon
              primary={response.id === message.primaryResponseID}
              key={response.id}
            >
              {response.combined ? (
                <ResponseIconBadge box="4">
                  <ArrowRightFromFrameIcon size="3" />
                </ResponseIconBadge>
              ) : (
                <ModelAndProviderIcons
                  model={response.model}
                  size="extra-small"
                  defaultURL={modelInfoByResponse[response.id]?.iconUrl}
                />
              )}
            </ResponsePickerIcon>
          ))}
        </Text>
      )}
      {showsAllResponses ? <ChevronDownIcon size="4" /> : <ChevronRightIcon size="4" />}
    </MultiResponseSelectModeButton>
  );
}
