import { sharedLinkTypes, useSharedLinks } from "../chat/sharing/useSharedLinks.jsx";
import { SharedLinksSelectionBar } from "./SharedLinksSelectionBar.jsx";
import { SharedLinksTableHeader } from "./SharedLinksTableHeader.jsx";
import { SharedLinkRow } from "./SharedLinkRow.jsx";

import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";

import { Text } from "../../shared/ui/Text.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";

import { DividedTable } from "../../shared/ui/common/DividedTable.jsx";

import { BackButton } from "./ui/BackButton.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { CenteredErrorNote } from "../../shared/ui/layout/CenteredErrorNote.jsx";

import { UnderlinedTabButton } from "../../shared/ui/buttons/UnderlinedTabButton.jsx";
import { SharedLinksTypeList } from "./SharedLinksElements.jsx";

export function SharedLinks({ onBackButtonClicked }) {
  const {
    isLoading,
    isUpdating,
    errorMessage,
    shareType,
    setShareType,
    links,
    sort,
    changeSort,
    selectedIDs,
    selectedCount,
    selectAll,
    toggleSelected,
    deletingItemID,
    setDeletingItemID,
    deleteSharedLinks,
  } = useSharedLinks();
  return (
    <Column gapY="4" className="min-h-[450px]">
      <Column gapY="4">
        <BackButton
          data-element-id="shared-links-back-button"
          onClick={() => {
            onBackButtonClicked();
          }}
        >
          <Trans id="h4ON-K" /* Back to Cloud Sync & Backup */ />
        </BackButton>
        <Heading level={3} scale="xl" weight="bold">
          <Trans id="4-XAJf" /* Shared Links */ />
        </Heading>
      </Column>
      <SharedLinksTypeList
        data-element-id="shared-links-type-list"
        role="tablist"
        opacity={isUpdating ? "muted" : undefined}
      >
        {sharedLinkTypes.map((item) => (
          <Row as="li" justify="end" key={item.value} align="none">
            <UnderlinedTabButton
              data-element-id="shared-links-type-tab"
              data-element-key={item.value}
              className={joinClassNames(
                "py-4 border-b-2",
                shareType === item.value
                  ? "border-blue-600 text-blue-600 disabled:border-neutral-400 dark:border-blue-500 dark:text-blue-500"
                  : "border-transparent text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-500",
              )}
              onClick={() => setShareType(item.value)}
              disabled={isLoading}
            >
              <Text scale="sm" weight="semibold">
                {item.label}
              </Text>
            </UnderlinedTabButton>
          </Row>
        ))}
      </SharedLinksTypeList>
      {errorMessage ? <CenteredErrorNote>{errorMessage}</CenteredErrorNote> : null}
      {links.length > 0 ? (
        <Stack layout="column" gapY="4" opacity={isUpdating ? "muted" : undefined}>
          <SharedLinksSelectionBar
            selectedCount={selectedCount}
            isLoading={isLoading}
            sortedLinksCount={links.length}
            selectAll={selectAll}
            deleteSharedLinks={deleteSharedLinks}
            isUpdating={isUpdating}
            deletingItemID={deletingItemID}
          />
          <Stack overflow="auto">
            <DividedTable data-element-id="shared-links-list">
              <SharedLinksTableHeader
                selectedCount={selectedCount}
                links={links}
                selectAll={selectAll}
                changeSort={changeSort}
                sort={sort}
              />
              <SharedLinkRow
                links={links}
                selectedIDs={selectedIDs}
                toggleSelected={toggleSelected}
                shareType={shareType}
                deletingItemID={deletingItemID}
                setDeletingItemID={setDeletingItemID}
                deleteSharedLinks={deleteSharedLinks}
              />
            </DividedTable>
          </Stack>
        </Stack>
      ) : isLoading || errorMessage ? (
        errorMessage ? null : (
          <Stack pt="8" pb="8" layout="row" align="center" justify="center">
            <LoadingSpinner />
          </Stack>
        )
      ) : (
        <Stack tone="bodyLight" pb="8" pt="8" textAlign="center">
          <Trans id="Ev2r9A" /* No results */ />
        </Stack>
      )}
    </Column>
  );
}
