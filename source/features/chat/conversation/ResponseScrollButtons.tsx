import type { ComponentProps } from "react";

import { tooltip } from "../../../shared/ui/tooltip.ts";
import { ChevronLeftIcon } from "../../../shared/icons/ChevronLeftIcon.tsx";
import { ChevronRightIcon } from "../../../shared/icons/ChevronRightIcon.tsx";

import { useLingui } from "@lingui/react";

import { FloatingArrowButton } from "../ui/FloatingArrowButton.tsx";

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
          {...tooltip(translate("Previous response"))}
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
          {...tooltip(translate("Next response"))}
        >
          <ChevronRightIcon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
        </FloatingArrowButton>
      ) : (
        <div />
      )}
    </ResponseScrollControls>
  );
}

function ResponseScrollControls(props: ComponentProps<"div">) {
  return (
    <div
      className="hidden sm:flex items-center justify-between sticky mx-auto pointer-events-none max-w-full -mt-6 top-1/2 z-[5]"
      {...props}
    />
  );
}
