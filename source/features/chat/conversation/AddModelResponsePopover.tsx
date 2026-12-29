import type { ComponentProps, Dispatch, SetStateAction } from "react";

import type { Model, Message } from "../../../shared/types";
import { tooltip } from "../../../shared/ui/tooltip.ts";

import { Popover } from "@headlessui/react";
import { AddResponseTrigger } from "../ui/AddResponseTrigger.tsx";
import { PlusIcon } from "../../../shared/icons/PlusIcon.tsx";
import { AddResponseCard } from "../ui/AddResponseCard.tsx";
import { ModelSearchInput } from "../../models/ModelSearchInput.tsx";
import { ArrowRightFromFrameIcon } from "../../../shared/icons/ArrowRightFromFrameIcon.tsx";
import { FinalizeResponseSettings } from "../generation/FinalizeResponseSettings.tsx";
import { useLingui } from "@lingui/react";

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
                {...tooltip(translate("Add a response from a new model"))}
                className={`${open ? "bg-gray-200 dark:bg-gray-600" : ""} ${open ? "" : "hover:bg-gray-100 dark:hover:bg-gray-700"}`}
              >
                <PlusIcon />
              </AddResponseTrigger>
              <AddResponseCard
                data-element-id="multi-response-add-model-panel"
                anchor="bottom"
                className="p-2 w-[300px]"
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
                  translate("Add a finalize response that combine all existing responses"),
                )}
                className={`${open ? "bg-gray-200 dark:bg-gray-600" : ""} ${open ? "" : "hover:bg-gray-100 dark:hover:bg-gray-700"}`}
              >
                <ArrowRightFromFrameIcon />
              </AddResponseTrigger>
              <AddResponseCard
                data-element-id="multi-response-add-finalize-panel"
                anchor="bottom"
                className="p-4 w-[calc(100vw-2rem)] sm:w-[360px]"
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

function AddModelTile(props: ComponentProps<"div">) {
  return (
    <div
      className="border-gray-300 dark:border-gray-600 flex items-center justify-center gap-4 ps-4 border-s"
      {...props}
    />
  );
}
