import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { StackedCopyIcon } from "../../../shared/icons/ClockSearchAndUtilityIcons.jsx";
import { i18n } from "@lingui/core";
import { ScreenReaderText } from "../../../shared/ui/ScreenReaderText.jsx";
import { ComposerToggleButton } from "../../../shared/ui/buttons/ComposerToggleButton.jsx";

export function ToggleKbButton({ enableKB, setEnableKB, onTrack }) {
  return (
    <ComposerToggleButton
      onClick={() => {
        setEnableKB((previousEnableKB) => !previousEnableKB);
        onTrack?.();
      }}
      data-element-id="toggle-kb-button"
      variant={enableKB ? "tinted" : "menu"}
      data-tooltip-content={
        enableKB
          ? i18n._({
              id: "buY827" /* Disable Knowledge Base */,
            })
          : i18n._({
              id: "W5l4zQ" /* Enable Knowledge Base */,
            })
      }
      data-tooltip-id="global"
      role="switch"
      aria-checked={enableKB}
      aria-label={i18n._({
        id: "UF1S-C" /* Toggle Knowledge Base */,
      })}
    >
      <ScreenReaderText>
        {enableKB
          ? i18n._({
              id: "buY827" /* Disable Knowledge Base */,
            })
          : i18n._({
              id: "W5l4zQ" /* Enable Knowledge Base */,
            })}
      </ScreenReaderText>
      <StackedCopyIcon
        className={joinClassNames("w-5 h-5 flex-shrink-0")}
        aria-hidden="true"
      />
    </ComposerToggleButton>
  );
}
