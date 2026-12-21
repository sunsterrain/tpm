import { LinkIcon } from "../icons/LinkIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { CopyIcon } from "../icons/CopyIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import * as React from "react";
import { Translation, ChatRuntimeContextApi, AttachmentAndImageViewerSection4, Locale, ChatUtilitiesApi, AttachmentReferenceResolverSection1, ChatStorageSection8, AttachmentContentBuildersApi, JsCookie, im, WarningTriangleIconApi, FeatureUpgradeNoticeApi, ThemedButtonApi, CopyIconApi, LoadingSpinnerApi, LinkIconApi } from "../ChatPage.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function ShareArtifact({
  source,
  inputParams,
  title: title2,
  onOpenManageSharedLinks,
  showManageSharedLinks
}) {
  let [i, r] = (0, React.useState)(false),
    [l, o] = (0, React.useState)(""),
    [d, c] = (0, React.useState)(""),
    [u, m] = (0, React.useState)(false),
    {
      i18n
    } = (0, Translation.z)(),
    p = (0, ChatRuntimeContextApi.s)(),
    {
      attachmentRegistry
    } = (0, AttachmentAndImageViewerSection4.B)(),
    [j, v] = (0, React.useState)(""),
    [w, y] = (0, React.useState)(false),
    [k, N] = (0, React.useState)(title2 || Locale.f._({
      id: "xdkqLV"
    })),
    [C, _] = (0, React.useState)(""),
    O = !p.userCanUse?.("share"),
    S = () => onOpenManageSharedLinks?.(ChatUtilitiesApi.shareTypes.ARTIFACT),
    L = () => {
      navigator.clipboard?.writeText(j), y(true), setTimeout(() => y(false), 2e3);
    },
    M = async () => {
      r(true), o(""), m(false), c("");
      try {
        let a = {};
        for (let t of (0, AttachmentReferenceResolverSection1.X)(source)) {
          let e,
            s = attachmentRegistry[t],
            n = {
              name: s?.metadata?.name,
              type: s?.metadata?.type,
              size: s?.metadata?.size
            };
          if (s?.sync?.url) {
            let uRL = new URL(s.sync.url);
            uRL.searchParams.delete("presign_token"), e = {
              blobID: s.sync.blobID,
              url: uRL.toString()
            };
          } else if (n.base64 = s?.metadata?.base64, !n.base64 && s?.metadata?.localBlobID && (n.base64 = await (0, ChatStorageSection8.v)(s.metadata.localBlobID).catch(e => (console.error("Failed to read artifact attachment", e), null))), n.base64 || "string" != typeof s?.text || (n.base64 = await (0, AttachmentContentBuildersApi.L)(new Blob([s.text], {
            type: n.type || "text/plain"
          }))), !n.base64) {
            c(Locale.f._({
              id: "DmQp1t"
            }));
            continue;
          }
          a[t] = {
            id: t,
            type: s.type,
            metadata: n,
            sync: e
          };
        }
        let n = await fetch((0, ChatUtilitiesApi.getApiOrigin)(p.serverHostConfig?.orgURL) + "/api/cloud/shared_artifacts", {
          body: JSON.stringify({
            source,
            attachmentRegistry: a,
            inputParams,
            title: k.trim() || title2 || "Artifact",
            description: C.trim()
          }),
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + JsCookie.f.get("typingmindcloud_token")
          },
          method: "POST"
        });
        if (413 === n.status) return void o(Locale.f._({
          id: "lt25TS"
        }));
        if (n.status >= 400) {
          let e = await n.json(),
            t = Number(e.maxShares);
          if ("artifact_share_daily_limit" === e.error && t > 0) return void o(Locale.f._({
            id: "Uf_P20",
            values: {
              maxShares: t
            }
          }));
          if ("artifact_share_public_daily_limit" === e.error) return void o(Locale.f._({
            id: "g-1v0t"
          }));
          if ("artifact_share_public_storage_full" === e.error) return void o(Locale.f._({
            id: "4zrChG"
          }));
          if ("artifact_share_busy" === e.error) return void o(Locale.f._({
            id: "O8BEhj"
          }));
          "artifact_storage_limit" === e.error && m(true);
          let s = Number(e.maxBytes);
          if ("artifact_storage_limit" === e.error && s > 0) {
            let e = (0, ChatUtilitiesApi.formatBytes)(s);
            o(Locale.f._({
              id: "9Y8dnm",
              values: {
                storageLimit: e
              }
            }));
            return;
          }
          o(e.userMessage || i18n._(im));
          return;
        }
        if (!n.ok) return void o(i18n._(im));
        let i = await n.json(),
          r = (0, ChatUtilitiesApi.getApiOrigin)(p.serverHostConfig?.orgURL) + "/artifacts/" + i.id;
        v(r);
      } catch (error) {
        o(i18n._(im)), console.error(error);
      } finally {
        r(false);
      }
    };
  return <div className={"space-y-4"}>
      {[<div>
          {[<h2 className={"flex items-center gap-2 text-lg font-semibold"}>
              {[<Translation.O id={"P11XmC"} />, d ? <WarningTriangleIcon role={"img"} tabIndex={0} aria-label={d} data-tooltip-id={"global"} data-tooltip-content={d} className={"w-4 h-4 shrink-0 cursor-help text-amber-700 dark:text-amber-400"} /> : null]}
            </h2>, <p className={"mt-1 text-sm text-gray-500 dark:text-gray-400"}>
              {j ? <Translation.O id={"zSQM3H"} /> : <Translation.O id={"aoLbaE"} />}
            </p>]}
        </div>, O ? <FeatureUpgradeNoticeApi.f /> : null, j ? null : <div className={"space-y-3"}>
            {[<div>
                {[<label className={"mb-1.5 block text-sm font-medium"}>
                    {<Translation.O id={"6YtxFj"} />}
                  </label>, <input data-element-id={"share-artifact-name-input"} type={"text"} value={k} onChange={e => N(e.target.value)} maxLength={120} disabled={i || O} className={"w-full px-3 py-2 border border-gray-300 dark:border-zinc-600 rounded-xl shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-sm dark:bg-zinc-800"} />]}
              </div>, <div>
                {[<label className={"mb-1.5 block text-sm font-medium"}>
                    {<Translation.O id={"Nu4oKW"} />}
                  </label>, <textarea data-element-id={"share-artifact-description-textarea"} value={C} onChange={e => _(e.target.value)} maxLength={500} rows={3} disabled={i || O} placeholder={Locale.f._({
          id: "IsDQOH"
        })} className={"w-full px-3 py-2 border border-gray-300 dark:border-zinc-600 rounded-xl shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-sm dark:bg-zinc-800 resize-y"} />]}
              </div>]}
          </div>, j ? <div className={"space-y-4"}>
            {[<div>
                {[<div className={"flex items-center justify-between mb-1.5"}>
                    {[<label className={"text-sm font-medium"}>
                        {<Translation.O id={"UmPgGd"} />}
                      </label>, w ? <span className={"text-xs text-green-600 dark:text-green-400"}>
                          {<Translation.O id={"6V3Ea3"} />}
                        </span> : null]}
                  </div>, <div className={"flex gap-2"}>
                    {[<input data-element-id={"share-artifact-link-input"} onClick={L} className={"min-w-0 flex-1 px-3 py-2 border border-gray-300 dark:border-zinc-600 rounded-xl shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-sm dark:bg-zinc-800 cursor-pointer"} value={j} readOnly={true} />, <ThemedButton data-element-id={"share-artifact-copy-button"} className={"shrink-0 h-10"} onClick={L}>
                        {[<CopyIcon className={"w-4 h-4"} width={"16px"} height={"16px"} />, <span>{<Translation.O id={"he3ygx"} />}</span>]}
                      </ThemedButton>]}
                  </div>]}
              </div>, showManageSharedLinks ? <p className={"text-sm text-gray-500 dark:text-gray-400"}>
                  {<Translation.O id={"n6LZjg"} components={{
          0: <button data-element-id={"share-artifact-manage-shared-links-button"} type={"button"} onClick={S} className={"font-semibold text-blue-500 hover:underline"} />
        }} />}
                </p> : null]}
          </div> : <ThemedButton data-element-id={"share-artifact-create-link-button"} className={"w-full"} disabled={i || O} onClick={M}>
            {[i ? <LoadingSpinner /> : <LinkIcon className={"w-4 h-4"} width={"16px"} height={"16px"} />, <span>
                {i ? Locale.f._({
          id: "EFE1f0"
        }) : Locale.f._({
          id: "BIKrzb"
        })}
              </span>]}
          </ThemedButton>, l ? <div role={"alert"} data-element-id={"share-artifact-error"} className={"text-sm font-medium text-red-600 dark:text-red-400"}>
            {[l, u && showManageSharedLinks ? <ReactJsxRuntime.Fragment>
                  {[" ", <button type={"button"} data-element-id={"share-artifact-error-manage-shared-links-button"} onClick={S} className={"font-semibold text-blue-600 hover:underline dark:text-blue-400"}>
                      {<Translation.O id={"2Q43sq"} />}
                    </button>]}
                </ReactJsxRuntime.Fragment> : null]}
          </div> : null]}
    </div>;
}
