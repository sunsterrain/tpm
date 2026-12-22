import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatPage.jsx";
import { StackedCopyIcon } from "../icons/ClockSearchAndUtilityIcons.jsx";
import { i18n } from "@lingui/core";
import { Button } from "../components/ui/Button.jsx";
import { ScreenReaderText } from "../components/ui/ScreenReaderText.jsx";
export function ToggleKbButton({ enableKB, setEnableKB, onTrack }) {
  return (
    <Button
      onClick={() => {
        setEnableKB((previousEnableKB) => !previousEnableKB);
        onTrack?.();
      }}
      data-element-id="toggle-kb-button"
      mutedWhenDisabled
      rounded="lg"
      layout="inlineCenter"
      gap="1.5"
      position="relative"
      className={joinClassNames(
        "focus-visible:outline-blue-600 h-9",
        enableKB
          ? "bg-blue-200 dark:bg-blue-800 text-blue-600 dark:text-blue-200 hover:bg-blue-300 active:bg-blue-400 hover:bg-blue-300/80 active:bg-blue-400/80 w-9"
          : "text-slate-900 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25 hover:bg-slate-900/20 active:bg-slate-900/25 w-9 ",
      )}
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
    </Button>
  );
}
