import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import { ChatStorageSection13 as ChatStorageSection13Import } from "../ChatStorage.jsx";
import { AccountFormStylesApi as AccountFormStylesApiImport } from "../ui/AccountFormStyles.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
let PasskeyManagementApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  LinguiReact = LinguiReactImport,
  ChatStorageSection13 = ChatStorageSection13Import,
  AccountFormStylesApi = AccountFormStylesApiImport,
  ChatUtilitiesApi = ChatUtilitiesApiImport;
let r = {
  year: "numeric",
  month: "short",
  day: "numeric"
};
PasskeyManagementApi = {
  f: function ({
    passkeys,
    canUsePasskeysHere,
    canRemove = true,
    onAdd,
    onRename,
    onRemove
  }) {
    let {
        i18n,
        _: m
      } = (0, LinguiReact.z)(),
      h = passkeys.items || [],
      f = h.length >= passkeys.max,
      p = 0 === h.length && canUsePasskeysHere,
      b = e => i18n.date(new Date(e), r),
      g = null;
    return canUsePasskeysHere ? passkeys.canAddHere ? f && (g = m({
      id: "0pSIGv",
      values: {
        max: passkeys.max
      }
    })) : g = m({
      id: "xSylY_"
    }) : g = m({
      id: "YjvhJv"
    }), <div data-element-id={"user-security-passkeys"} className={"py-3"}>
          {[<dt className={"font-medium text-slate-900 dark:text-white"}>
              {<LinguiReact.O id={"UZKLEA"} />}
            </dt>, <dd className={"text-slate-600 dark:text-slate-400"}>
              {[p ? <p>{<LinguiReact.O id={"tEyAdG"} />}</p> : null, h.length > 0 ? <ul data-element-id={"user-security-passkey-list"} className={"divide-y divide-slate-200 dark:divide-white/10"}>
                    {h.map(e => <li data-element-id={"user-security-passkey-item"} data-element-key={e.id} className={"flex flex-col gap-1 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"} key={e.id}>
                        {[<div className={"min-w-0 flex-1"}>
                            {[<div title={e.name} className={"line-clamp-2 break-words text-slate-900 dark:text-white"}>
                                {e.name}
                              </div>, <div>
                                {e.lastUsedAt ? <LinguiReact.O id={"13frX3"} values={{
                  0: b(e.createdAt),
                  1: b(e.lastUsedAt)
                }} /> : <LinguiReact.O id={"phr7Gl"} values={{
                  0: b(e.createdAt)
                }} />}
                              </div>, false === e.canSignIn ? <div data-element-id={"user-security-passkey-readd-hint"} data-element-key={e.id} className={"break-words"}>
                                  {<LinguiReact.O id={"QssVEf"} />}
                                </div> : null, e.usableHere ? null : <div className={"break-words"}>
                                  {<LinguiReact.O id={"ZxKZCn"} values={{
                  0: e.domain
                }} />}
                                </div>]}
                          </div>, <div className={"flex shrink-0 items-center gap-4"}>
                            {[<button type={"button"} data-element-id={"user-security-passkey-rename-button"} data-element-key={e.id} aria-label={m({
                id: "0TnCvC",
                values: {
                  0: e.name
                }
              })} className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.r, "-my-2.5 py-2.5")} onClick={() => onRename(e)}>
                                {<LinguiReact.O id={"2wxgft"} />}
                              </button>, canRemove ? <button type={"button"} data-element-id={"user-security-passkey-remove-button"} data-element-key={e.id} aria-label={m({
                id: "w61W3L",
                values: {
                  0: e.name
                }
              })} className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.a, "-my-2.5 py-2.5")} onClick={() => onRemove(e)}>
                                  {<LinguiReact.O id={"t_YqKh"} />}
                                </button> : null]}
                          </div>]}
                      </li>)}
                  </ul> : null, g ? <p data-element-id={"user-security-passkey-unavailable"} className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.k, "mt-2")}>
                    {g}
                  </p> : <button type={"button"} data-element-id={"user-security-add-passkey-button"} className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.r, "mt-2 -mb-2.5 inline-flex items-center gap-1 py-2.5")} onClick={onAdd}>
                    {[<ChatStorageSection13.f className={"h-4 w-4"} aria-hidden={"true"} />, <LinguiReact.O id={"Oa4IM-"} />]}
                  </button>]}
            </dd>]}
        </div>;
  }
};
export { PasskeyManagementApi };
