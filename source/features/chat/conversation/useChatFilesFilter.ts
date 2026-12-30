import { i18n } from "@lingui/core";
import { useMemo, useState } from "react";
import { FILE_FILTER, isMediaMimeType, toTimestamp } from "./chatFilesPanelHelpers.ts";
import type { Attachment } from "../../../shared/types";

function matchesFilter(file: Attachment, filterID: string) {
  if (filterID === FILE_FILTER.ALL) return true;
  return (
    !file.internal && (filterID === FILE_FILTER.MEDIA) === isMediaMimeType(file.metadata?.type!)
  );
}

/** The files of a chat, newest first, narrowed by the chosen filter and the search text. */
export function useChatFilesFilter(
  attachments: Attachment[],
  internalDataSize: number | null | undefined,
) {
  const [activeFilterID, setActiveFilterID] = useState(FILE_FILTER.ALL);
  const [searchText, setSearchText] = useState("");
  const files = useMemo(() => {
    const attachedFiles = attachments.map((attachment) => ({
      ...attachment,
      key: attachment.attachmentID || attachment.blobID || attachment.localBlobID,
    }));
    if (internalDataSize == null) return attachedFiles as Attachment[];
    const internalData = {
      key: "internal-data",
      internal: true,
      metadata: { name: i18n._("Internal data"), size: internalDataSize },
    };
    return [...attachedFiles, internalData] as Attachment[];
  }, [attachments, internalDataSize]);
  const visibleFiles = useMemo(() => {
    const searchedName = searchText.trim().toLowerCase();
    return files
      .filter(
        (file) =>
          matchesFilter(file, activeFilterID) &&
          (!searchedName || (file.metadata?.name || "").toLowerCase().includes(searchedName)),
      )
      .sort((left, right) => toTimestamp(right.createdAt) - toTimestamp(left.createdAt));
  }, [files, activeFilterID, searchText]);
  const fileCountByFilter = useMemo(
    () =>
      Object.fromEntries(
        Object.values(FILE_FILTER).map((filterID) => [
          filterID,
          files.filter((file) => matchesFilter(file, filterID)).length,
        ]),
      ),
    [files],
  );
  return {
    hasFiles: files.length > 0,
    visibleFiles,
    fileCountByFilter,
    activeFilterID,
    setActiveFilterID,
    searchText,
    setSearchText,
  };
}
