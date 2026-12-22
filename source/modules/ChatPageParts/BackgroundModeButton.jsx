import { ClockSearchAndUtilityIcons } from "../icons/ClockSearchAndUtilityIcons.jsx";
import { ClockHistoryIcon } from "../icons/ClockHistoryIcon.jsx";
import { useNewBackgroundBadgeClosed, tW } from "../ChatPage.jsx";
import { i18n } from "@lingui/core";
import { ScreenReaderText } from "../components/ui/ScreenReaderText.jsx";
export function BackgroundModeButton({
  enableBackgroundMode,
  setEnableBackgroundMode,
  onTrack,
}) {
  let [newBackgroundBadgeClosed, setNewBackgroundBadgeClosed] =
    useNewBackgroundBadgeClosed(false);
  return (
    <button
      onClick={() => {
        setEnableBackgroundMode(
          (previousEnableBackgroundMode) => !previousEnableBackgroundMode,
        );
        setNewBackgroundBadgeClosed(true);
        onTrack?.();
      }}
      data-element-id="toggle-thinking-button"
      className={tW(
        "relative focus-visible:outline-blue-600 h-9 rounded-lg justify-center items-center gap-1.5 inline-flex disabled:text-neutral-400 dark:disabled:text-neutral-500",
        enableBackgroundMode
          ? "bg-blue-200 dark:bg-blue-800 text-blue-600 dark:text-blue-200 hover:bg-blue-300 active:bg-blue-400 hover:bg-blue-300/80 active:bg-blue-400/80 w-9"
          : "text-slate-900 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25 hover:bg-slate-900/20 active:bg-slate-900/25 w-9 ",
      )}
      data-tooltip-content={
        enableBackgroundMode
          ? i18n._({
              id: "ouEPKC",
            })
          : i18n._({
              id: "s6PV49",
            })
      }
      data-tooltip-id="global"
      aria-pressed={!!enableBackgroundMode}
      aria-label={i18n._({
        id: "nP2rcq",
      })}
    >
      <ScreenReaderText>
        {enableBackgroundMode
          ? i18n._({
              id: "ouEPKC",
            })
          : i18n._({
              id: "s6PV49",
            })}
      </ScreenReaderText>
      {enableBackgroundMode ? (
        <ClockHistoryIcon className={tW("w-5 h-5 flex-shrink-0")} />
      ) : (
        <ClockSearchAndUtilityIcons className={tW("w-5 h-5 flex-shrink-0")} />
      )}
    </button>
  );
}
