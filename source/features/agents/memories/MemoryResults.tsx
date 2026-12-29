import { Stack } from "../../../shared/ui/Stack.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { SearchInput } from "../../../shared/ui/SearchInput.tsx";
import { i18n } from "@lingui/core";
import { PrefixedSelect } from "../../../shared/ui/PrefixedSelect.tsx";
import { Box } from "../../../shared/ui/Box.tsx";
import { Button } from "../../../shared/ui/Button.tsx";
import { WrappingRow } from "../../../shared/ui/WrappingRow.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import { getMemoryScopeLabel, memoryScopeStyles } from "../memoriesHelpers.ts";
import { formatDistanceToNow } from "date-fns";
import { CenteredRow } from "../../../shared/ui/CenteredRow.tsx";
import { MemoryTagChip } from "../ui/MemoryTagChip.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import { Trans } from "@lingui/react";
import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.tsx";
import { MemoryDetailDialog } from "../MemoryDetailDialog.tsx";
import type { getMemoryTitleAndDescription } from "../memoryCommandRuntimeHelpers.ts";
import type { Dispatch, SetStateAction, ComponentProps } from "react";

function MemoriesEmptyMessage(props: StackProps) {
  return (
    <Box
      tone="soft"
      fullWidth
      rounded="xl"
      textSize="sm"
      textAlign="center"
      px="4"
      py="8"
      dashed
      sideLine="thick"
      className="border-slate-300 dark:border-slate-600"
      {...props}
    />
  );
}

function MemoryItem(props: ComponentProps<typeof Row>) {
  return (
    <Row
      gap="3"
      rounded="xl"
      px="2"
      py="2"
      className="hover:bg-slate-100 dark:hover:bg-white/10"
      {...props}
    />
  );
}

function MemoryItemOpenButton(props: ButtonProps) {
  return (
    <Button
      layout="plainRow"
      gap="3"
      align="start"
      cursor="pointer"
      grow
      minWidthNone
      className="items-start"
      {...props}
    />
  );
}

function MemoryItemTitle(props: StackProps) {
  return (
    <Box weight="semibold" truncate tone="slateStrong" className="dark:text-slate-100" {...props} />
  );
}

function MemorySearchRow(props: StackProps) {
  return <WrappingRow mt="1" align="center" gapX="2" gapY="1" {...props} />;
}

function getUpdatedLabel(timestamp: number) {
  if (!timestamp) return "";
  const date = new Date(timestamp);
  return Number.isNaN(date.getTime())
    ? ""
    : formatDistanceToNow(date, {
        addSuffix: true,
      });
}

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
