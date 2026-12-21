import { ObjectPathPatcher } from "../../ui/ObjectPathPatcher.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import {
  e7,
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
export function renderSettingsDataCalculateButton({
  title,
  x,
  eP,
  g,
  eD,
  p,
  eg,
  eC,
  eS,
  eM,
  onImportData,
  i18n,
  eu,
  allowImportFromOpenAI,
  ej,
  eb,
  eL,
  ef,
  exportSelections,
  setExportSelections,
  eA,
  eI,
  eT,
  ew,
  d,
  ev,
  eO,
  ek,
  e_,
  ec,
  ex,
  em,
  clearAllLocalData,
  eE,
  onViewArchivedChats,
}) {
  return (
    <div>
      {title ? <h3 className="text-xl font-bold mb-4">{title}</h3> : null}
      {x ? (
        <div
          className="mb-4"
          dangerouslySetInnerHTML={{
            __html:
              CoreI18n._({
                id: "tdX-tp",
              }) +
              " " +
              eP.join(", "),
          }}
        />
      ) : (
        <button
          data-element-id="settings-data-calculate-button"
          onClick={() => {
            g(true);
            setTimeout(() => {
              eD();
            }, 500);
          }}
          className="text-blue-500 font-semibold hover:underline inline-flex items-center justify-start gap-2 disabled:text-gray-500 disabled:hover:no-underline"
          disabled={p}
        >
          {p ? <LoadingSpinner /> : <span>→</span>}
          <span>
            <Trans id="k4hw1m" />
          </span>
        </button>
      )}
      <div className="my-4 flex items-center flex-wrap gap-2">
        <button
          data-element-id="settings-data-export-button"
          onClick={() => eg((e) => !e)}
          type="button"
          className="inline-flex items-center px-2 py-1 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-default transition-colors"
          disabled={eC}
        >
          <OpenInNewIcon className="w-4 h-4 me-2" />
          <span>
            <Trans id="GS-Mus" />
          </span>
        </button>
        <button
          data-element-id="settings-data-import-button"
          type="button"
          onClick={() => {
            let e = document.createElement("input");
            e.type = "file";
            e.accept = ["application/json", "application/zip"];
            e.onchange = async (e) => {
              let t = e.target.files[0];
              if (t) {
                eS(true);
                eM("");
                try {
                  if (t.name.endsWith(".zip") || "application/zip" === t.type) {
                    let e = await readZipEntryAsString(t, "data.json");
                    try {
                      let s = JSON.parse(e);
                      if (s.data?.chats?.chunks) {
                        let e = [];
                        for (let a of s.data.chats.chunks) {
                          let s = await readZipEntryAsString(t, a);
                          try {
                            let t = JSON.parse(s);
                            Array.isArray(t)
                              ? e.push(...t)
                              : console.warn(
                                  "Invalid chunk data, expected array:",
                                  t,
                                );
                          } catch (error) {
                            console.error(
                              "Failed to parse chunk JSON:",
                              error,
                              a,
                            );
                          }
                        }
                        s.data.chats = e;
                      }
                      onImportData({
                        success: s,
                        attachmentsFile: t,
                      });
                    } catch (error) {
                      console.error("import error", error);
                      eM(i18n._(e7));
                    }
                  } else {
                    let fileReader = new FileReader();
                    fileReader.onload = (e) => {
                      let result = e.target.result;
                      try {
                        let e = JSON.parse(result);
                        onImportData({
                          success: e,
                        });
                      } catch (error) {
                        console.error(error);
                        eM(i18n._(e7));
                      } finally {
                        eS(false);
                      }
                    };
                    fileReader.readAsText(t);
                    return;
                  }
                } catch (error) {
                  console.error(error);
                  eM(i18n._(e7));
                } finally {
                  eS(false);
                }
              }
            };
            e.click();
          }}
          className="inline-flex items-center px-2 py-1 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-default transition-colors"
          disabled={eC}
        >
          <ImportIcon className="w-4 h-4 me-2" />
          <span>
            <Trans id="l3s5ri" />
          </span>
        </button>
        <button
          data-element-id="settings-data-delete-all-button"
          type="button"
          onClick={() => eu(true)}
          className="inline-flex items-center px-2 py-1 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:bg-gray-400 disabled:cursor-default transition-colors"
          disabled={eC}
        >
          <ServerIcon className="w-4 h-4 me-2" />
          <span>
            <Trans id="mP_ptm" />
          </span>
        </button>
        {allowImportFromOpenAI ? (
          <div className="w-full flex items-center gap-2 flex-wrap">
            <button
              data-element-id="settings-data-import-openai-button"
              type="button"
              onClick={() => {
                let e = document.createElement("input");
                e.type = "file";
                e.accept = "application/json";
                e.onchange = (e) => {
                  let t = e.target.files[0];
                  if (!t) return;
                  eS(true);
                  eM("");
                  let fileReader = new FileReader();
                  fileReader.onload = (e) => {
                    let result = e.target.result;
                    try {
                      let e = JSON.parse(result),
                        { failedChats, validChats } = ((e) => {
                          if (!e?.length) throw Error("Invalid or empty data");
                          let t = e.map((e) => {
                            try {
                              let t = [],
                                s = e.mapping[e.current_node];
                              do {
                                let role = s.message.author.role,
                                  content = s.message.content,
                                  i = content?.parts
                                    ?.filter(Boolean)
                                    .join("\n");
                                if (["user", "assistant"].includes(role) && i) {
                                  let e = s.message.create_time
                                      ? new Date(1e3 * s.message.create_time)
                                      : new Date(),
                                    l = s.update_time
                                      ? new Date(1e3 * s.update_time)
                                      : e;
                                  t.unshift({
                                    id: s.id,
                                    role,
                                    content: i,
                                    createdAt: e,
                                    updatedAt: l,
                                  });
                                }
                                s = e.mapping[s.parent];
                              } while (s.parent);
                              return {
                                chatID: e.id,
                                chatTitle: e.title,
                                createdAt: new Date(1e3 * e.create_time),
                                updatedAt: new Date(
                                  1e3 * (e.update_time || e.create_time),
                                ),
                                messages: t,
                              };
                            } catch (error) {
                              console.error(
                                "import from openai failed:",
                                error,
                                e,
                              );
                              return {
                                failed: true,
                                item: e,
                              };
                            }
                          });
                          return {
                            failedChats: t
                              .filter((e) => e.failed)
                              .map((e) => e.item),
                            validChats: t.filter((e) => !e.failed),
                          };
                        })(e);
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
                      eM(i18n._(e7));
                    } finally {
                      eS(false);
                    }
                  };
                  fileReader.readAsText(t);
                };
                e.click();
              }}
              className="inline-flex whitespace-nowrap items-center px-2 py-1 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-default transition-colors"
              disabled={eC}
            >
              <ImportIcon className="w-4 h-4 me-2" />
              <span>
                <Trans id="-wwQdk" />
              </span>
            </button>
            <button
              data-element-id="settings-data-openai-guide-button"
              onClick={() => ej((e) => !e)}
              className="text-blue-500 hover:text-blue-700 text-center"
            >
              <Trans id="IHD_ra" />
            </button>
          </div>
        ) : null}
      </div>
      {eb && (
        <div className="my-4">
          <h3 className="font-bold">
            <Trans id="7ONgDR" />
          </h3>
          <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-2">
            <img src="/assets/openai-guide/1.png" width={3136} height={1764} />
            <img src="/assets/openai-guide/2.png" width={3136} height={1764} />
            <img src="/assets/openai-guide/3.png" width={3136} height={1764} />
          </div>
        </div>
      )}
      {eC && eL ? <div className="my-2 text-sm text-blue-500">{eL}</div> : null}
      {ef && (
        <div className="my-4">
          <h3 className="font-bold">
            <Trans id="iTDzyV" />
          </h3>
          <div className="mt-2 w-full grid grid-cols-1 xs:grid-cols-2 gap-x-6 gap-y-2">
            {exportSectionOptions.map((e) => (
              <label className="flex items-center space-x-2" key={e.id}>
                <input
                  data-element-id="settings-data-export-option-checkbox"
                  data-element-key={e.id}
                  type="checkbox"
                  className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-600 disabled:bg-gray-400 disabled:cursor-default disabled:hover:bg-gray-400"
                  checked={exportSelections[e.id] ?? false}
                  onChange={() => {
                    var t;
                    t = e.id;
                    return void setExportSelections({
                      ...exportSelections,
                      [t]: !(exportSelections[t] ?? true),
                    });
                  }}
                  disabled={eC}
                />
                <span>{e.label}</span>
              </label>
            ))}
          </div>
          <button
            data-element-id="settings-data-download-button"
            onClick={() => {
              eS(true);
              eA([]);
              eM("");
              eI(
                CoreI18n._({
                  id: "lWjDDe",
                }),
              );
              setTimeout(async () => {
                try {
                  let e = await eT(),
                    t = {};
                  exportSectionDataGroups.forEach((s) => {
                    exportSelections[s.section] &&
                      s.data.forEach((s) => {
                        t[s] = e[s];
                      });
                  });
                  if (
                    !Object.keys(t).some((e) =>
                      Array.isArray(t[e]) ? t[e].length > 0 : !!t[e],
                    )
                  )
                    return void eM(
                      CoreI18n._({
                        id: "Amd0C9",
                      }),
                    );
                  let s = {
                    data: t,
                  };
                  if (IS_TYPINGMIND_MAC_APP) ew(s);
                  else {
                    let date = new Date(),
                      t =
                        d.serverHostConfig?.displayBrand === "TypingMind" ||
                        d.serverHostConfig?.displayBrand === "Typing Mind"
                          ? "_typingmind"
                          : d.serverHostConfig?.subdomain
                            ? "_" + d.serverHostConfig?.subdomain
                            : "",
                      a = `${format(date, "yyyyMMdd_HHmmss")}${t}_export.zip`,
                      l = new ZipBatchWriter();
                    if (exportSelections.attachments) {
                      for (let e of (eI(
                        CoreI18n._({
                          id: "HSySZo",
                        }),
                      ),
                      await getAllBlobIDs()))
                        l.queueFile(
                          `attachments/${e}.blob`,
                          async () => await getBlob(e),
                        );
                      let e = await collectBlobEntries(s.data);
                      for (let t = 0; t < e.length; t += 10) {
                        let a = e.length;
                        eI(
                          CoreI18n._({
                            id: "EZadyq",
                            values: {
                              batchStart: t,
                              syncedAttachmentCount: a,
                            },
                          }),
                        );
                        let i = e.slice(t, t + 10);
                        await Promise.all(
                          i.map(async (e) => {
                            if (!e.sync?.url)
                              return void console.warn(
                                "Skipping synced attachment export because access URL is missing:",
                                e,
                              );
                            try {
                              let t = await fetchPresignedBlob(e.sync.url),
                                { localBlobID, metadata, blobPaths } = e;
                              for (let e of blobPaths)
                                ObjectPathPatcher({
                                  object: s.data,
                                  path: e,
                                  patch: () => ({
                                    metadata: {
                                      ...(metadata || {}),
                                      localBlobID,
                                    },
                                    sync: null,
                                  }),
                                });
                              l.queueFile(
                                `attachments/${e.localBlobID}.blob`,
                                async () => t,
                                {
                                  mimeType:
                                    e.metadata?.type ||
                                    "application/octet-stream",
                                },
                              );
                            } catch (error) {
                              console.warn(
                                "Skipping synced attachment export because download failed:",
                                e,
                                error,
                              );
                            }
                          }),
                        );
                      }
                    }
                    if (Array.isArray(s.data.chats)) {
                      let e = ((
                        e,
                        { chunkSize = 500, maxJSONSize = 0x6400000 } = {},
                      ) => {
                        if (!Array.isArray(e) || 0 === e.length) return e;
                        let a = [],
                          l = 0;
                        for (; l < e.length; ) {
                          let i = Math.min(l + chunkSize, e.length),
                            n = e.slice(l, i),
                            r = (0, ObjectSizeof.default)(n);
                          for (; r > maxJSONSize && n.length > 1; ) {
                            i = l + Math.floor(n.length / 2);
                            n = e.slice(l, i);
                            r = (0, ObjectSizeof.default)(n);
                          }
                          r > maxJSONSize &&
                            1 === n.length &&
                            console.warn(
                              `Single item at index ${l} exceeds size limit (${r} bytes)`,
                            );
                          a.push(n);
                          l = i;
                        }
                        return a;
                      })(s.data.chats);
                      if (e.length > 1) {
                        s.data.chats = {
                          chunks: [],
                        };
                        e.forEach((e, t) => {
                          let a = `chunks/chats_part_${t + 1}.json`;
                          l.queueFile(a, async () =>
                            JSON.stringify(e, null, 2),
                          );
                          s.data.chats.chunks.push(a);
                        });
                      }
                    }
                    l.queueFile("data.json", async () =>
                      JSON.stringify(s, null, 2),
                    );
                    await l.download({
                      filename: a,
                      onProgress: (e) => {
                        let { processed, total, percentage } = e;
                        "processing" === e.phase
                          ? eI(
                              CoreI18n._({
                                id: "C8nTYz",
                                values: {
                                  processed,
                                  total,
                                },
                              }),
                            )
                          : eI(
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
                  eM(i18n._(e7));
                } finally {
                  eI("");
                  eS(false);
                }
              }, 100);
            }}
            type="button"
            className="mt-3 inline-flex items-center px-2 py-1 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-default transition-colors"
            disabled={eC}
          >
            <SaveDownloadIcon className="w-4 h-4 me-2" />
            <span>
              <Trans id="IFNYKF" />
            </span>
          </button>
          {ev ? (
            <div className="mt-4">
              <div className="text-red-500">
                <Trans id="oyye2v" />
              </div>
              <div className="mt-1">
                <button
                  data-element-id="settings-data-copy-button"
                  className="inline-flex items-center px-2 py-1 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-default transition-colors"
                  onClick={() => {
                    navigator.clipboard.writeText(
                      (0, FastJsonStableStringify.default)(ev, {
                        space: 2,
                      }),
                    );
                    eO(true);
                  }}
                >
                  {ek ? (
                    <span>
                      <Trans id="PiH3UR" />
                    </span>
                  ) : (
                    <span>
                      <Trans id="CI0KMI" />
                    </span>
                  )}
                </button>
              </div>
            </div>
          ) : null}
        </div>
      )}
      {e_.length ? (
        <div>
          <h3 className="font-bold text-orange-500">
            <Trans id="MggrI5" />
          </h3>
          <ul className="mt-2 space-y-2">
            {e_.map(({ url, fileName }, l) => (
              <li key={url}>
                <a
                  data-element-id="settings-data-export-part-link"
                  data-element-key={fileName}
                  href={url}
                  download={fileName}
                  className="text-blue-500 hover:text-blue-700 hover:underline"
                >
                  <Trans
                    id="Dr0LZI"
                    values={{
                      0: l + 1,
                    }}
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {ec ? (
        <div className="my-4">
          <div className="text-sm text-red-500 my-4">
            <Trans
              id="GQvvxI"
              values={{
                DELETE_ALL_CONFIRM_TEXT: e3,
              }}
            />
          </div>
          <div className="my-2">
            <input
              data-element-id="settings-data-delete-confirm-input"
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700"
              placeholder={CoreI18n._({
                id: "lK8-TC",
                values: {
                  DELETE_ALL_CONFIRM_TEXT: e3,
                },
              })}
              value={ex}
              onChange={(e) => em(e.target.value)}
            />
          </div>
          <button
            data-element-id="settings-data-delete-confirm-button"
            type="button"
            onClick={async () => {
              await clearAllLocalData();
              window.location.reload();
            }}
            className="inline-flex items-center px-2 py-1 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:bg-gray-400 disabled:cursor-default transition-colors"
            disabled={ex !== e3}
          >
            <ServerIcon className="w-4 h-4 me-2" />
            <span>
              <Trans id="lcqFCW" />
            </span>
          </button>
        </div>
      ) : null}
      {eE && <div className="text-red-500 my-4">{eE}</div>}
      {onViewArchivedChats ? (
        <SettingsArchivedChatsViewButtonView
          onViewArchivedChats={onViewArchivedChats}
        />
      ) : null}
    </div>
  );
}
