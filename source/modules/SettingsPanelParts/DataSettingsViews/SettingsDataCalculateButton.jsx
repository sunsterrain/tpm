import { ObjectPathPatcher } from "../../ui/ObjectPathPatcher.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import {
  message_nDSZq,
  exportSectionOptions,
  exportSectionDataGroups,
  ZipBatchWriter,
  collectBlobEntries,
  DELETE_ALL_CONFIRM_TEXT as e3,
  SettingsArchivedChatsViewButtonView,
} from "../../SettingsPanel.jsx";
import { fetchPresignedBlob } from "../../attachments/PresignedResourceFetch.jsx";
import { getAllBlobIDs, getBlob } from "../../ChatStorage.jsx";
import { IS_TYPINGMIND_MAC_APP } from "../../ChatUtilities.jsx";
import { readZipEntryAsString } from "../../ChatUtilities.jsx";
import {
  OpenInNewIcon,
  ImportIcon,
  ServerIcon,
  SaveDownloadIcon,
} from "../../icons/ReactIconsMediumPack.jsx";
import { i18n as CoreI18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { format } from "date-fns";
import * as ObjectSizeof from "object-sizeof";
import * as FastJsonStableStringify from "fast-json-stable-stringify";
import { Text } from "../../components/ui/Text.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
import { RedBlock } from "../../components/common/RedBlock.jsx";
import { TextLink } from "../../components/ui/TextLink.jsx";
import { Field } from "../../components/ui/Field.jsx";
export function SettingsDataCalculateButton({
  title,
  x: value,
  eP: eP2,
  g: callback,
  eD: eD2,
  p: value2,
  eg: eg2,
  eC: eC2,
  eS: eS2,
  eM: eM2,
  onImportData,
  i18n,
  eu: eu2,
  allowImportFromOpenAI,
  ej: ej2,
  eb: eb2,
  eL: eL2,
  ef: ef2,
  exportSelections,
  setExportSelections,
  eA: eA2,
  eI: eI2,
  eT: eT2,
  ew: ew2,
  d: value3,
  ev: ev2,
  eO: eO2,
  ek: ek2,
  e_: e_2,
  ec: ec2,
  ex: ex2,
  em: em2,
  clearAllLocalData,
  eE: eE2,
  onViewArchivedChats,
}) {
  return (
    <div>
      {title ? (
        <Text as="h3" scale="xl" weight="bold" mb="4">
          {title}
        </Text>
      ) : null}
      {value ? (
        <Stack
          mb="4"
          dangerouslySetInnerHTML={{
            __html:
              CoreI18n._({
                id: "tdX-tp",
              }) +
              " " +
              eP2.join(", "),
          }}
        />
      ) : (
        <Button
          data-element-id="settings-data-calculate-button"
          onClick={() => {
            callback(true);
            setTimeout(() => {
              eD2();
            }, 500);
          }}
          variant="link"
          weight="semibold"
          layout="inlineRow"
          gap="2"
          className="justify-start disabled:text-gray-500 disabled:hover:no-underline"
          disabled={value2}
        >
          {value2 ? <LoadingSpinner /> : <span>→</span>}
          <span>
            <Trans id="k4hw1m" />
          </span>
        </Button>
      )}
      <Stack my="4" layout="row" align="center" wrapItems gap="2">
        <Button
          data-element-id="settings-data-export-button"
          onClick={() => eg2((value4) => !value4)}
          type="button"
          variant="primary"
          rounded="md"
          weight="medium"
          layout="inlineRow"
          focusRing
          transition="colors"
          scale="sm"
          padding="mini"
          disabledCursor
          disabled={eC2}
        >
          <OpenInNewIcon className="w-4 h-4 me-2" />
          <span>
            <Trans id="GS-Mus" />
          </span>
        </Button>
        <Button
          data-element-id="settings-data-import-button"
          type="button"
          onClick={() => {
            let element = document.createElement("input");
            element.type = "file";
            element.accept = ["application/json", "application/zip"];
            element.onchange = async (event) => {
              let value4 = event.target.files[0];
              if (value4) {
                eS2(true);
                eM2("");
                try {
                  if (
                    value4.name.endsWith(".zip") ||
                    value4.type === "application/zip"
                  ) {
                    let zipEntryAsString = await readZipEntryAsString(
                      value4,
                      "data.json",
                    );
                    try {
                      let parsed = JSON.parse(zipEntryAsString);
                      if (parsed.data?.chats?.chunks) {
                        let items = [];
                        for (let item of parsed.data.chats.chunks) {
                          let zipEntryAsString2 = await readZipEntryAsString(
                            value4,
                            item,
                          );
                          try {
                            let parsed2 = JSON.parse(zipEntryAsString2);
                            Array.isArray(parsed2)
                              ? items.push(...parsed2)
                              : console.warn(
                                  "Invalid chunk data, expected array:",
                                  parsed2,
                                );
                          } catch (error) {
                            console.error(
                              "Failed to parse chunk JSON:",
                              error,
                              item,
                            );
                          }
                        }
                        parsed.data.chats = items;
                      }
                      onImportData({
                        success: parsed,
                        attachmentsFile: value4,
                      });
                    } catch (error) {
                      console.error("import error", error);
                      eM2(i18n._(message_nDSZq));
                    }
                  } else {
                    let fileReader = new FileReader();
                    fileReader.onload = (event2) => {
                      let result = event2.target.result;
                      try {
                        let parsed = JSON.parse(result);
                        onImportData({
                          success: parsed,
                        });
                      } catch (error) {
                        console.error(error);
                        eM2(i18n._(message_nDSZq));
                      } finally {
                        eS2(false);
                      }
                    };
                    fileReader.readAsText(value4);
                    return;
                  }
                } catch (error) {
                  console.error(error);
                  eM2(i18n._(message_nDSZq));
                } finally {
                  eS2(false);
                }
              }
            };
            element.click();
          }}
          variant="primary"
          rounded="md"
          weight="medium"
          layout="inlineRow"
          focusRing
          transition="colors"
          scale="sm"
          padding="mini"
          disabledCursor
          disabled={eC2}
        >
          <ImportIcon className="w-4 h-4 me-2" />
          <span>
            <Trans id="l3s5ri" />
          </span>
        </Button>
        <Button
          data-element-id="settings-data-delete-all-button"
          type="button"
          onClick={() => eu2(true)}
          rounded="md"
          weight="medium"
          layout="inlineRow"
          focusRing
          transition="colors"
          scale="sm"
          padding="mini"
          border
          disabledCursor
          className="border-transparent shadow-sm text-white bg-orange-600 hover:bg-orange-700 focus:ring-orange-500 disabled:bg-gray-400"
          disabled={eC2}
        >
          <ServerIcon className="w-4 h-4 me-2" />
          <span>
            <Trans id="mP_ptm" />
          </span>
        </Button>
        {allowImportFromOpenAI ? (
          <Stack fullWidth layout="row" align="center" gap="2" wrapItems>
            <Button
              data-element-id="settings-data-import-openai-button"
              type="button"
              onClick={() => {
                let element = document.createElement("input");
                element.type = "file";
                element.accept = "application/json";
                element.onchange = (event) => {
                  let value4 = event.target.files[0];
                  if (!value4) return;
                  eS2(true);
                  eM2("");
                  let fileReader = new FileReader();
                  fileReader.onload = (event2) => {
                    let result = event2.target.result;
                    try {
                      let parsed = JSON.parse(result),
                        { failedChats, validChats } = ((items) => {
                          if (!items?.length)
                            throw Error("Invalid or empty data");
                          let mapped = items.map((item) => {
                            try {
                              let items2 = [],
                                value5 = item.mapping[item.current_node];
                              do {
                                let role = value5.message.author.role,
                                  content = value5.message.content,
                                  joined = content?.parts
                                    ?.filter(Boolean)
                                    .join("\n");
                                if (
                                  ["user", "assistant"].includes(role) &&
                                  joined
                                ) {
                                  let value6 = value5.message.create_time
                                      ? new Date(
                                          1e3 * value5.message.create_time,
                                        )
                                      : new Date(),
                                    value7 = value5.update_time
                                      ? new Date(1e3 * value5.update_time)
                                      : value6;
                                  items2.unshift({
                                    id: value5.id,
                                    role,
                                    content: joined,
                                    createdAt: value6,
                                    updatedAt: value7,
                                  });
                                }
                                value5 = item.mapping[value5.parent];
                              } while (value5.parent);
                              return {
                                chatID: item.id,
                                chatTitle: item.title,
                                createdAt: new Date(1e3 * item.create_time),
                                updatedAt: new Date(
                                  1e3 * (item.update_time || item.create_time),
                                ),
                                messages: items2,
                              };
                            } catch (error) {
                              console.error(
                                "import from openai failed:",
                                error,
                                item,
                              );
                              return {
                                failed: true,
                                item: item,
                              };
                            }
                          });
                          return {
                            failedChats: mapped
                              .filter((item) => item.failed)
                              .map((item) => item.item),
                            validChats: mapped.filter((item) => !item.failed),
                          };
                        })(parsed);
                      onImportData({
                        success: {
                          data: {
                            chats: validChats,
                          },
                        },
                        fail: failedChats,
                      });
                    } catch (error) {
                      console.error(error);
                      eM2(i18n._(message_nDSZq));
                    } finally {
                      eS2(false);
                    }
                  };
                  fileReader.readAsText(value4);
                };
                element.click();
              }}
              variant="primary"
              rounded="md"
              weight="medium"
              layout="inlineRow"
              focusRing
              transition="colors"
              scale="sm"
              padding="mini"
              wrap="nowrap"
              disabledCursor
              disabled={eC2}
            >
              <ImportIcon className="w-4 h-4 me-2" />
              <span>
                <Trans id="-wwQdk" />
              </span>
            </Button>
            <button
              data-element-id="settings-data-openai-guide-button"
              onClick={() => ej2((value4) => !value4)}
              className="text-blue-500 hover:text-blue-700 text-center"
            >
              <Trans id="IHD_ra" />
            </button>
          </Stack>
        ) : null}
      </Stack>
      {eb2 && (
        <Stack my="4">
          <Text as="h3" weight="bold">
            <Trans id="7ONgDR" />
          </Text>
          <Stack mt="2" layout="wrap" align="center" gapX="6" gapY="2">
            <img src="/assets/openai-guide/1.png" width={3136} height={1764} />
            <img src="/assets/openai-guide/2.png" width={3136} height={1764} />
            <img src="/assets/openai-guide/3.png" width={3136} height={1764} />
          </Stack>
        </Stack>
      )}
      {eC2 && eL2 ? (
        <Stack my="2" textSize="sm" className="text-blue-500">
          {eL2}
        </Stack>
      ) : null}
      {ef2 && (
        <Stack my="4">
          <Text as="h3" weight="bold">
            <Trans id="iTDzyV" />
          </Text>
          <ResponsiveGrid
            columns={{
              base: 1,
              xs: 2,
            }}
            gapX={6}
            gapY={2}
            mt="2"
            fullWidth
          >
            {exportSectionOptions.map((exportSectionOption) => (
              <label
                className="flex items-center space-x-2"
                key={exportSectionOption.id}
              >
                <input
                  data-element-id="settings-data-export-option-checkbox"
                  data-element-key={exportSectionOption.id}
                  type="checkbox"
                  className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-600 disabled:bg-gray-400 disabled:cursor-default disabled:hover:bg-gray-400"
                  checked={exportSelections[exportSectionOption.id] ?? false}
                  onChange={() => {
                    var id;
                    id = exportSectionOption.id;
                    return void setExportSelections({
                      ...exportSelections,
                      [id]: !(exportSelections[id] ?? true),
                    });
                  }}
                  disabled={eC2}
                />
                <span>{exportSectionOption.label}</span>
              </label>
            ))}
          </ResponsiveGrid>
          <Button
            data-element-id="settings-data-download-button"
            onClick={() => {
              eS2(true);
              eA2([]);
              eM2("");
              eI2(
                CoreI18n._({
                  id: "lWjDDe",
                }),
              );
              setTimeout(async () => {
                try {
                  let eT2Result = await eT2(),
                    record = {};
                  exportSectionDataGroups.forEach((exportSectionDataGroup) => {
                    exportSelections[exportSectionDataGroup.section] &&
                      exportSectionDataGroup.data.forEach((item) => {
                        record[item] = eT2Result[item];
                      });
                  });
                  if (
                    !Object.keys(record).some((item) =>
                      Array.isArray(record[item])
                        ? record[item].length > 0
                        : !!record[item],
                    )
                  )
                    return void eM2(
                      CoreI18n._({
                        id: "Amd0C9",
                      }),
                    );
                  let value4 = {
                    data: record,
                  };
                  if (IS_TYPINGMIND_MAC_APP) ew2(value4);
                  else {
                    let date = new Date(),
                      text =
                        value3.serverHostConfig?.displayBrand ===
                          "TypingMind" ||
                        value3.serverHostConfig?.displayBrand === "Typing Mind"
                          ? "_typingmind"
                          : value3.serverHostConfig?.subdomain
                            ? "_" + value3.serverHostConfig?.subdomain
                            : "",
                      text2 = `${format(date, "yyyyMMdd_HHmmss")}${text}_export.zip`,
                      zipBatchWriter = new ZipBatchWriter();
                    if (exportSelections.attachments) {
                      for (let item of (eI2(
                        CoreI18n._({
                          id: "HSySZo",
                        }),
                      ),
                      await getAllBlobIDs()))
                        zipBatchWriter.queueFile(
                          `attachments/${item}.blob`,
                          async () => await getBlob(item),
                        );
                      let blobEntries = await collectBlobEntries(value4.data);
                      for (
                        let index = 0;
                        index < blobEntries.length;
                        index += 10
                      ) {
                        let length = blobEntries.length;
                        eI2(
                          CoreI18n._({
                            id: "EZadyq",
                            values: {
                              batchStart: index,
                              syncedAttachmentCount: length,
                            },
                          }),
                        );
                        let sliced = blobEntries.slice(index, index + 10);
                        await Promise.all(
                          sliced.map(async (item) => {
                            if (!item.sync?.url)
                              return void console.warn(
                                "Skipping synced attachment export because access URL is missing:",
                                item,
                              );
                            try {
                              let presignedBlob = await fetchPresignedBlob(
                                  item.sync.url,
                                ),
                                { localBlobID, metadata, blobPaths } = item;
                              for (let blobPath of blobPaths)
                                ObjectPathPatcher({
                                  object: value4.data,
                                  path: blobPath,
                                  patch: () => ({
                                    metadata: {
                                      ...(metadata || {}),
                                      localBlobID,
                                    },
                                    sync: null,
                                  }),
                                });
                              zipBatchWriter.queueFile(
                                `attachments/${item.localBlobID}.blob`,
                                async () => presignedBlob,
                                {
                                  mimeType:
                                    item.metadata?.type ||
                                    "application/octet-stream",
                                },
                              );
                            } catch (error) {
                              console.warn(
                                "Skipping synced attachment export because download failed:",
                                item,
                                error,
                              );
                            }
                          }),
                        );
                      }
                    }
                    if (Array.isArray(value4.data.chats)) {
                      let items = ((
                        value5,
                        { chunkSize = 500, maxJSONSize = 0x6400000 } = {},
                      ) => {
                        if (!Array.isArray(value5) || value5.length === 0)
                          return value5;
                        let items2 = [],
                          number = 0;
                        for (; number < value5.length; ) {
                          let value6 = Math.min(
                              number + chunkSize,
                              value5.length,
                            ),
                            sliced = value5.slice(number, value6),
                            value7 = (0, ObjectSizeof.default)(sliced);
                          for (; value7 > maxJSONSize && sliced.length > 1; ) {
                            value6 = number + Math.floor(sliced.length / 2);
                            sliced = value5.slice(number, value6);
                            value7 = (0, ObjectSizeof.default)(sliced);
                          }
                          value7 > maxJSONSize &&
                            sliced.length === 1 &&
                            console.warn(
                              `Single item at index ${number} exceeds size limit (${value7} bytes)`,
                            );
                          items2.push(sliced);
                          number = value6;
                        }
                        return items2;
                      })(value4.data.chats);
                      if (items.length > 1) {
                        value4.data.chats = {
                          chunks: [],
                        };
                        items.forEach((item, index) => {
                          let text3 = `chunks/chats_part_${index + 1}.json`;
                          zipBatchWriter.queueFile(text3, async () =>
                            JSON.stringify(item, null, 2),
                          );
                          value4.data.chats.chunks.push(text3);
                        });
                      }
                    }
                    zipBatchWriter.queueFile("data.json", async () =>
                      JSON.stringify(value4, null, 2),
                    );
                    await zipBatchWriter.download({
                      filename: text2,
                      onProgress: (value5) => {
                        let { processed, total, percentage } = value5;
                        value5.phase === "processing"
                          ? eI2(
                              CoreI18n._({
                                id: "C8nTYz",
                                values: {
                                  processed,
                                  total,
                                },
                              }),
                            )
                          : eI2(
                              CoreI18n._({
                                id: "9SHEAF",
                                values: {
                                  percentage,
                                },
                              }),
                            );
                      },
                    });
                  }
                } catch (error) {
                  console.error(error);
                  eM2(i18n._(message_nDSZq));
                } finally {
                  eI2("");
                  eS2(false);
                }
              }, 100);
            }}
            type="button"
            variant="primary"
            rounded="md"
            weight="medium"
            layout="inlineRow"
            focusRing
            transition="colors"
            scale="sm"
            padding="mini"
            disabledCursor
            className="mt-3"
            disabled={eC2}
          >
            <SaveDownloadIcon className="w-4 h-4 me-2" />
            <span>
              <Trans id="IFNYKF" />
            </span>
          </Button>
          {ev2 ? (
            <Stack mt="4">
              <RedBlock>
                <Trans id="oyye2v" />
              </RedBlock>
              <Stack mt="1">
                <Button
                  data-element-id="settings-data-copy-button"
                  variant="primary"
                  rounded="md"
                  weight="medium"
                  layout="inlineRow"
                  focusRing
                  transition="colors"
                  scale="sm"
                  padding="mini"
                  disabledCursor
                  onClick={() => {
                    navigator.clipboard.writeText(
                      (0, FastJsonStableStringify.default)(ev2, {
                        space: 2,
                      }),
                    );
                    eO2(true);
                  }}
                >
                  {ek2 ? (
                    <span>
                      <Trans id="PiH3UR" />
                    </span>
                  ) : (
                    <span>
                      <Trans id="CI0KMI" />
                    </span>
                  )}
                </Button>
              </Stack>
            </Stack>
          ) : null}
        </Stack>
      )}
      {e_2.length ? (
        <div>
          <Text as="h3" weight="bold" className="text-orange-500">
            <Trans id="MggrI5" />
          </Text>
          <Stack as="ul" mt="2" space="2">
            {e_2.map(({ url, fileName }, index) => (
              <li key={url}>
                <TextLink
                  data-element-id="settings-data-export-part-link"
                  data-element-key={fileName}
                  href={url}
                  download={fileName}
                  variant="link"
                  className="hover:text-blue-700"
                >
                  <Trans
                    id="Dr0LZI"
                    values={{
                      0: index + 1,
                    }}
                  />
                </TextLink>
              </li>
            ))}
          </Stack>
        </div>
      ) : null}
      {ec2 ? (
        <Stack my="4">
          <Stack textSize="sm" className="text-red-500" my="4">
            <Trans
              id="GQvvxI"
              values={{
                DELETE_ALL_CONFIRM_TEXT: e3,
              }}
            />
          </Stack>
          <Stack my="2">
            <Field
              data-element-id="settings-data-delete-confirm-input"
              type="text"
              variant="raisedLight"
              scale="field"
              rounded="md"
              layout="none"
              placeholder={CoreI18n._({
                id: "lK8-TC",
                values: {
                  DELETE_ALL_CONFIRM_TEXT: e3,
                },
              })}
              value={ex2}
              onChange={(event) => em2(event.target.value)}
            />
          </Stack>
          <Button
            data-element-id="settings-data-delete-confirm-button"
            type="button"
            onClick={async () => {
              await clearAllLocalData();
              window.location.reload();
            }}
            variant="danger"
            rounded="md"
            weight="medium"
            layout="inlineRow"
            focusRing
            transition="colors"
            scale="sm"
            padding="mini"
            disabledCursor
            disabled={ex2 !== e3}
          >
            <ServerIcon className="w-4 h-4 me-2" />
            <span>
              <Trans id="lcqFCW" />
            </span>
          </Button>
        </Stack>
      ) : null}
      {eE2 && <div className="text-red-500 my-4">{eE2}</div>}
      {onViewArchivedChats ? (
        <SettingsArchivedChatsViewButtonView
          onViewArchivedChats={onViewArchivedChats}
        />
      ) : null}
    </div>
  );
}
