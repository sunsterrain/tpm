import { tooltip } from "../../../shared/ui/tooltip.ts";
import { AddModelTile } from "./MultiResponseGroupElements.jsx";
import { Popover } from "@headlessui/react";
import { AddResponseTrigger } from "../ui/AddResponseTrigger.jsx";
import { PlusIcon } from "../../../shared/icons/PlusIcon.jsx";
import { AddResponseCard } from "../ui/AddResponseCard.jsx";
import { ModelSearchInput } from "../../models/ModelSearchInput.jsx";
import { ArrowRightFromFrameIcon } from "../../../shared/icons/ArrowRightFromFrameIcon.jsx";
import { FinalizeResponseSettings } from "../generation/FinalizeResponseSettings.jsx";
import { useLingui } from "@lingui/react";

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
}) {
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
                className="w-[300px]"
              >
                <ModelSearchInput
                  onSelected={(event) => {
                    const newResponse = onAddNewResponseClicked({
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
                className="sm:w-[360px]"
              >
                <FinalizeResponseSettings
                  availableModels={availableModels}
                  onSelected={({ model, finalizePrompt }) => {
                    const combinedResponse = onAddFinalizeResponseClicked({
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
