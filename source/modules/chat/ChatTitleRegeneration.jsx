import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { JoinClassNames } from "../ui/JoinClassNames.jsx";
import "react/jsx-runtime";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import * as React from "react";
import { RefreshIcon } from "../ChatStorage.jsx";
function ChatTitleRegeneration({
  chatTitle,
  onRegenerateTitleClicked,
  containerClassName,
}) {
  let [c, u] = React.useState(false),
    g = async () => {
      if (!c && onRegenerateTitleClicked) {
        u(true);
        try {
          await onRegenerateTitleClicked();
        } finally {
          u(false);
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
          c ? "opacity-50 animate-pulse" : "",
        )}
      >
        {chatTitle || (
          <i>
            <Trans id="q2-WzE" />
          </i>
        )}
      </span>
      <button
        data-element-id="chat-header-regenerate-title-button"
        aria-label={i18n._({
          id: "X6WaFo",
        })}
        data-tooltip-id="global"
        data-tooltip-content={i18n._({
          id: "X6WaFo",
        })}
        onClick={g}
        disabled={c}
        aria-busy={c}
        className="disabled:bg-transparent disabled:opacity-50 disabled:cursor-not-allowed p-2 aspect-square rounded-lg hover:bg-slate-900/10 dark:hover:bg-white/10 active:bg-slate-900/15 dark:active:bg-white/15 transition-colors flex items-center justify-center gap-1.5"
      >
        {c ? (
          <LoadingSpinner className="w-4 h-4" />
        ) : (
          <RefreshIcon className="w-4 h-4" />
        )}
      </button>
    </div>
  );
}
export { ChatTitleRegeneration };
