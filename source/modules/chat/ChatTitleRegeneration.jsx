import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { useState } from "react";
import { RefreshIcon } from "../ChatStorage.jsx";
import { IconButton } from "../components/ui/IconButton.jsx";
import { Text } from "../components/ui/Text.jsx";
function ChatTitleRegeneration({
  chatTitle,
  onRegenerateTitleClicked,
  containerClassName,
}) {
  const [isDisabled, setIsDisabled] = useState(false);
  const handleClick = async () => {
    if (!isDisabled && onRegenerateTitleClicked) {
      setIsDisabled(true);
      try {
        await onRegenerateTitleClicked();
      } finally {
        setIsDisabled(false);
      }
    }
  };
  return (
    <div
      className={joinClassNames(
        containerClassName ||
          "antialiased text-sm font-semibold flex items-center justify-start gap-2",
      )}
    >
      <Text
        opacity={isDisabled ? "half" : undefined}
        pulse={isDisabled}
        className="[unicode-bidi:plaintext]"
      >
        {chatTitle || (
          <i>
            <Trans id="q2-WzE" /* New Chat */ />
          </i>
        )}
      </Text>
      <IconButton
        data-element-id="chat-header-regenerate-title-button"
        aria-label={i18n._({
          id: "X6WaFo" /* Regenerate title */,
        })}
        data-tooltip-id="global"
        data-tooltip-content={i18n._({
          id: "X6WaFo" /* Regenerate title */,
        })}
        onClick={handleClick}
        disabled={isDisabled}
        aria-busy={isDisabled}
        fadedWhenDisabled
        blockedWhenDisabled
        disabledFill="clear"
        box="square"
        rounded="lg"
        extraClassName="hover:bg-slate-900/10 dark:hover:bg-white/10 active:bg-slate-900/15 dark:active:bg-white/15"
        transition="colors"
        layout="rowCenter"
        gap="1.5"
      >
        {isDisabled ? (
          <LoadingSpinner className="w-4 h-4" />
        ) : (
          <RefreshIcon className="w-4 h-4" />
        )}
      </IconButton>
    </div>
  );
}
export { ChatTitleRegeneration };
