import type { Model } from "../../../shared/types";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { AddModelTile } from "./MultiResponseGroupElements.tsx";
import { Popover } from "@headlessui/react";
import { AddResponseTrigger } from "../ui/AddResponseTrigger.tsx";
import { PlusIcon } from "../../../shared/icons/PlusIcon.tsx";
import { AddResponseCard } from "../ui/AddResponseCard.tsx";
import { ModelSearchInput } from "../../models/ModelSearchInput.tsx";
import { ArrowRightFromFrameIcon } from "../../../shared/icons/ArrowRightFromFrameIcon.tsx";
import { FinalizeResponseSettings } from "../generation/FinalizeResponseSettings.tsx";
import { useLingui } from "@lingui/react";
import type { Message } from "../../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface AddModelResponsePopoverProps {
  availableModels: Model[];
  onAddNewResponseClicked?: (value: {
    messageUUID: string;
    modelID: string | null | undefined;
  }) => any;
  message: Message;
  setActiveResponseID: Dispatch<SetStateAction<string | true>>;
  setLoading: Dispatch<SetStateAction<boolean>>;
  scrollToResponse: (highlightedResponseID: string) => void;
  setHighlightedResponseID: Dispatch<SetStateAction<string | null>>;
  hasCombinedResponse: boolean;
  onAddFinalizeResponseClicked?: (value: {
    messageUUID: string;
    modelID: string | null | undefined;
    finalizePrompt: any;
  }) => any;
  setShowsAllResponses: Dispatch<SetStateAction<boolean>>;
}

export function AddModelResponsePopover({
  availableModels,
  onAddNewResponseClicked,
  message,
  setActiveResponseID,
  setLoading,
  scrollToResponse,
  setHighlightedResponseID,
  hasCombinedResponse,
  onAddFinalizeResponseClicked,
  setShowsAllResponses,
}: AddModelResponsePopoverProps) {
  const { _: translate } = useLingui();
  return (
    <AddModelTile>
      {availableModels.length ? (
        <Popover className="relative">
          {({ open, close }) => (
            <>
              <AddResponseTrigger
                data-element-id="multi-response-add-model-button"
                {...tooltip(
                  translate({
                    id: "0eL7n8" /* Add a response from a new model */,
                  }),
                )}
                fill={open ? "grayDeep" : undefined}
                hoverFill={open ? undefined : "gray"}
              >
                <PlusIcon />
              </AddResponseTrigger>
              <AddResponseCard
                data-element-id="multi-response-add-model-panel"
                anchor="bottom"
                padding="2"
                w="300px"
              >
                <ModelSearchInput
                  onSelected={(event) => {
                    const newResponse = onAddNewResponseClicked!({
                      messageUUID: message.uuid,
                      modelID: event.id,
                    });
                    close();
                    setTimeout(() => {
                      setActiveResponseID(newResponse.id);
                      setLoading(true);
                      scrollToResponse(newResponse.id);
                      setHighlightedResponseID(newResponse.id);
                    }, 100);
                  }}
                  size="rounded-small"
                  setModel={() => {}}
                  allModels={availableModels}
                />
              </AddResponseCard>
            </>
          )}
        </Popover>
      ) : null}
      {hasCombinedResponse ? null : (
        <Popover className="relative">
          {({ close, open }) => (
            <>
              <AddResponseTrigger
                data-element-id="multi-response-add-finalize-button"
                {...tooltip(
                  translate({
                    id: "sXf8fi" /* Add a finalize response that combine all existing responses */,
                  }),
                )}
                fill={open ? "grayDeep" : undefined}
                hoverFill={open ? undefined : "gray"}
              >
                <ArrowRightFromFrameIcon />
              </AddResponseTrigger>
              <AddResponseCard
                data-element-id="multi-response-add-finalize-panel"
                anchor="bottom"
                padding="4"
                width="screen"
                wSm="360px"
              >
                <FinalizeResponseSettings
                  availableModels={availableModels}
                  onSelected={({ model, finalizePrompt }) => {
                    const combinedResponse = onAddFinalizeResponseClicked!({
                      messageUUID: message.uuid,
                      modelID: model.id,
                      finalizePrompt,
                    });
                    close();
                    setActiveResponseID(combinedResponse.id);
                    setShowsAllResponses(false);
                    setLoading(true);
                  }}
                />
              </AddResponseCard>
            </>
          )}
        </Popover>
      )}
    </AddModelTile>
  );
}
