import "react/jsx-runtime";
import { i18n } from "@lingui/core";
import * as React from "react";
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
  let [state, setState] = React.useState(null),
    [flag, setFlag] = React.useState(true),
    [state2, setState2] = React.useState(null),
    [isDisabled, setIsDisabled] = React.useState(null),
    callback = React.useCallback(async () => {
      try {
        let text, text2, text3;
        setFlag(true);
        let value =
            ((text = navigator.userAgent),
            (text2 = i18n._({
              id: "Ef7StM",
            })),
            (text3 = ""),
            text.includes("Firefox/")
              ? ((text2 = "Firefox"),
                (text3 = text.match(/Firefox\/([\d.]+)/)?.[1] || ""))
              : text.includes("Edg/")
                ? ((text2 = "Edge"),
                  (text3 = text.match(/Edg\/([\d.]+)/)?.[1] || ""))
                : text.includes("Chrome/")
                  ? ((text2 = "Chrome"),
                    (text3 = text.match(/Chrome\/([\d.]+)/)?.[1] || ""))
                  : text.includes("Safari/") &&
                    !text.includes("Chrome") &&
                    ((text2 = "Safari"),
                    (text3 = text.match(/Version\/([\d.]+)/)?.[1] || "")),
            {
              browser: text2,
              version: text3,
              platform: navigator.platform,
            }),
          value2 = (() => {
            try {
              localStorage.setItem("__test__", "__test__");
              localStorage.removeItem("__test__");
              return true;
            } catch (error) {
              return false;
            }
          })(),
          isIndexedDbAvailableResult = await isIndexedDbAvailable();
        setState2({
          browser: `${value.browser} ${value.version}`,
          platform: value.platform,
          hostname: window.location.hostname,
          port: window.location.port,
          protocol: window.location.protocol,
          localStorageAvailable: value2,
          indexedDBAvailable: isIndexedDbAvailableResult,
        });
        let items = [];
        value2 &&
          Object.keys(localStorage || {}).forEach((item) => {
            let storedValue = localStorage.getItem(item) || "",
              size = new Blob([storedValue]).size,
              startsWithPrefix = item.startsWith("CHAT_"),
              startsWithPrefix2 = item.startsWith("BLOB_"),
              tryParseJsonResult = startsWithPrefix
                ? tryParseJson(storedValue)
                : null;
            items.push({
              key: item,
              sizeInBytes: size,
              isChatKey: startsWithPrefix,
              isBlobKey: startsWithPrefix2,
              data: tryParseJsonResult,
              label: startsWithPrefix
                ? tryParseJsonResult?.chatTitle ||
                  tryParseJsonResult?.title ||
                  i18n._({
                    id: "Ds-arr",
                  })
                : startsWithPrefix2
                  ? i18n._({
                      id: "gsYOOC",
                    })
                  : i18n._({
                      id: "6v3MGH",
                    }),
            });
          });
        items.sort((left, right) => right.sizeInBytes - left.sizeInBytes);
        let total = (items = items.slice(0, 15)).reduce(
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
        setFlag(false);
      }
    }, []),
    callback2 = React.useCallback(async (value) => {
      if (!value) return;
      let date = new Date(),
        text = window.location.hostname ? `_${window.location.hostname}` : "",
        text2 = `${format(date, "yyyyMMdd_HHmmss")}${text}_chat.json`,
        blob = new Blob(
          [
            JSON.stringify({
              data: {
                chats: [value],
              },
            }),
          ],
          {
            type: "application/json",
          },
        ),
        objectUrl = URL.createObjectURL(blob),
        element = document.createElement("a");
      element.setAttribute("href", objectUrl);
      element.setAttribute("download", text2);
      document.body.appendChild(element);
      element.click();
      element.remove();
      URL.revokeObjectURL(objectUrl);
    }, []),
    callback3 = React.useCallback(
      async (event) => {
        if (event?.key)
          try {
            setIsDisabled(true);
            localStorage.removeItem(event.key);
            toast.success(
              i18n._({
                id: "JDsqyg",
              }),
            );
            await callback();
          } catch (error) {
            console.error(error);
            toast.error(
              i18n._({
                id: "VGYec1",
              }),
            );
          } finally {
            setIsDisabled(false);
          }
      },
      [callback],
    );
  React.useEffect(() => {
    callback();
  }, [callback]);
  if (flag)
    return (
      <Stack layout="row" align="center" justify="center" className="h-48">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 dark:border-blue-400" />
      </Stack>
    );
  if (!state)
    return (
      <div className="p-2 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 text-sm rounded">
        {i18n._({
          id: "3Smluc",
        })}
      </div>
    );
  let LocalizedFileSizeFormatterResult = LocalizedFileSizeFormatter(
      state.totalLocalBytes,
    ),
    length = state.localItems.length;
  return (
    <Stack className="max-w-4xl" mx="auto" padding="2" space="4">
      {state2 ? (
        <div className="bg-gray-100 dark:bg-gray-800 rounded px-3 py-2 text-xs text-gray-600 dark:text-gray-300 flex flex-wrap gap-x-4 gap-y-1">
          <span>
            <Text tone="faintGray">
              {i18n._({
                id: "jCqIvz",
              })}
            </Text>{" "}
            {state2.browser}
          </span>
          <span>
            <Text tone="faintGray">
              {i18n._({
                id: "Ub5E2C",
              })}
            </Text>{" "}
            {state2.platform}
          </span>
          <span>
            <Text tone="faintGray">
              {i18n._({
                id: "zwE9Td",
              })}
            </Text>{" "}
            {state2.hostname}
            {state2.port ? `:${state2.port}` : ""}
          </span>
          <span>
            <Text tone="faintGray">
              {i18n._({
                id: "eOtMnD",
              })}
            </Text>{" "}
            <span
              className={
                state2.localStorageAvailable
                  ? "text-green-600 dark:text-green-400"
                  : "text-red-600 dark:text-red-400"
              }
            >
              {state2.localStorageAvailable ? "✓" : "✗"}
            </span>
          </span>
          <span>
            <Text tone="faintGray">
              {i18n._({
                id: "bV4ePT",
              })}
            </Text>{" "}
            <span
              className={
                state2.indexedDBAvailable
                  ? "text-green-600 dark:text-green-400"
                  : "text-red-600 dark:text-red-400"
              }
            >
              {state2.indexedDBAvailable ? "✓" : "✗"}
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
                id: "E1NZ-o",
              })}
            </Heading>
            <Paragraph scale="xs" tone="grayMuted">
              {i18n._({
                id: "AJZP4o",
                values: {
                  totalLocalSize: LocalizedFileSizeFormatterResult,
                },
              })}
            </Paragraph>
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400">
            {i18n._({
              id: "GFMj49",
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
                    id: "7sMeHQ",
                  })}
                </CompactTableHeaderCell>
                <CompactTableHeaderCell>
                  {i18n._({
                    id: "Cj2Gtd",
                  })}
                </CompactTableHeaderCell>
                <CompactTableHeaderCell>
                  {i18n._({
                    id: "7L01XJ",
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
                            onClick={() => callback2(localItem.data)}
                          >
                            {i18n._({
                              id: "GS-Mus",
                            })}
                          </button>
                        ) : null}
                        <button
                          data-element-id="storage-report-delete-item-button"
                          type="button"
                          className="text-red-600 hover:underline text-xs"
                          disabled={isDisabled}
                          onClick={() => callback3(localItem)}
                        >
                          {i18n._({
                            id: "cnGeoo",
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
