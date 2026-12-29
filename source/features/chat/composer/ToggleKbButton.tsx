import { tooltip } from "../../../shared/ui/tooltip.ts";
import { StackedCopyIcon } from "../../../shared/icons/StackedCopyIcon.tsx";
import { i18n } from "@lingui/core";
import { ScreenReaderText } from "../../../shared/ui/ScreenReaderText.tsx";
import { ComposerToggleButton } from "../../../shared/ui/buttons/ComposerToggleButton.tsx";

interface ToggleKbButtonProps {
  enableKB: boolean | string;
  setEnableKB: (value: any) => void;
  onTrack: () => void;
}

export function ToggleKbButton({ enableKB, setEnableKB, onTrack }: ToggleKbButtonProps) {
  return (
    <ComposerToggleButton
      onClick={() => {
        setEnableKB((previousEnableKB: boolean) => !previousEnableKB);
        onTrack?.();
      }}
      data-element-id="toggle-kb-button"
      variant={enableKB ? "tinted" : "menu"}
      {...(tooltip(
        enableKB
          ? i18n._({
              id: "buY827" /* Disable Knowledge Base */,
            })
          : i18n._({
              id: "W5l4zQ" /* Enable Knowledge Base */,
            }),
      ) as any)}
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
      <StackedCopyIcon className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
    </ComposerToggleButton>
  );
}
