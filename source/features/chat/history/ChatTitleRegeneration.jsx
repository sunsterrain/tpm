import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { useState } from "react";
import { RefreshIcon } from "../../../services/storage/ChatStorage.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { RegenerateTitleButton } from "../../../shared/ui/icons/RegenerateTitleButton.jsx";

export function ChatTitleRegeneration({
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
      <RegenerateTitleButton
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
      >
        {isDisabled ? (
          <LoadingSpinner className="w-4 h-4" />
        ) : (
          <RefreshIcon className="w-4 h-4" />
        )}
      </RegenerateTitleButton>
    </div>
  );
}
