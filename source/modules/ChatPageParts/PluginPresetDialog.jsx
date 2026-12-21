import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { SearchInput } from "../ui/SearchInput.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import * as React from "react";
import { ChatUtilitiesApi, DialogApi, Locale, Translation, UuidUtilitiesApi, ReactHotToast, StyledTextInputApi, SearchInputApi, LabeledCheckboxApi, PluginIconApi, ConfirmationButtonApi, ThemedButtonApi } from "../ChatPage.jsx";
export function PluginPresetDialog({
  preset,
  onClose,
  allPlugins,
  onSave,
  onDelete
}) {
  let i = null !== preset,
    r = !preset?.id,
    [l, o] = (0, React.useState)(""),
    [d, c] = (0, React.useState)([]),
    [u, m] = (0, React.useState)(""),
    [x, p] = (0, React.useState)([]);
  (0, React.useEffect)(() => {
    preset && (o(preset.title), c(preset.pluginUUIDs), p(preset.pluginUUIDs), m(""));
  }, [preset]);
  let b = (0, React.useMemo)(() => {
      let e = (0, ChatUtilitiesApi.ZL)(allPlugins, u);
      return [...e.filter(e => x.includes(e.uuid)), ...e.filter(e => !x.includes(e.uuid))];
    }, [allPlugins, u, x]),
    j = l.trim().length > 0 && d.length > 0;
  return <DialogApi.f data-element-id={"plugin-preset-dialog"} open={i} setOpen={onClose} wide={true} showCloseButton={false} title={r ? Locale.f._({
    id: "08JbI8"
  }) : Locale.f._({
    id: "M5JYR6"
  })}>
      {[<p className={"mt-2 text-center text-sm text-slate-500 dark:text-slate-400"}>
          {<Translation.O id={"S6mBhI"} />}
        </p>, <form data-element-id={"plugin-preset-form"} className={"mt-4 flex flex-col gap-3"} onSubmit={s => {
      s.preventDefault(), j && (onSave({
        id: preset.id || "pp-" + (0, UuidUtilitiesApi.f)(),
        title: l.trim(),
        pluginUUIDs: d
      }), ReactHotToast.U.success(Locale.f._({
        id: "kr-qXe",
        values: {
          0: l.trim()
        }
      })), onClose());
    }}>
          {[<StyledTextInput data-element-id={"plugin-preset-name-input"} autoFocus={true} value={l} onChange={e => o(e.target.value)} placeholder={Locale.f._({
        id: "ppWQhV"
      })} />, <SearchInput data-element-id={"plugin-preset-search-input"} type={"search"} autoComplete={"off"} value={u} onChange={e => m(e.target.value)} placeholder={Locale.f._({
        id: "2nEemi"
      })} />, <div data-element-id={"plugin-preset-plugin-list"} className={"max-h-[45vh] overflow-y-auto custom-scrollbar rounded-xl border border-slate-200 dark:border-white/10 divide-y divide-slate-100 dark:divide-white/5"}>
              {[0 === b.length ? <div className={"text-sm text-center text-slate-500 dark:text-slate-400 py-6"}>
                    {<Translation.O id={"uLNH6C"} />}
                  </div> : null, b.map(e => {
          let t = d.includes(e.uuid);
          return <label data-element-id={"plugin-preset-plugin-item"} data-element-key={e.uuid} className={(0, ChatUtilitiesApi.joinClassNames)("flex items-center gap-3 px-3 py-2 cursor-pointer", t ? "bg-blue-50 dark:bg-blue-500/10" : "hover:bg-slate-50 dark:hover:bg-white/5")} key={e.uuid}>
                      {[<LabeledCheckbox data-element-id={"plugin-preset-plugin-checkbox"} checked={t} onChange={() => {
              var t;
              return t = e.uuid, void c(e => e.includes(t) ? e.filter(e => e !== t) : [...e, t]);
            }} />, <PluginIconApi.f plugin={e} size={"size6"} />, <span className={"truncate text-sm text-slate-900 dark:text-white"}>
                          {e.title}
                        </span>]}
                    </label>;
        })]}
            </div>, <div className={"flex items-center justify-between gap-2 pt-2"}>
              {[<div className={"text-sm text-slate-500 dark:text-slate-400"}>
                  {<Translation.O id={"R_3nkY"} values={{
            0: d.length
          }} />}
                </div>, <div className={"flex items-center gap-2"}>
                  {[r ? null : <ConfirmationButton data-element-id={"plugin-preset-delete-button"} className={"h-10 px-3 rounded-xl text-sm font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10"} defaultText={() => <Translation.O id={"cnGeoo"} />} onConfirmed={() => {
            onDelete(preset.id), ReactHotToast.U.success(Locale.f._({
              id: "ZYqZpv",
              values: {
                0: preset.title
              }
            })), onClose();
          }} />, <ThemedButton data-element-id={"plugin-preset-cancel-button"} theme={"light-slate"} onClick={onClose}>
                      {<Translation.O id={"dEgA5A"} />}
                    </ThemedButton>, <ThemedButton data-element-id={"plugin-preset-save-button"} type={"submit"} disabled={!j}>
                      {<Translation.O id={"tfDRzk"} />}
                    </ThemedButton>]}
                </div>]}
            </div>]}
        </form>]}
    </DialogApi.f>;
}
