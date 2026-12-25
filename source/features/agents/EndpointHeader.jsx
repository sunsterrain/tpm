import { WrappingRow } from "../../shared/ui/WrappingRow.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { ThemedBadge } from "../../shared/ui/ThemedBadge.jsx";
import { TruncatedTitle } from "../../shared/ui/text/TruncatedTitle.jsx";
import { NeutralButton } from "../../shared/ui/NeutralButton.jsx";
import { ChevronUpIcon } from "../../shared/icons/ChevronUpIcon.jsx";
import { Trans, useLingui } from "@lingui/react";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";
import { DANGER_BUTTON_CLASS } from "../../shared/ui/AccountFormStyles.js";
import { TrashIcon } from "../../shared/icons/TrashIcon.jsx";

export function EndpointHeader({ endpoint, setIsEditing, disabled, onDelete }) {
  const { _ } = useLingui();
  return (
    <WrappingRow align="center" justify="between" gap="3">
      <Row gap="3" minZero>
        <ThemedBadge theme="default-light" className="dark:bg-white/10 dark:text-white">
          {endpoint.source === "static"
            ? _({
                id: "xeiujy" /* Text */,
              })
            : endpoint.method}
        </ThemedBadge>
        <TruncatedTitle>{endpoint.name}</TruncatedTitle>
      </Row>
      <WrappingRow align="center" gap="2">
        <NeutralButton
          data-element-id="dynamic-context-endpoint-collapse-button"
          type="button"
          onClick={() => {
            setIsEditing(false);
          }}
        >
          <ChevronUpIcon className="w-4 h-4" />
          <span>
            <Trans id="H86f9p" /* Collapse */ />
          </span>
        </NeutralButton>
        {disabled ? null : (
          <ConfirmationButton
            data-element-id="dynamic-context-endpoint-delete-button"
            onConfirmed={() => {
              onDelete();
            }}
            className={DANGER_BUTTON_CLASS}
            confirmText={() => (
              <>
                <TrashIcon className="w-4 h-4" />
                <span>
                  <Trans id="Aqw8Kb" /* Sure? */ />
                </span>
              </>
            )}
          >
            <TrashIcon className="w-4 h-4" />
            <span>
              <Trans id="t_YqKh" /* Remove */ />
            </span>
          </ConfirmationButton>
        )}
      </WrappingRow>
    </WrappingRow>
  );
}
