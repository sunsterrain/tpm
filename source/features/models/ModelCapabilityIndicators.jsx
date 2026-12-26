import { tooltip } from "../../shared/ui/tooltip.js";
import { PuzzleOffIcon } from "../../shared/icons/PuzzleOffIcon.jsx";
import { EyeOffSmallIcon } from "../../shared/icons/EyeOffSmallIcon.jsx";
import { useLingui } from "@lingui/react";
import { formatTokenCount } from "../../shared/utils/text.js";
import { Row } from "../../shared/ui/Row.jsx";
import { Text } from "../../shared/ui/Text.jsx";

export function ModelCapabilityIndicators({ modelInfo }) {
  const { _ } = useLingui();
  return (
    <Row justify="start" gap="2">
      {modelInfo.pluginSupported ? null : (
        <PuzzleOffIcon
          {...tooltip(
            _({
              id: "gfxEEw" /* Plugin not supported */,
            }),
          )}
          className="text-slate-400 w-[15px] h-[15px]"
        />
      )}
      {modelInfo.visionSupported ? null : (
        <EyeOffSmallIcon
          {...tooltip(
            _({
              id: "AUmn7e" /* Vision not supported */,
            }),
          )}
          className="text-slate-400 w-4 h-4"
        />
      )}
      <Row
        {...tooltip(
          _({
            id: "DsE_2T" /* {0} context length */,
            values: {
              0: formatTokenCount(modelInfo.contextLength),
            },
          }),
        )}
        tone="label"
        justify="start"
      >
        <Text scale="xs">{formatTokenCount(modelInfo.contextLength)}</Text>
      </Row>
    </Row>
  );
}
