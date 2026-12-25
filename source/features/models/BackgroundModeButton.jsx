import { ClockSearchAndUtilityIcons } from "../../shared/icons/ClockSearchAndUtilityIcons.jsx";
import { ClockHistoryIcon } from "../../shared/icons/ClockHistoryIcon.jsx";
import { useNewBackgroundBadgeClosed } from "../settings/appearancePreferences.js";
import { i18n } from "@lingui/core";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { ComposerToggleButton } from "../../shared/ui/buttons/ComposerToggleButton.jsx";

export function BackgroundModeButton({
  enableBackgroundMode,
  setEnableBackgroundMode,
  onTrack,
}) {
  const [newBackgroundBadgeClosed, setNewBackgroundBadgeClosed] =
    useNewBackgroundBadgeClosed(false);
  return (
    <ComposerToggleButton
      onClick={() => {
        setEnableBackgroundMode(
          (previousEnableBackgroundMode) => !previousEnableBackgroundMode,
        );
        setNewBackgroundBadgeClosed(true);
        onTrack?.();
      }}
      data-element-id="toggle-thinking-button"
      variant={enableBackgroundMode ? "tinted" : "menu"}
      data-tooltip-content={
        enableBackgroundMode
          ? i18n._({
              id: "ouEPKC" /* Disable background mode */,
            })
          : i18n._({
              id: "s6PV49" /* Enable background mode */,
            })
      }
      data-tooltip-id="global"
      aria-pressed={!!enableBackgroundMode}
      aria-label={i18n._({
        id: "nP2rcq" /* Toggle background mode */,
      })}
    >
      <ScreenReaderText>
        {enableBackgroundMode
          ? i18n._({
              id: "ouEPKC" /* Disable background mode */,
            })
          : i18n._({
              id: "s6PV49" /* Enable background mode */,
            })}
      </ScreenReaderText>
      {enableBackgroundMode ? (
        <ClockHistoryIcon className={joinClassNames("w-5 h-5 flex-shrink-0")} />
      ) : (
        <ClockSearchAndUtilityIcons
          className={joinClassNames("w-5 h-5 flex-shrink-0")}
        />
      )}
    </ComposerToggleButton>
  );
}
