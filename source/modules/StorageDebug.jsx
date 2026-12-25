import { i18n } from "@lingui/core";
import { useCallback, useEffect, useState } from "react";
import { format } from "date-fns";
import "./icons/LoadingSpinner.jsx";
import { toast } from "react-hot-toast";
import { isIndexedDbAvailable } from "./Storage.jsx";
import { tryParseJson } from "./ChatUtilities.jsx";
import { LocalizedFileSizeFormatter } from "./attachments/LocalizedFileSizeFormatter.jsx";
import { Stack } from "./components/ui/Stack.jsx";
import { SplitRow } from "./components/ui/SplitRow.jsx";
import { WrappingRow } from "./components/ui/WrappingRow.jsx";
import { Text } from "./components/ui/Text.jsx";
import { Heading } from "./components/ui/Heading.jsx";
import { Paragraph } from "./components/ui/Paragraph.jsx";
import { CompactTableHeaderCell } from "./components/common/CompactTableHeaderCell.jsx";
import { PaddedCellCompact } from "./components/common/PaddedCellCompact.jsx";
const StorageDebug = () => {
  const [state, setState] = useState(null);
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
      let items = [];
      if (localStorageAvailable) {
        Object.keys(localStorage || {}).forEach((key) => {
          const storedValue = localStorage.getItem(key) || "";
          const size = new Blob([storedValue]).size;
          const startsWithPrefix = key.startsWith("CHAT_");
          const startsWithPrefix2 = key.startsWith("BLOB_");
          const tryParseJsonResult = startsWithPrefix
            ? tryParseJson(storedValue)
            : null;
          items.push({
            key,
            sizeInBytes: size,
            isChatKey: startsWithPrefix,
            isBlobKey: startsWithPrefix2,
            data: tryParseJsonResult,
            label: startsWithPrefix
              ? tryParseJsonResult?.chatTitle ||
                tryParseJsonResult?.title ||
                i18n._({
                  id: "Ds-arr" /* Untitled chat */,
                })
              : startsWithPrefix2
                ? i18n._({
                    id: "gsYOOC" /* File Blob Data */,
                  })
                : i18n._({
                    id: "6v3MGH" /* Required data */,
                  }),
          });
        });
      }
      items.sort((left, right) => right.sizeInBytes - left.sizeInBytes);
      items = items.slice(0, 15);
      const total = items.reduce(
        (accumulator, item) => accumulator + item.sizeInBytes,
        0,
      );
      setState({
        localItems: items,
        totalLocalBytes: total,
      });
    } catch (error) {
      console.error("Error analyzing storage:", error);
      setState(null);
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
      <Stack layout="row" align="center" justify="center" className="h-48">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 dark:border-blue-400" />
      </Stack>
    );
  if (!state)
    return (
      <div className="p-2 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 text-sm rounded">
        {i18n._({
          id: "3Smluc" /* Error loading localStorage data */,
        })}
      </div>
    );
  const LocalizedFileSizeFormatterResult = LocalizedFileSizeFormatter(
    state.totalLocalBytes,
  );
  const length = state.localItems.length;
  return (
    <Stack className="max-w-4xl" mx="auto" padding="2" space="4">
      {uRL ? (
        <div className="bg-gray-100 dark:bg-gray-800 rounded px-3 py-2 text-xs text-gray-600 dark:text-gray-300 flex flex-wrap gap-x-4 gap-y-1">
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
            <span
              className={
                uRL.localStorageAvailable
                  ? "text-green-600 dark:text-green-400"
                  : "text-red-600 dark:text-red-400"
              }
            >
              {uRL.localStorageAvailable ? "✓" : "✗"}
            </span>
          </span>
          <span>
            <Text tone="faintGray">
              {i18n._({
                id: "bV4ePT" /* IndexedDB: */,
              })}
            </Text>{" "}
            <span
              className={
                uRL.indexedDBAvailable
                  ? "text-green-600 dark:text-green-400"
                  : "text-red-600 dark:text-red-400"
              }
            >
              {uRL.indexedDBAvailable ? "✓" : "✗"}
            </span>
          </span>
        </div>
      ) : null}
      <div className="bg-white dark:bg-gray-900 rounded shadow-sm">
        <SplitRow
          px="3"
          py="2"
          className="bg-gray-50 dark:bg-gray-800"
          borderBottom
          extraClassName="dark:border-gray-700"
        >
          <div>
            <Heading
              scale="sm"
              weight="medium"
              className="text-gray-700 dark:text-gray-200"
            >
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
          <div className="text-xs text-gray-500 dark:text-gray-400">
            {i18n._({
              id: "GFMj49" /* {localItemCount} items */,
              values: {
                localItemCount: length,
              },
            })}
          </div>
        </SplitRow>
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
              {state.localItems.map((localItem, index) => (
                <tr
                  data-element-id="storage-report-item"
                  data-element-key={localItem.key}
                  className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  key={localItem.key}
                >
                  <td className="px-3 py-2 text-gray-500 dark:text-gray-400">
                    {index + 1}
                  </td>
                  <PaddedCellCompact>
                    <div
                      className="font-medium text-gray-700 dark:text-gray-200 truncate max-w-[220px]"
                      title={localItem.key}
                    >
                      {localItem.key}
                    </div>
                    <div className="text-[11px] text-gray-400 truncate max-w-[220px]">
                      {localItem.label}
                    </div>
                  </PaddedCellCompact>
                  <td className="px-3 py-2 text-gray-600 dark:text-gray-300">
                    {LocalizedFileSizeFormatter(localItem.sizeInBytes)}
                  </td>
                  <PaddedCellCompact>
                    {localItem.isChatKey || localItem.isBlobKey ? (
                      <WrappingRow gap="2">
                        {localItem.isChatKey ? (
                          <button
                            data-element-id="storage-report-export-chat-button"
                            type="button"
                            className="text-blue-600 hover:underline text-xs"
                            onClick={() => handleAppendChild(localItem.data)}
                          >
                            {i18n._({
                              id: "GS-Mus" /* Export */,
                            })}
                          </button>
                        ) : null}
                        <button
                          data-element-id="storage-report-delete-item-button"
                          type="button"
                          className="text-red-600 hover:underline text-xs"
                          disabled={isDisabled}
                          onClick={() => handleDownload(localItem)}
                        >
                          {i18n._({
                            id: "cnGeoo" /* Delete */,
                          })}
                        </button>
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
      </div>
    </Stack>
  );
};
export { StorageDebug };
