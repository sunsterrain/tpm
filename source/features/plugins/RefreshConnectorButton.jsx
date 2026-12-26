import { ConnectorToolButton } from "./ui/ConnectorToolButton.jsx";
import { i18n } from "@lingui/core";
import { RefreshIcon } from "../../shared/icons/RefreshIcon.jsx";

export function RefreshConnectorButton({ isChecking, onClick }) {
  return (
    <ConnectorToolButton
      data-element-id="mcp-connector-refresh-button"
      onClick={onClick}
      disabled={isChecking}
      cursor={isChecking ? "notAllowed" : undefined}
      opacity={isChecking ? "half" : undefined}
      className="hover:text-gray-600 dark:hover:text-gray-300"
      title={i18n._({ id: "pTGa_J" /* Refresh status */ })}
    >
      <RefreshIcon size="3" animate={isChecking ? "spin" : undefined} />
    </ConnectorToolButton>
  );
}
