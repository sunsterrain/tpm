import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { UserCharactersHookApi, ChatRuntimeContextApi, Translation, ChatUtilitiesApi, Locale, ReactHotToast, dG, JsCookie, ApiErrorTranslationsApi, DialogApi, LoadingSpinnerApi, ReactIconsLargeSolidPackApi } from "../ChatPage.jsx";
import * as React from "react";
import * as NextRouter from "next/router";
import { CurrentCharacter } from "./CurrentCharacter.jsx";
export function ImportAgentsDialog({
  open,
  setOpen,
  selectCharacter
}) {
  let [a, n] = (0, UserCharactersHookApi.f)(null),
    [i, r] = (0, React.useState)(false),
    [l, o] = (0, React.useState)(false),
    [d, c] = (0, React.useState)(null),
    [u, m] = (0, React.useState)(null),
    x = (0, NextRouter.useRouter)(),
    p = (0, ChatRuntimeContextApi.s)(),
    {
      i18n
    } = (0, Translation.z)(),
    j = () => {
      x.replace({
        pathname: "/"
      }, void 0, {
        shallow: true
      });
    };
  (0, React.useEffect)(() => {
    open && (x?.query?.import_character ? y(x?.query?.import_character) : x?.query?.character && y(x?.query?.character));
  }, [open]);
  let v = async (e = []) => {
      let t = [];
      for (let s of e) {
        let e = await (0, ChatUtilitiesApi.wq)(s);
        if (!e) throw {
          userMessage: Locale.f._({
            id: "Q_XZU2",
            values: {
              0: s.metadata?.name
            }
          })
        };
        t.push(e);
      }
      return t;
    },
    w = async ({
      saveForLater
    }) => {
      if (l || !d?.data) return;
      o(true);
      let a = ReactHotToast.c.loading(Locale.f._({
        id: "hdsaJo"
      }));
      try {
        let data = d.data,
          i = await v(data.trainingFiles || []);
        data.trainingFiles = i, data.lastUsedAt = new Date(), saveForLater ? (n(e => [data, ...(e || [])]), ReactHotToast.c.success(Locale.f._({
          id: "bzDRB4"
        }))) : selectCharacter(data), setOpen(false), j();
      } catch (error) {
        console.error("Failed to import AI agent from popup", error), ReactHotToast.c.error(error?.userMessage || i18n._(dG));
      } finally {
        o(false), ReactHotToast.c.dismiss(a);
      }
    },
    y = async e => {
      if (e) {
        r(true), m(""), await new Promise(e => setTimeout(e, 2e3));
        try {
          let t = await fetch((0, ChatUtilitiesApi.getApiOrigin)(p.serverHostConfig?.orgURL) + "/api/shared_characters/" + e, {
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + JsCookie.f.get("org_token")
            }
          });
          if (t.status >= 400) {
            let e = await t.json();
            m((0, ApiErrorTranslationsApi.f)({
              i18n,
              message: e.userMessage
            }) || i18n._(dG)), r(false);
            return;
          }
          if (!t.ok) {
            m(i18n._(dG)), r(false);
            return;
          }
          let s = await t.json();
          c(s);
        } catch (error) {
          m(i18n._(dG)), console.error(error);
        }
        r(false);
      }
    };
  return <DialogApi.f data-element-id={"agents-import-dialog"} wide={true} showCloseButton={false} open={open} setOpen={e => {
    setOpen(e), e || j();
  }}>
      {<div className={"p-4"}>
          {[i ? <h2 className={"text-lg text-center my-10 flex items-center justify-center gap-2"}>
                {[<LoadingSpinner />, <span>{<Translation.O id={"JcNZht"} />}</span>]}
              </h2> : null, u ? <h2 className={"text-lg text-red-500 text-center my-10"}>{u}</h2> : null, d ? <div className={"text-lg text-center"}>
                {[<CurrentCharacter character={d?.data} showResetButtons={false} allowChange={false} checkPluginsAvailable={false} showPlugins={(0, ChatUtilitiesApi.isChatFeatureEnabled)("usePlugins", p.serverHostConfig?.chatFeatures)} />, <div className={"my-4 text-sm text-center"}>
                    {<a data-element-id={"agents-import-view-link"} className={"text-blue-500 hover:underline"} href={(0, ChatUtilitiesApi.getApiOrigin)(p.serverHostConfig?.orgURL) + `/characters/${d?.id}`} target={"_blank"}>
                        {<Translation.O id={"SZw9tS"} />}
                      </a>}
                  </div>, <div className={"text-center flex items-center justify-center flex-wrap gap-2"}>
                    {[<button data-element-id={"agents-import-use-button"} onClick={() => w({
            saveForLater: false
          })} className={"inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-400 gap-2"} disabled={i || l}>
                        {<Translation.O id={"a_CfFR"} />}
                      </button>, <button data-element-id={"agents-import-save-button"} onClick={() => w({
            saveForLater: true
          })} className={"inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"} disabled={i || l}>
                        {[<ReactIconsLargeSolidPackApi.$ className={"w-4 h-4"} />, <span>{<Translation.O id={"n89h5a"} />}</span>]}
                      </button>]}
                  </div>]}
              </div> : null]}
        </div>}
    </DialogApi.f>;
}
