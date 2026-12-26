import { Box } from "../../../shared/ui/Box.jsx";
import { sharedLinkTypes, useSharedLinks } from "./useSharedLinks.jsx";
import { ManageSharedLinksSelectionBar } from "./ManageSharedLinksSelectionBar.jsx";
import { ManageSharedLinksTableHeader } from "./ManageSharedLinksTableHeader.jsx";
import { ManageSharedLinkRow } from "./ManageSharedLinkRow.jsx";

import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.jsx";

import { AppDialog } from "../../../shared/ui/Dialog.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { Stack } from "../../../shared/ui/Stack.jsx";

import { InlineRow } from "../../../shared/ui/InlineRow.jsx";

import { CenteredErrorNote } from "../../../shared/ui/layout/CenteredErrorNote.jsx";
import { CenteredLoadingArea } from "../../../shared/ui/layout/CenteredLoadingArea.jsx";

import {
  ManageSharedLinksTypeTab,
  SharedLinksLoadingOverlay,
  SharedLinksTable,
  SharedLinksTabs,
  SharedLinksToolbar,
} from "./ManageSharedLinksElements.jsx";

export function ManageSharedLinks({ open, setOpen, initialType }) {
  const { i18n } = useLingui();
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
  } = useSharedLinks({ open, initialType: initialType || undefined });
  return (
    <AppDialog
      data-element-id="manage-shared-links-dialog"
      size="3xl"
      open={open}
      setOpen={setOpen}
      title={CoreI18n._({
        id: "4-XAJf" /* Shared Links */,
      })}
      position="top"
      closeButtonClassName={isUpdating ? "opacity-50" : ""}
    >
      {isUpdating && <SharedLinksLoadingOverlay />}
      <SharedLinksToolbar opacity={isUpdating ? "muted" : undefined}>
        <Stack mx="auto" overflow="hidden">
          <SharedLinksTabs>
            {sharedLinkTypes.map((item) => (
              <ManageSharedLinksTypeTab
                data-element-id="manage-shared-links-type-tab"
                data-element-key={item.value}
                onClick={() => setShareType(item.value)}
                disabledPointerEvents="none"
                selected={shareType === item.value}
                disabled={isLoading}
                key={item.value}
              >
                <InlineRow justify="center" gap="2">
                  {item.label}
                </InlineRow>
              </ManageSharedLinksTypeTab>
            ))}
          </SharedLinksTabs>
        </Stack>
      </SharedLinksToolbar>
      {errorMessage && <CenteredErrorNote>{errorMessage}</CenteredErrorNote>}
      {links.length > 0 ? (
        <Box opacity={isUpdating ? "muted" : undefined}>
          <ManageSharedLinksSelectionBar
            selectedCount={selectedCount}
            isLoading={isLoading}
            links={links}
            selectAll={selectAll}
            isUpdating={isUpdating}
            deletingItemID={deletingItemID}
            deleteSharedLinks={deleteSharedLinks}
            selectedIDs={selectedIDs}
          />
          <Stack overflow="auto" mt="3">
            <SharedLinksTable>
              <ManageSharedLinksTableHeader
                selectedCount={selectedCount}
                links={links}
                selectAll={selectAll}
                changeSort={changeSort}
                sort={sort}
              />
              <ManageSharedLinkRow
                links={links}
                selectedIDs={selectedIDs}
                toggleSelected={toggleSelected}
                shareType={shareType}
                deletingItemID={deletingItemID}
                setDeletingItemID={setDeletingItemID}
                deleteSharedLinks={deleteSharedLinks}
              />
            </SharedLinksTable>
          </Stack>
        </Box>
      ) : isLoading || errorMessage ? (
        errorMessage ? null : (
          <CenteredLoadingArea>
            <LoadingSpinner />
          </CenteredLoadingArea>
        )
      ) : (
        <Stack pb="8" pt="8" textAlign="center">
          <Trans id="1dhpFr" /* No results. */ />
        </Stack>
      )}
    </AppDialog>
  );
}
