import type { LicensePayload } from "../../shared/types"; import { sharedLinkTypes, useSharedLinks } from "../chat/sharing/useSharedLinks.tsx";
import { SharedLinksSelectionBar } from "./SharedLinksSelectionBar.tsx";
import { SharedLinksTableHeader } from "./SharedLinksTableHeader.tsx";
import { SharedLinkRow } from "./SharedLinkRow.tsx";

import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Row } from "../../shared/ui/Row.tsx";

import { Text } from "../../shared/ui/Text.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";

import { DividedTable } from "../../shared/ui/common/DividedTable.tsx";

import { BackButton } from "./ui/BackButton.tsx";
import { CenteredErrorNote } from "../../shared/ui/layout/CenteredErrorNote.tsx";

import { UnderlinedTabButton } from "../../shared/ui/buttons/UnderlinedTabButton.tsx";
import { SharedLinksTypeList } from "./SharedLinksElements.tsx";

export function SharedLinks({
  onBackButtonClicked,
}: {
  onBackButtonClicked: () => void;
  licensePayload?: LicensePayload;
}) {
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
    <Column gapY="4" minHeight="450px">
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
              py="4"
              borderBottom="2"
              selected={shareType === item.value}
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
