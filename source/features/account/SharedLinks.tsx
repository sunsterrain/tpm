import type { ComponentProps } from "react";

import type { LicensePayload } from "../../shared/types";
import { sharedLinkTypes, useSharedLinks } from "../chat/sharing/useSharedLinks.tsx";
import { SharedLinksSelectionBar } from "./SharedLinksSelectionBar.tsx";
import { SharedLinksTableHeader } from "./SharedLinksTableHeader.tsx";
import { SharedLinkRow } from "./SharedLinkRow.tsx";

import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { Trans } from "@lingui/react";

import { DividedTable } from "../../shared/ui/common/DividedTable.tsx";

import { BackButton } from "./ui/BackButton.tsx";
import { CenteredErrorNote } from "../../shared/ui/layout/CenteredErrorNote.tsx";

import { UnderlinedTabButton } from "../../shared/ui/buttons/UnderlinedTabButton.tsx";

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
    <div className="flex flex-col gap-y-4 min-h-[450px]">
      <div className="flex flex-col gap-y-4">
        <BackButton
          data-element-id="shared-links-back-button"
          onClick={() => {
            onBackButtonClicked();
          }}
        >
          <Trans id={"Back to Cloud Sync & Backup"} />
        </BackButton>
        <h3 className="text-xl font-bold">
          <Trans id="Shared Links" />
        </h3>
      </div>
      <SharedLinksTypeList
        data-element-id="shared-links-type-list"
        role="tablist"
        className={isUpdating ? "opacity-70" : ""}
      >
        {sharedLinkTypes.map((item) => (
          <li className="flex justify-end" key={item.value}>
            <UnderlinedTabButton
              data-element-id="shared-links-type-tab"
              data-element-key={item.value}
              className="py-4 border-b-2"
              selected={shareType === item.value}
              onClick={() => setShareType(item.value)}
              disabled={isLoading}
            >
              <span className="text-sm font-semibold">{item.label}</span>
            </UnderlinedTabButton>
          </li>
        ))}
      </SharedLinksTypeList>
      {errorMessage ? <CenteredErrorNote>{errorMessage}</CenteredErrorNote> : null}
      {links.length > 0 ? (
        <div className={`flex flex-col gap-y-4 ${isUpdating ? "opacity-70" : ""}`}>
          <SharedLinksSelectionBar
            selectedCount={selectedCount}
            isLoading={isLoading}
            sortedLinksCount={links.length}
            selectAll={selectAll}
            deleteSharedLinks={deleteSharedLinks}
            isUpdating={isUpdating}
            deletingItemID={deletingItemID}
          />
          <div className="overflow-auto">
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
          </div>
        </div>
      ) : errorMessage ? null : isLoading ? (
        <div className="pt-8 pb-8 flex items-center justify-center">
          <LoadingSpinner />
        </div>
      ) : (
        <div className="text-slate-600 dark:text-slate-300 pb-8 pt-8 text-center">
          <Trans id="No results" />
        </div>
      )}
    </div>
  );
}

function SharedLinksTypeList({ className, ...props }: ComponentProps<"ul">) {
  return (
    <ul
      className={`border-slate-200 dark:border-white/20 flex gap-2 w-full border-b antialiased -mt-4 ${className ?? ""}`}
      {...props}
    />
  );
}
