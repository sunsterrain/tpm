import { DangerConfirmationButton } from "../../shared/ui/buttons/DangerConfirmationButton.tsx";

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
  const { _: translate } = useLingui();
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <ThemedBadge theme="default-light" className="dark:bg-white/10 dark:text-white">
          {endpoint.source === "static" ? translate("Text") : endpoint.method}
        </ThemedBadge>
        <TruncatedTitle>{endpoint.name}</TruncatedTitle>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <NeutralButton
          icon={<ChevronUpIcon className="w-4 h-4" />}
          data-element-id="dynamic-context-endpoint-collapse-button"
          type="button"
          onClick={() => {
            setIsEditing(false);
          }}
        >
          <Trans id="Collapse" />
        </NeutralButton>
        {disabled ? null : (
          <DangerConfirmationButton
            icon={<TrashIcon className="w-4 h-4" />}
            data-element-id="dynamic-context-endpoint-delete-button"
            onConfirmed={() => {
              onDelete();
            }}
            confirmText={() => (
              <>
                <TrashIcon className="w-4 h-4" />
                <span>
                  <Trans id="Sure?" />
                </span>
              </>
            )}
          >
            <Trans id="Remove" />
          </DangerConfirmationButton>
        )}
      </div>
    </div>
  );
}
