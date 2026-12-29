import { InfoCircleIcon } from "../../../shared/icons/InfoCircleIcon.tsx";

import { Trans } from "@lingui/react";

interface PickResponseHintProps {
  responseCount: number;
  maxWidth: string | number;
}

/** Explains that one answer can be picked, or the chat continued with all of them. */
export function PickResponseHint({ responseCount, maxWidth }: PickResponseHintProps) {
  return (
    <div
      className="mx-auto z-[5]"
      style={{
        maxWidth,
      }}
    >
      <div className="text-xs pt-4 text-gray-500 px-2">
        <InfoCircleIcon className="inline w-4 h-4 me-1 text-green-500" />
        <Trans
          id="Pick a primary response or continue the chat in parallel with {0} models."
          values={{
            0: responseCount,
          }}
        />
      </div>
    </div>
  );
}
