import { DangerConfirmationButton } from "../../shared/ui/buttons/DangerConfirmationButton.jsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { ThemedBadge } from "../../shared/ui/ThemedBadge.jsx";
import { TruncatedTitle } from "../../shared/ui/text/TruncatedTitle.jsx";
import { NeutralButton } from "../../shared/ui/NeutralButton.jsx";
import { ChevronUpIcon } from "../../shared/icons/ChevronUpIcon.jsx";
import { Trans, useLingui } from "@lingui/react";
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
          icon={<ChevronUpIcon size="4" />}
          data-element-id="dynamic-context-endpoint-collapse-button"
          type="button"
          onClick={() => {
            setIsEditing(false);
          }}
        >
          <Trans id="H86f9p" /* Collapse */ />
        </NeutralButton>
        {disabled ? null : (
          <DangerConfirmationButton
            icon={<TrashIcon size="4" />}
            data-element-id="dynamic-context-endpoint-delete-button"
            onConfirmed={() => {
              onDelete();
            }}
            confirmText={() => (
              <>
                <TrashIcon size="4" />
                <span>
                  <Trans id="Aqw8Kb" /* Sure? */ />
                </span>
              </>
            )}
          >
            <Trans id="t_YqKh" /* Remove */ />
          </DangerConfirmationButton>
        )}
      </WrappingRow>
    </WrappingRow>
  );
}
