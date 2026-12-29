import { tooltip } from "../../../shared/ui/tooltip.ts";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { useState } from "react";
import { RefreshIcon } from "../../../shared/icons/RefreshIcon.tsx";

import { RegenerateTitleButton } from "../ui/RegenerateTitleButton.tsx";

interface ChatTitleRegenerationProps {
  chatTitle: string | boolean | undefined;
  onRegenerateTitleClicked: () => void;
  containerClassName?: string;
}

export function ChatTitleRegeneration({
  chatTitle,
  onRegenerateTitleClicked,
  containerClassName,
}: ChatTitleRegenerationProps) {
  const [isRegenerating, setIsRegenerating] = useState(false);
  const regenerateTitle = async () => {
    if (!isRegenerating && onRegenerateTitleClicked) {
      setIsRegenerating(true);
      try {
        await onRegenerateTitleClicked();
      } finally {
        setIsRegenerating(false);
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
      <span
        className={`[unicode-bidi:plaintext] ${isRegenerating ? "opacity-50" : ""} ${isRegenerating ? "animate-pulse" : ""}`}
      >
        {chatTitle || (
          <i>
            <Trans id="New Chat" />
          </i>
        )}
      </span>
      <RegenerateTitleButton
        data-element-id="chat-header-regenerate-title-button"
        aria-label={i18n._("Regenerate title")}
        {...tooltip(i18n._("Regenerate title"))}
        onClick={regenerateTitle}
        disabled={isRegenerating}
        aria-busy={isRegenerating}
      >
        {isRegenerating ? (
          <LoadingSpinner className="w-4 h-4" />
        ) : (
          <RefreshIcon className="w-4 h-4" />
        )}
      </RegenerateTitleButton>
    </div>
  );
}
