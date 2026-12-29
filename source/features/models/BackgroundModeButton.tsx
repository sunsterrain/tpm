import { tooltip } from "../../shared/ui/tooltip.ts";
import { ClockDottedIcon } from "../../shared/icons/ClockDottedIcon.tsx";
import { ClockHistoryIcon } from "../../shared/icons/ClockHistoryIcon.tsx";
import { useNewBackgroundBadgeClosed } from "../settings/appearancePreferences.ts";
import { i18n } from "@lingui/core";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.tsx";
import { ComposerToggleButton } from "../../shared/ui/buttons/ComposerToggleButton.tsx";

interface BackgroundModeButtonProps {
  enableBackgroundMode: boolean;
  setEnableBackgroundMode: (value: (previousEnableBackgroundMode: boolean) => boolean) => void;
  onTrack: () => void;
}

export function BackgroundModeButton({
  enableBackgroundMode,
  setEnableBackgroundMode,
  onTrack,
}: BackgroundModeButtonProps) {
  const [newBackgroundBadgeClosed, setNewBackgroundBadgeClosed] =
    useNewBackgroundBadgeClosed(false);
  return (
    <ComposerToggleButton
      onClick={() => {
        setEnableBackgroundMode((previousEnableBackgroundMode) => !previousEnableBackgroundMode);
        setNewBackgroundBadgeClosed(true);
        onTrack?.();
      }}
      data-element-id="toggle-thinking-button"
      variant={enableBackgroundMode ? "tinted" : "menu"}
      {...tooltip(
        enableBackgroundMode
          ? i18n._({
              id: "ouEPKC" /* Disable background mode */,
            })
          : i18n._({
              id: "s6PV49" /* Enable background mode */,
            }),
      )}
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
        <ClockHistoryIcon size="5" shrinkNone />
      ) : (
        <ClockDottedIcon size="5" shrinkNone />
      )}
    </ComposerToggleButton>
  );
}
