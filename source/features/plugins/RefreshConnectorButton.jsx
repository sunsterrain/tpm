import { ConnectorToolButton } from "./ui/ConnectorToolButton.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { i18n } from "@lingui/core";
import { RefreshIcon } from "../../shared/icons/RefreshIcon.jsx";

export function RefreshConnectorButton({ isChecking, onClick }) {
  return (
    <ConnectorToolButton
      data-element-id="mcp-connector-refresh-button"
      onClick={onClick}
      disabled={isChecking}
      className={joinClassNames(
        "hover:text-gray-600 dark:hover:text-gray-300",
        isChecking && "opacity-50 cursor-not-allowed",
      )}
      title={i18n._({ id: "pTGa_J" /* Refresh status */ })}
    >
      <RefreshIcon className={joinClassNames("w-3 h-3", isChecking && "animate-spin")} />
    </ConnectorToolButton>
  );
}
