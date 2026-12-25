import { ClockSearchAndUtilityIcons } from "../icons/ClockSearchAndUtilityIcons.jsx";
import { ClockHistoryIcon } from "../icons/ClockHistoryIcon.jsx";
import { useNewBackgroundBadgeClosed } from "../ChatPage.jsx";
import { i18n } from "@lingui/core";
import { ScreenReaderText } from "../components/ui/ScreenReaderText.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import { Button } from "../components/ui/Button.jsx";
export function BackgroundModeButton({
  enableBackgroundMode,
  setEnableBackgroundMode,
  onTrack,
}) {
  const [newBackgroundBadgeClosed, setNewBackgroundBadgeClosed] =
    useNewBackgroundBadgeClosed(false);
  return (
    <Button
      onClick={() => {
        setEnableBackgroundMode(
          (previousEnableBackgroundMode) => !previousEnableBackgroundMode,
        );
        setNewBackgroundBadgeClosed(true);
        onTrack?.();
      }}
      data-element-id="toggle-thinking-button"
      layout="inlineCenter"
      mutedWhenDisabled
      box="9"
      rounded="lg"
      gap="1.5"
      position="relative"
      outlineColor="blue"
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
    </Button>
  );
}
