import { Stack } from "../../../shared/ui/Stack.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { SearchInput } from "../../../shared/ui/SearchInput.tsx";
import { i18n } from "@lingui/core";
import { PrefixedSelect } from "../../../shared/ui/PrefixedSelect.tsx";
import {
  MemoriesEmptyMessage,
  MemoryItem,
  MemoryItemOpenButton,
  MemoryItemTitle,
  MemorySearchRow,
} from "./MemoryBrowserElements.tsx";
import { getMemoryScopeLabel, memoryScopeStyles } from "../memoriesHelpers.ts";
import { getUpdatedLabel } from "./getUpdatedLabel.ts";
import { CenteredRow } from "../../../shared/ui/CenteredRow.tsx";
import { MemoryTagChip } from "../ui/MemoryTagChip.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import { Trans } from "@lingui/react";
import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.tsx";
import { MemoryDetailDialog } from "../MemoryDetailDialog.tsx";
import type { getMemoryTitleAndDescription } from "../memoryCommandRuntimeHelpers.ts";
import type { Dispatch, SetStateAction } from "react";

interface MemoryResultsProps {
  searchText: string;
  setSearchText: Dispatch<SetStateAction<string>>;
  scopeFilter: string;
  setScopeFilter: Dispatch<SetStateAction<string>>;
  scopeOptions: { value: string; label: string }[];
  sortedMemories: any[];
  emptyMessage: string;
  getScope: (value: { scope: any; entityID: string }) => any;
  setMemory: (item: null) => void;
  memoryDetailsByID: Map<any, ReturnType<typeof getMemoryTitleAndDescription>>;
  deleteMemory: (memoryToDelete: any) => Promise<void>;
  memory: any;
}

export function MemoryResults({
  searchText,
  setSearchText,
  scopeFilter,
  setScopeFilter,
  scopeOptions,
  sortedMemories,
  emptyMessage,
  getScope,
  setMemory,
  memoryDetailsByID,
  deleteMemory,
  memory,
}: MemoryResultsProps) {
  return (
    <Stack space="5">
      <Row fullWidth minZero gap="2">
        <SearchInput
          data-element-id="memory-search-input"
          containerClassName="min-w-0 flex-1"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
          placeholder={i18n._({
            id: "r99gSl" /* Find memories */,
          })}
        />
        <PrefixedSelect
          data-element-id="memory-scope-filter-select"
          value={scopeFilter}
          onChange={(event) => setScopeFilter(event.target.value)}
          options={scopeOptions}
          containerClassName="!w-auto !min-w-0 !grow-0 shrink-0"
          className="!w-auto"
        />
      </Row>
      {sortedMemories.length === 0 ? (
        <MemoriesEmptyMessage>{emptyMessage}</MemoriesEmptyMessage>
      ) : (
        <Stack as="ul" space="1">
          {sortedMemories.map((item) => {
            const memoryScopeLabel =
              item.scope === "global"
                ? getMemoryScopeLabel(item.scope)
                : getScope({
                    scope: item.scope,
                    entityID: item.entityID,
                  });
            const updatedLabel = getUpdatedLabel(item.updatedAt);
            const memoryScopeStyle = memoryScopeStyles[item.scope] || memoryScopeStyles.global;
            const Icon = memoryScopeStyle.Icon;
            return (
              <MemoryItem
                as="li"
                data-element-id="memory-item"
                data-element-key={item.id}
                key={item.id}
              >
                <MemoryItemOpenButton
                  data-element-id="memory-item-open-button"
                  type="button"
                  onClick={() => setMemory(item)}
                >
                  <CenteredRow
                    noShrink
                    rounded="lg"
                    mt="0.5"
                    box="8"
                    className={memoryScopeStyle.className}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </CenteredRow>
                  <Stack minZero>
                    <MemoryItemTitle>{memoryDetailsByID.get(item.id)!.title}</MemoryItemTitle>
                    <MemorySearchRow>
                      <MemoryTagChip>{memoryScopeLabel}</MemoryTagChip>
                      {updatedLabel ? (
                        <Text scale="xs" tone="soft">
                          <Trans
                            id="arb7Bd"
                            /* Updated {updatedLabel} */ values={{
                              updatedLabel,
                            }}
                          />
                        </Text>
                      ) : null}
                    </MemorySearchRow>
                  </Stack>
                </MemoryItemOpenButton>
                <ConfirmationButton
                  data-element-id="memory-item-delete-button"
                  weight="medium"
                  scale="sm"
                  noShrink
                  tone="error"
                  underlineOnHover
                  onConfirmed={() => deleteMemory(item)}
                >
                  <Trans id="cnGeoo" /* Delete */ />
                </ConfirmationButton>
              </MemoryItem>
            );
          })}
        </Stack>
      )}
      <MemoryDetailDialog
        memory={memory}
        open={!!memory}
        setOpen={(open) => {
          if (!open) {
            setMemory(null);
          }
        }}
      />
    </Stack>
  );
}
