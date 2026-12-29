import { DangerConfirmationButton } from "../../shared/ui/buttons/DangerConfirmationButton.tsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { ThemedBadge } from "../../shared/ui/ThemedBadge.tsx";
import { TruncatedTitle } from "../../shared/ui/text/TruncatedTitle.tsx";
import { NeutralButton } from "../../shared/ui/NeutralButton.tsx";
import { ChevronUpIcon } from "../../shared/icons/ChevronUpIcon.tsx";
import { Trans, useLingui } from "@lingui/react";
import { TrashIcon } from "../../shared/icons/TrashIcon.tsx";
import type { DynamicContextEndpoint } from "../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface EndpointHeaderProps {
  endpoint: DynamicContextEndpoint;
  setIsEditing: Dispatch<SetStateAction<boolean>>;
  disabled: boolean;
  onDelete: () => void;
}

export function EndpointHeader({
  endpoint,
  setIsEditing,
  disabled,
  onDelete,
}: EndpointHeaderProps) {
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
