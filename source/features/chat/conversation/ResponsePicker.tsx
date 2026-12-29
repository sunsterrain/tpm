import type { ComponentProps, Dispatch, SetStateAction } from "react";
import { Button } from "../../../shared/ui/Button.tsx";

import { Trans } from "@lingui/react";

import { ArrowRightFromFrameIcon } from "../../../shared/icons/ArrowRightFromFrameIcon.tsx";
import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.tsx";
import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.tsx";
import { ChevronRightIcon } from "../../../shared/icons/ChevronRightIcon.tsx";
import type { Message, ModelBranch } from "../../../shared/types";

function ResponsePickerIcon({
  primary,
  ...props
}: Omit<ComponentProps<"span">, "primary"> & { primary: boolean }) {
  return (
    <span
      className={`relative -ms-2 ${
        primary
          ? "outline outline-1 outline-green-500 rounded-full border border-white dark:border-gray-600"
          : ""
      }`}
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
    <Button
      className="inline-flex items-center justify-center gap-2 text-sm text-gray-500 font-medium hover:text-gray-700 dark:text-white/80 dark:hover:text-white/100 ps-2"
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
          <Trans id="Multi-model response" />
        </span>
      ) : (
        <span className="flex items-center justify-start ms-2">
          {responses.map((response) => (
            <ResponsePickerIcon
              primary={response.id === message.primaryResponseID}
              key={response.id}
            >
              {response.combined ? (
                <span className="flex items-center bg-gray-200 dark:bg-gray-700 h-4 w-4 rounded-full relative justify-center">
                  <ArrowRightFromFrameIcon className="w-3 h-3" />
                </span>
              ) : (
                <ModelAndProviderIcons
                  model={response.model}
                  size="extra-small"
                  defaultURL={modelInfoByResponse[response.id]?.iconUrl}
                />
              )}
            </ResponsePickerIcon>
          ))}
        </span>
      )}
      {showsAllResponses ? (
        <ChevronDownIcon className="w-4 h-4" />
      ) : (
        <ChevronRightIcon className="w-4 h-4" />
      )}
    </Button>
  );
}
