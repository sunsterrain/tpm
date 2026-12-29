import { Box } from "../../../shared/ui/Box.tsx";
import { sharedLinkTypes, useSharedLinks } from "./useSharedLinks.tsx";
import { ManageSharedLinksSelectionBar } from "./ManageSharedLinksSelectionBar.tsx";
import { ManageSharedLinksTableHeader } from "./ManageSharedLinksTableHeader.tsx";
import { ManageSharedLinkRow } from "./ManageSharedLinkRow.tsx";

import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";

import { AppDialog } from "../../../shared/ui/Dialog.tsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { Stack } from "../../../shared/ui/Stack.tsx";

import { InlineRow } from "../../../shared/ui/InlineRow.tsx";

import { CenteredErrorNote } from "../../../shared/ui/layout/CenteredErrorNote.tsx";
import { CenteredLoadingArea } from "../../../shared/ui/layout/CenteredLoadingArea.tsx";

import {
  ManageSharedLinksTypeTab,
  SharedLinksLoadingOverlay,
  SharedLinksTable,
  SharedLinksTabs,
  SharedLinksToolbar,
} from "./ManageSharedLinksElements.tsx";
import type { Dispatch, SetStateAction } from "react";

interface ManageSharedLinksProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  initialType: string | null;
}

export function ManageSharedLinks({ open, setOpen, initialType }: ManageSharedLinksProps) {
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
