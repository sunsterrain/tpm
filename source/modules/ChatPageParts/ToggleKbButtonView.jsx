import { joinClassNames3 } from "../ChatPage.jsx";
import { StackedCopyIcon } from "../icons/ClockSearchAndUtilityIcons.jsx";
import { i18n } from "@lingui/core";
import { ScreenReaderOnly } from "../components/text/Text.jsx";
export function ToggleKbButtonView({ enableKB, setEnableKB, onTrack }) {
  return (
    <button
      onClick={() => {
        setEnableKB((previousEnableKB) => !previousEnableKB);
        onTrack?.();
      }}
      data-element-id="toggle-kb-button"
      className={joinClassNames3(
        "relative focus-visible:outline-blue-600 h-9 rounded-lg justify-center items-center gap-1.5 inline-flex disabled:text-neutral-400 dark:disabled:text-neutral-500",
        enableKB
          ? "bg-blue-200 dark:bg-blue-800 text-blue-600 dark:text-blue-200 hover:bg-blue-300 active:bg-blue-400 hover:bg-blue-300/80 active:bg-blue-400/80 w-9"
          : "text-slate-900 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25 hover:bg-slate-900/20 active:bg-slate-900/25 w-9 ",
      )}
      data-tooltip-content={
        enableKB
          ? i18n._({
              id: "buY827",
            })
          : i18n._({
              id: "W5l4zQ",
            })
      }
      data-tooltip-id="global"
      role="switch"
      aria-checked={enableKB}
      aria-label={i18n._({
        id: "UF1S-C",
      })}
    >
      <ScreenReaderOnly>
        {enableKB
          ? i18n._({
              id: "buY827",
            })
          : i18n._({
              id: "W5l4zQ",
            })}
      </ScreenReaderOnly>
      <StackedCopyIcon
        className={joinClassNames3("w-5 h-5 flex-shrink-0")}
        aria-hidden="true"
      />
    </button>
  );
}
