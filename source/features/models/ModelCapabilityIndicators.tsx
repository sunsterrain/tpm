import { tooltip } from "../../shared/ui/tooltip.ts";
import { PuzzleOffIcon } from "../../shared/icons/PuzzleOffIcon.tsx";
import { EyeOffSmallIcon } from "../../shared/icons/EyeOffSmallIcon.tsx";
import { useLingui } from "@lingui/react";
import { formatTokenCount } from "../../shared/utils/text.ts";

import type { Model } from "../../shared/types";

export function ModelCapabilityIndicators({ modelInfo }: { modelInfo: Model }) {
  const { _: translate } = useLingui();
  return (
    <div className="flex items-center justify-start gap-2">
      {modelInfo.pluginSupported ? null : (
        <PuzzleOffIcon
          {...tooltip(translate("Plugin not supported"))}
          className="text-slate-400 w-[15px] h-[15px]"
        />
      )}
      {modelInfo.visionSupported ? null : (
        <EyeOffSmallIcon
          {...tooltip(translate("Vision not supported"))}
          className="text-slate-400 w-4 h-4"
        />
      )}
      <div
        {...tooltip(
          translate("{0} context length", {
            0: formatTokenCount(modelInfo.contextLength),
          }),
        )}
        className="flex items-center text-slate-700 dark:text-slate-300 justify-start"
      >
        <span className="text-xs">{formatTokenCount(modelInfo.contextLength)}</span>
      </div>
    </div>
  );
}
