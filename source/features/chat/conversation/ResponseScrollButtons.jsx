import { tooltip } from "../../../shared/ui/tooltip.ts";
import { ChevronLeftIcon } from "../../../shared/icons/ChevronLeftIcon.jsx";
import { ChevronRightIcon } from "../../../shared/icons/ChevronRightIcon.jsx";

import { useLingui } from "@lingui/react";

import { FloatingArrowButton } from "../ui/FloatingArrowButton.jsx";

import { ResponseScrollControls } from "./MultiResponseGroupElements.jsx";

/** The arrows left and right of the answers, to go to the previous or the next one. */
export function ResponseScrollButtons({ responses, activeResponseIndex, onShow }) {
  const { _: translate } = useLingui();
  const previousResponse = responses[activeResponseIndex - 1];
  const nextResponse = responses[activeResponseIndex + 1];
  return (
    <ResponseScrollControls>
      {previousResponse ? (
        <FloatingArrowButton
          data-element-id="multi-response-previous-button"
          onClick={() => onShow(previousResponse.id)}
          {...tooltip(
            translate({
              id: "mll8XW" /* Previous response */,
            }),
          )}
        >
          <ChevronLeftIcon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
        </FloatingArrowButton>
      ) : (
        <div />
      )}
      {nextResponse ? (
        <FloatingArrowButton
          data-element-id="multi-response-next-button"
          onClick={() => onShow(nextResponse.id)}
          {...tooltip(
            translate({
              id: "13MqoW" /* Next response */,
            }),
          )}
        >
          <ChevronRightIcon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
        </FloatingArrowButton>
      ) : (
        <div />
      )}
    </ResponseScrollControls>
  );
}
