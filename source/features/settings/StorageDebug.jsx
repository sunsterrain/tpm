import { i18n } from "@lingui/core";
import { useCallback, useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { LocalizedFileSizeFormatter } from "../attachments/LocalizedFileSizeFormatter.ts";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { CompactTableHeaderCell } from "./ui/CompactTableHeaderCell.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import {
  StorageDebugError,
  StorageDebugLoading,
  StorageDebugPage,
  StorageDebugSpinner,
  LargestStorageItemsCard,
  LargestStorageItemsHeader,
} from "./StorageDebugElements.jsx";

import { describeEnvironment, measureLocalStorage } from "./storageReport.ts";
import { StorageEnvironmentRow } from "./StorageEnvironmentRow.jsx";
import { StorageReportRow } from "./StorageReportRow.jsx";

export const StorageDebug = () => {
  const [storageReport, setStorageReport] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [environment, setEnvironment] = useState(null);
  const [isDeleting, setIsDeleting] = useState(null);
  const loadReport = useCallback(async () => {
    try {
      setIsLoading(true);
      const nextEnvironment = await describeEnvironment();
      setEnvironment(nextEnvironment);
      setStorageReport(measureLocalStorage(nextEnvironment));
    } catch (error) {
      console.error("Error analyzing storage:", error);
      setStorageReport(null);
    } finally {
      setIsLoading(false);
    }
  }, []);
  const deleteItem = useCallback(
    async (localItem) => {
      if (localItem?.key) {
        try {
          setIsDeleting(true);
          localStorage.removeItem(localItem.key);
          toast.success(
            i18n._({
              id: "JDsqyg" /* Item deleted. */,
            }),
          );
          await loadReport();
        } catch (error) {
          console.error(error);
          toast.error(
            i18n._({
              id: "VGYec1" /* Failed to delete item. */,
            }),
          );
        } finally {
          setIsDeleting(false);
        }
      }
    },
    [loadReport],
  );
  useEffect(() => {
    loadReport();
  }, [loadReport]);
  if (isLoading)
    return (
      <StorageDebugLoading>
        <StorageDebugSpinner />
      </StorageDebugLoading>
    );
  if (!storageReport)
    return (
      <StorageDebugError>
        {i18n._({
          id: "3Smluc" /* Error loading localStorage data */,
        })}
      </StorageDebugError>
    );
  const totalSizeLabel = LocalizedFileSizeFormatter(storageReport.totalLocalBytes);
  return (
    <StorageDebugPage>
      {environment ? <StorageEnvironmentRow environment={environment} /> : null}
      <LargestStorageItemsCard>
        <LargestStorageItemsHeader>
          <div>
            <Heading scale="sm" weight="medium" tone="grayBody">
              {i18n._({
                id: "E1NZ-o" /* Top 15 localStorage Items */,
              })}
            </Heading>
            <Paragraph scale="xs" tone="grayMuted">
              {i18n._({
                id: "AJZP4o" /* Total: {totalLocalSize} */,
                values: {
                  totalLocalSize: totalSizeLabel,
                },
              })}
            </Paragraph>
          </div>
          <Box tone="grayMuted" textSize="xs">
            {i18n._({
              id: "GFMj49" /* {localItemCount} items */,
              values: {
                localItemCount: storageReport.localItems.length,
              },
            })}
          </Box>
        </LargestStorageItemsHeader>
        <Stack overflow="xAuto">
          <Box as="table" fullWidth textSize="xs">
            <thead>
              <Box as="tr" tone="grayMuted" fill="grayFaint" className="dark:bg-gray-800">
                <CompactTableHeaderCell>#</CompactTableHeaderCell>
                <CompactTableHeaderCell>
                  {i18n._({
                    id: "7sMeHQ" /* Key */,
                  })}
                </CompactTableHeaderCell>
                <CompactTableHeaderCell>
                  {i18n._({
                    id: "Cj2Gtd" /* Size */,
                  })}
                </CompactTableHeaderCell>
                <CompactTableHeaderCell>
                  {i18n._({
                    id: "7L01XJ" /* Actions */,
                  })}
                </CompactTableHeaderCell>
              </Box>
            </thead>
            <tbody
              data-element-id="storage-report-item-list"
              className="divide-y divide-gray-100 dark:divide-gray-700"
            >
              {storageReport.localItems.map((localItem, index) => (
                <StorageReportRow
                  localItem={localItem}
                  position={index + 1}
                  isDeleting={isDeleting}
                  onDelete={deleteItem}
                  key={localItem.key}
                />
              ))}
            </tbody>
          </Box>
        </Stack>
      </LargestStorageItemsCard>
    </StorageDebugPage>
  );
};
