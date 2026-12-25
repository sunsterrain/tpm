import { MultiResponseSelectModeButton } from "./MultiResponseGroupElements.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../../../shared/ui/Text.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { ResponseIconBadge } from "../ui/ResponseIconBadge.jsx";
import { ArrowRightFromFrameIcon } from "../../../shared/icons/ArrowRightFromFrameIcon.jsx";
import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.jsx";
import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.jsx";
import { ChevronRightIcon } from "../../../shared/icons/ChevronRightIcon.jsx";

export function ResponsePicker({
  hasSearchMatchedResponseID,
  setHasSearchMatchedResponseID,
  readOnly,
  found,
  message,
  isLastMessageInThread,
  onSetPrimaryResponse,
  responses,
  modelInfoByResponse,
}) {
  return (
    <MultiResponseSelectModeButton
      data-element-id="multi-response-select-mode-button"
      type="button"
      aria-expanded={hasSearchMatchedResponseID}
      onClick={() => {
        const hasNoSearchMatchedResponseID = !hasSearchMatchedResponseID;
        setHasSearchMatchedResponseID(hasNoSearchMatchedResponseID);
        if (!readOnly) {
          if (hasNoSearchMatchedResponseID || found) {
            if (
              hasNoSearchMatchedResponseID &&
              message.primaryResponseID &&
              isLastMessageInThread
            ) {
              onSetPrimaryResponse({
                messageUUID: message.uuid,
                responseID: null,
              });
            }
          } else {
            onSetPrimaryResponse({
              messageUUID: message.uuid,
              responseID: responses[0].id,
            });
          }
        }
      }}
    >
      {hasSearchMatchedResponseID ? (
        <span>
          <Trans id="4naYOx" /* Multi-model response */ />
        </span>
      ) : (
        <Text layout="rowStart" ms="2">
          {responses.map((item) => (
            <Text
              position="relative"
              className={joinClassNames(
                "-ms-2",
                item.id === message.primaryResponseID
                  ? "outline outline-1 outline-green-500 rounded-full border border-white dark:border-gray-600"
                  : "",
              )}
              key={item.id}
            >
              {item.combined ? (
                <ResponseIconBadge box="4">
                  <ArrowRightFromFrameIcon className="w-3 h-3" />
                </ResponseIconBadge>
              ) : (
                <ModelAndProviderIcons
                  model={item.model}
                  size="extra-small"
                  defaultURL={modelInfoByResponse[item.id]?.iconUrl}
                />
              )}
            </Text>
          ))}
        </Text>
      )}
      {hasSearchMatchedResponseID ? (
        <ChevronDownIcon className="w-4 h-4" />
      ) : (
        <ChevronRightIcon className="w-4 h-4" />
      )}
    </MultiResponseSelectModeButton>
  );
}
