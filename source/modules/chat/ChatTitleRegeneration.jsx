import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { JoinClassNames } from "../ui/JoinClassNames.jsx";
import "react/jsx-runtime";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import * as React from "react";
import { RefreshIcon } from "../ChatStorage.jsx";
import { ChatHeaderRegenerateTitleButton } from "../components/buttons/ChatHeaderRegenerateTitleButton.jsx";
function ChatTitleRegeneration({
  chatTitle,
  onRegenerateTitleClicked,
  containerClassName,
}) {
  let [flag, setFlag] = React.useState(false),
    handleClick = async () => {
      if (!flag && onRegenerateTitleClicked) {
        setFlag(true);
        try {
          await onRegenerateTitleClicked();
        } finally {
          setFlag(false);
        }
      }
    };
  return (
    <div
      className={JoinClassNames(
        containerClassName ||
          "antialiased text-sm font-semibold flex items-center justify-start gap-2",
      )}
    >
      <span
        className={JoinClassNames(
          "[unicode-bidi:plaintext]",
          flag ? "opacity-50 animate-pulse" : "",
        )}
      >
        {chatTitle || (
          <i>
            <Trans id="q2-WzE" />
          </i>
        )}
      </span>
      <ChatHeaderRegenerateTitleButton
        aria-label={i18n._({
          id: "X6WaFo",
        })}
        data-tooltip-id="global"
        data-tooltip-content={i18n._({
          id: "X6WaFo",
        })}
        onClick={handleClick}
        disabled={flag}
        aria-busy={flag}
      >
        {flag ? (
          <LoadingSpinner className="w-4 h-4" />
        ) : (
          <RefreshIcon className="w-4 h-4" />
        )}
      </ChatHeaderRegenerateTitleButton>
    </div>
  );
}
export { ChatTitleRegeneration };
