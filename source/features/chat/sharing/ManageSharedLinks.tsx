import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

import type { ComponentProps, Dispatch, SetStateAction } from "react";
import { type ButtonProps, Button } from "../../../shared/ui/Button.tsx";

import { sharedLinkTypes, useSharedLinks } from "./useSharedLinks.tsx";
import { ManageSharedLinksSelectionBar } from "./ManageSharedLinksSelectionBar.tsx";
import { ManageSharedLinksTableHeader } from "./ManageSharedLinksTableHeader.tsx";
import { ManageSharedLinkRow } from "./ManageSharedLinkRow.tsx";

import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";

import { AppDialog } from "../../../shared/ui/Dialog.tsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";

import { CenteredErrorNote } from "../../../shared/ui/layout/CenteredErrorNote.tsx";
import { CenteredLoadingArea } from "../../../shared/ui/layout/CenteredLoadingArea.tsx";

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
      title={CoreI18n._("Shared Links")}
      position="top"
      closeButtonClassName={isUpdating ? "opacity-50" : ""}
    >
      {isUpdating && <SharedLinksLoadingOverlay />}
      <div className={`flex w-full mb-4 mt-6 ${isUpdating ? "opacity-70" : ""}`}>
        <div className="mx-auto overflow-hidden">
          <SharedLinksTabs>
            {sharedLinkTypes.map((item) => (
              <ManageSharedLinksTypeTab
                data-element-id="manage-shared-links-type-tab"
                data-element-key={item.value}
                onClick={() => setShareType(item.value)}
                className="disabled:pointer-events-none"
                selected={shareType === item.value}
                disabled={isLoading}
                key={item.value}
              >
                <span className="flex items-center justify-center gap-2">{item.label}</span>
              </ManageSharedLinksTypeTab>
            ))}
          </SharedLinksTabs>
        </div>
      </div>
      {errorMessage && <CenteredErrorNote>{errorMessage}</CenteredErrorNote>}
      {links.length > 0 ? (
        <div className={isUpdating ? "opacity-70" : ""}>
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
          <div className="overflow-auto mt-3">
            <table className="w-full min-w-[540px] divide-y divide-gray-300 dark:divide-gray-600">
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
            </table>
          </div>
        </div>
      ) : errorMessage ? null : isLoading ? (
        <CenteredLoadingArea>
          <LoadingSpinner />
        </CenteredLoadingArea>
      ) : (
        <div className="pb-8 pt-8 text-center">
          <Trans id="No results." />
        </div>
      )}
    </AppDialog>
  );
}

function SharedLinksLoadingOverlay(props: ComponentProps<"div">) {
  return (
    <div
      className="top-0 start-0 flex items-center justify-center w-full absolute h-full bg-black z-10 bg-opacity-5"
      {...props}
    />
  );
}

function SharedLinksTabs(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-start justify-start gap-2 overflow-auto whitespace-nowrap pt-1 pb-3"
      {...props}
    />
  );
}

function ManageSharedLinksTypeTab({
  selected,
  ...props
}: Omit<ButtonProps, "selected"> & { selected: boolean }) {
  return (
    <Button
      {...props}
      className={joinClassNames(
        `rounded-md inline-flex items-center gap-2 transition-colors text-sm px-3 py-2 border focus:outline-none w-fit justify-between ${
          selected
            ? "bg-blue-100 hover:bg-blue-200 text-black border-blue-500 dark:bg-gray-700 dark:text-white"
            : "bg-gray-100 hover:bg-gray-200 border-transparent dark:bg-gray-800 dark:text-gray-300 text-gray-700"
        }`,
        props.className,
      )}
    />
  );
}
