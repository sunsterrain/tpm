import { tooltip } from "../../../shared/ui/tooltip.ts";
import { ChevronLeftIcon } from "../../../shared/icons/ChevronLeftIcon.tsx";
import { ChevronRightIcon } from "../../../shared/icons/ChevronRightIcon.tsx";

import { useLingui } from "@lingui/react";

import { FloatingArrowButton } from "../ui/FloatingArrowButton.tsx";

import { ResponseScrollControls } from "./MultiResponseGroupElements.tsx";
import type { ModelBranch } from "../../../shared/types";

interface ResponseScrollButtonsProps {
  responses: ModelBranch[];
  activeResponseIndex: number;
  onShow: (responseID: string) => void;
}

/** The arrows left and right of the answers, to go to the previous or the next one. */
export function ResponseScrollButtons({
  responses,
  activeResponseIndex,
  onShow,
}: ResponseScrollButtonsProps) {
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
          <ChevronLeftIcon size="5" tone="gray-600 | gray-300" />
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
          <ChevronRightIcon size="5" tone="gray-600 | gray-300" />
        </FloatingArrowButton>
      ) : (
        <div />
      )}
    </ResponseScrollControls>
  );
}
