import { Row } from "../../shared/ui/Row.tsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import McpIntegrationCatalog from "./catalog/McpIntegrationCatalog.ts";
import { Trans, useLingui } from "@lingui/react";
import type { Dispatch, SetStateAction } from "react";

interface McpStoreBulkActionsProps {
  isChecked: boolean;
  setSelectedTools: Dispatch<any>;
  visibleServerURLs: string[];
  handleAddConnections: (
    servers: Record<string, any>[],
    addOptions?: { openSettings: boolean } | undefined,
  ) => void;
  selectedTools: any[];
  setIsSelectingMultiple: Dispatch<SetStateAction<boolean>>;
  selectedToolCount: number;
}

export function McpStoreBulkActions({
  isChecked,
  setSelectedTools,
  visibleServerURLs,
  handleAddConnections,
  selectedTools,
  setIsSelectingMultiple,
  selectedToolCount,
}: McpStoreBulkActionsProps) {
  const { _: translate } = useLingui();
  return (
    <Row gap="8">
      <LabeledCheckbox
        data-element-id="mcps-store-select-all-checkbox"
        checked={isChecked}
        onChange={() => {
          setSelectedTools((previousItems: any) => {
            const remainingItems = previousItems.filter(
              (previousItem: any) => !visibleServerURLs.includes(previousItem),
            );
            return isChecked ? remainingItems : [...remainingItems, ...visibleServerURLs];
          });
        }}
        label={translate({
          id: "wgNoIs" /* Select all */,
        })}
      />
      <CenteredRow gap="2" nowrap>
        <ThemedButton
          data-element-id="mcps-store-install-selected-button"
          onClick={() => {
            handleAddConnections(
              McpIntegrationCatalog.filter((item) => selectedTools.includes(item.url)),
            );
            setSelectedTools([]);
            setIsSelectingMultiple(false);
          }}
          disabled={selectedTools.length === 0}
          theme="green"
        >
          <span>
            <Trans
              id="KRpGbc"
              /* Install ({selectedCount}) */ values={{
                selectedCount: selectedToolCount,
              }}
            />
          </span>
        </ThemedButton>
        <ThemedButton
          data-element-id="mcps-store-cancel-select-button"
          onClick={() => {
            setSelectedTools([]);
            setIsSelectingMultiple(false);
          }}
          theme="white"
        >
          <span>
            <Trans id="dEgA5A" /* Cancel */ />
          </span>
        </ThemedButton>
      </CenteredRow>
    </Row>
  );
}
