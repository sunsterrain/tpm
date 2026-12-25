import { i18n } from "@lingui/core";
import { useCallback, useEffect, useState } from "react";
import { format } from "date-fns";
import "./icons/LoadingSpinner.jsx";
import { toast } from "react-hot-toast";
import { isIndexedDbAvailable } from "./Storage.jsx";
import { tryParseJson } from "./ChatUtilities.jsx";
import { LocalizedFileSizeFormatter } from "./attachments/LocalizedFileSizeFormatter.jsx";
import { Stack } from "./components/ui/Stack.jsx";

import { WrappingRow } from "./components/ui/WrappingRow.jsx";
import { Text } from "./components/ui/Text.jsx";
import { Heading } from "./components/ui/Heading.jsx";
import { Paragraph } from "./components/ui/Paragraph.jsx";
import { CompactTableHeaderCell } from "./components/common/CompactTableHeaderCell.jsx";
import { PaddedCellCompact } from "./components/common/PaddedCellCompact.jsx";
import { Box } from "./components/ui/Box.jsx";
import { Button } from "./components/ui/Button.jsx";
import { TableCell } from "./components/ui/TableCell.jsx";
import {
  BrowserInfoRow,
  ErrorLoadingLocalStorageDataCard,
  StorageDebugLoading,
  StorageDebugPage,
  StorageDebugSpinner,
  StorageKeyLabel,
  StorageKeyText,
  Top15LocalStorageItemsCard,
  Top15LocalStorageItemsRow,
} from "./StorageDebugElements.jsx";
const StorageDebug = () => {
  const [storageReport, setStorageReport] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [uRL, setURL] = useState(null);
  const [isDisabled, setIsDisabled] = useState(null);
  const loadReport = useCallback(async () => {
    try {
      setIsLoading(true);
      const userAgent = navigator.userAgent;
      let browser = i18n._({
        id: "Ef7StM" /* Unknown */,
      });
      let version = "";
      if (userAgent.includes("Firefox/")) {
        browser = "Firefox";
        version = userAgent.match(/Firefox\/([\d.]+)/)?.[1] || "";
      } else if (userAgent.includes("Edg/")) {
        browser = "Edge";
        version = userAgent.match(/Edg\/([\d.]+)/)?.[1] || "";
      } else if (userAgent.includes("Chrome/")) {
        browser = "Chrome";
        version = userAgent.match(/Chrome\/([\d.]+)/)?.[1] || "";
      } else if (
        userAgent.includes("Safari/") &&
        !userAgent.includes("Chrome")
      ) {
        browser = "Safari";
        version = userAgent.match(/Version\/([\d.]+)/)?.[1] || "";
      }
      const browserInfo = {
        browser,
        version,
        platform: navigator.platform,
      };
      const localStorageAvailable = (() => {
        try {
          localStorage.setItem("__test__", "__test__");
          localStorage.removeItem("__test__");
          return true;
        } catch (error) {
          return false;
        }
      })();
      const isIndexedDbAvailableResult = await isIndexedDbAvailable();
      setURL({
        browser: `${browserInfo.browser} ${browserInfo.version}`,
        platform: browserInfo.platform,
        hostname: window.location.hostname,
        port: window.location.port,
        protocol: window.location.protocol,
        localStorageAvailable,
        indexedDBAvailable: isIndexedDbAvailableResult,
      });
      let localItems = [];
      if (localStorageAvailable) {
        Object.keys(localStorage || {}).forEach((key) => {
          const storedValue = localStorage.getItem(key) || "";
          const size = new Blob([storedValue]).size;
          const startsWithPrefix = key.startsWith("CHAT_");
          const isBlobKey = key.startsWith("BLOB_");
          const tryParseJsonResult = startsWithPrefix
            ? tryParseJson(storedValue)
            : null;
          localItems.push({
            key,
            sizeInBytes: size,
            isChatKey: startsWithPrefix,
            isBlobKey,
            data: tryParseJsonResult,
            label: startsWithPrefix
              ? tryParseJsonResult?.chatTitle ||
                tryParseJsonResult?.title ||
                i18n._({
                  id: "Ds-arr" /* Untitled chat */,
                })
              : isBlobKey
                ? i18n._({
                    id: "gsYOOC" /* File Blob Data */,
                  })
                : i18n._({
                    id: "6v3MGH" /* Required data */,
                  }),
          });
        });
      }
      localItems.sort((left, right) => right.sizeInBytes - left.sizeInBytes);
      localItems = localItems.slice(0, 15);
      const total = localItems.reduce(
        (accumulator, item) => accumulator + item.sizeInBytes,
        0,
      );
      setStorageReport({
        localItems,
        totalLocalBytes: total,
      });
    } catch (error) {
      console.error("Error analyzing storage:", error);
      setStorageReport(null);
    } finally {
      setIsLoading(false);
    }
  }, []);
  const handleAppendChild = useCallback(async (localItemData) => {
    if (!localItemData) return;
    const date = new Date();
    const text = window.location.hostname ? `_${window.location.hostname}` : "";
    const fileName = `${format(date, "yyyyMMdd_HHmmss")}${text}_chat.json`;
    const blob = new Blob(
      [
        JSON.stringify({
          data: {
            chats: [localItemData],
          },
        }),
      ],
      {
        type: "application/json",
      },
    );
    const objectUrl = URL.createObjectURL(blob);
    const element = document.createElement("a");
    element.setAttribute("href", objectUrl);
    element.setAttribute("download", fileName);
    document.body.appendChild(element);
    element.click();
    element.remove();
    URL.revokeObjectURL(objectUrl);
  }, []);
  const handleDownload = useCallback(
    async (event) => {
      if (event?.key) {
        try {
          setIsDisabled(true);
          localStorage.removeItem(event.key);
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
          setIsDisabled(false);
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
      <ErrorLoadingLocalStorageDataCard>
        {i18n._({
          id: "3Smluc" /* Error loading localStorage data */,
        })}
      </ErrorLoadingLocalStorageDataCard>
    );
  const LocalizedFileSizeFormatterResult = LocalizedFileSizeFormatter(
    storageReport.totalLocalBytes,
  );
  const length = storageReport.localItems.length;
  return (
    <StorageDebugPage>
      {uRL ? (
        <BrowserInfoRow>
          <span>
            <Text tone="faintGray">
              {i18n._({
                id: "jCqIvz" /* Browser: */,
              })}
            </Text>{" "}
            {uRL.browser}
          </span>
          <span>
            <Text tone="faintGray">
              {i18n._({
                id: "Ub5E2C" /* Platform: */,
              })}
            </Text>{" "}
            {uRL.platform}
          </span>
          <span>
            <Text tone="faintGray">
              {i18n._({
                id: "zwE9Td" /* Host: */,
              })}
            </Text>{" "}
            {uRL.hostname}
            {uRL.port ? `:${uRL.port}` : ""}
          </span>
          <span>
            <Text tone="faintGray">
              {i18n._({
                id: "eOtMnD" /* LocalStorage: */,
              })}
            </Text>{" "}
            <Text tone={uRL.localStorageAvailable ? "positive" : "danger"}>
              {uRL.localStorageAvailable ? "✓" : "✗"}
            </Text>
          </span>
          <span>
            <Text tone="faintGray">
              {i18n._({
                id: "bV4ePT" /* IndexedDB: */,
              })}
            </Text>{" "}
            <Text tone={uRL.indexedDBAvailable ? "positive" : "danger"}>
              {uRL.indexedDBAvailable ? "✓" : "✗"}
            </Text>
          </span>
        </BrowserInfoRow>
      ) : null}
      <Top15LocalStorageItemsCard>
        <Top15LocalStorageItemsRow>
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
                  totalLocalSize: LocalizedFileSizeFormatterResult,
                },
              })}
            </Paragraph>
          </div>
          <Box tone="grayMuted" textSize="xs">
            {i18n._({
              id: "GFMj49" /* {localItemCount} items */,
              values: {
                localItemCount: length,
              },
            })}
          </Box>
        </Top15LocalStorageItemsRow>
        <Stack overflow="xAuto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400">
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
              </tr>
            </thead>
            <tbody
              data-element-id="storage-report-item-list"
              className="divide-y divide-gray-100 dark:divide-gray-700"
            >
              {storageReport.localItems.map((localItem, index) => (
                <tr
                  data-element-id="storage-report-item"
                  data-element-key={localItem.key}
                  className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  key={localItem.key}
                >
                  <TableCell tone="grayMuted" px="3" py="2">
                    {index + 1}
                  </TableCell>
                  <PaddedCellCompact>
                    <StorageKeyText title={localItem.key}>
                      {localItem.key}
                    </StorageKeyText>
                    <StorageKeyLabel>{localItem.label}</StorageKeyLabel>
                  </PaddedCellCompact>
                  <TableCell tone="grayLight" px="3" py="2">
                    {LocalizedFileSizeFormatter(localItem.sizeInBytes)}
                  </TableCell>
                  <PaddedCellCompact>
                    {localItem.isChatKey || localItem.isBlobKey ? (
                      <WrappingRow gap="2">
                        {localItem.isChatKey ? (
                          <Button
                            data-element-id="storage-report-export-chat-button"
                            type="button"
                            scale="xs"
                            tone="accent"
                            underlineOnHover
                            onClick={() => handleAppendChild(localItem.data)}
                          >
                            {i18n._({
                              id: "GS-Mus" /* Export */,
                            })}
                          </Button>
                        ) : null}
                        <Button
                          data-element-id="storage-report-delete-item-button"
                          type="button"
                          scale="xs"
                          tone="red"
                          underlineOnHover
                          disabled={isDisabled}
                          onClick={() => handleDownload(localItem)}
                        >
                          {i18n._({
                            id: "cnGeoo" /* Delete */,
                          })}
                        </Button>
                      </WrappingRow>
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                  </PaddedCellCompact>
                </tr>
              ))}
            </tbody>
          </table>
        </Stack>
      </Top15LocalStorageItemsCard>
    </StorageDebugPage>
  );
};
export { StorageDebug };
