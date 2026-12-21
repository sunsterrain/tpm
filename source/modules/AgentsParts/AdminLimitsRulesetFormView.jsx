import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { tO, LinguiReact, UuidUtilitiesApi, tS, ReactHotToast, ChatUtilitiesApi, HeadlessuiReact8, AccountFormStylesApi, StyledTextInputApi, UsedByLimitsView, ThemedButtonApi, LoadingSpinnerApi } from "../Agents.jsx";
import * as React from "react";
import { AdminLimitsRuleItemView } from "./AdminLimitsRuleItemView.jsx";
export const AdminLimitsRulesetFormView = ({
  group,
  title,
  onCancel,
  className,
  onSaved,
  onSavingChange,
  usedByLimits = [],
  supportedLimitTypes = [tO.W.MESSAGES_BY_TIME, tO.W.CHARACTERS_BY_MESSAGE_AND_TIME, tO.W.CHARACTERS_BY_MESSAGE, tO.W.TOKENS_BY_TIME]
}) => {
  let {
      i18n,
      _: m
    } = (0, LinguiReact.z)(),
    [x, p] = (0, React.useState)(group.name),
    [rules, setRules] = (0, React.useState)(group.rules || []),
    [b, v] = (0, React.useState)(""),
    [j, y] = (0, React.useState)(""),
    [N, w] = (0, React.useState)(false),
    k = usedByLimits.length,
    O = async () => {
      try {
        if (y("save"), onSavingChange?.(true), v(""), !x.trim()) return;
        if (0 === rules.length) return void v(m({
          id: "K94kXQ"
        }));
        let t = {
          id: group.id || group.tempID || (0, UuidUtilitiesApi.f)(),
          name: x,
          rules: (0, tO.s)(rules)
        };
        if (!(group.id ? await fetch(`/api/hosted/limit-groups/${group.id}`, {
          headers: {
            "Content-Type": "application/json"
          },
          method: "PATCH",
          body: JSON.stringify(t)
        }) : await fetch("/api/hosted/limit-groups", {
          headers: {
            "Content-Type": "application/json"
          },
          method: "POST",
          body: JSON.stringify(t)
        })).ok) return void v(i18n._(tS));
        ReactHotToast.U.success(m({
          id: "AKZN8U"
        })), onSaved?.(t);
      } catch (error) {
        v(i18n._(tS));
      } finally {
        y(""), onSavingChange?.(false);
      }
    };
  return <form data-element-id={"admin-limits-ruleset-form"} onSubmit={e => {
    e.preventDefault(), O();
  }} className={(0, ChatUtilitiesApi.joinClassNames)("antialiased border border-slate-200 rounded-xl p-4 bg-white space-y-6", className)}>
        {[title ? <HeadlessuiReact8.F as={"h3"} className={"text-2xl text-center font-semibold text-slate-900 dark:text-white"}>
              {title}
            </HeadlessuiReact8.F> : null, <label className={"flex flex-col gap-2"}>
            {[<span className={AccountFormStylesApi.K}>{<LinguiReact.O id={"nUY_TW"} />}</span>, <StyledTextInput data-element-id={"admin-limits-ruleset-form-name-input"} placeholder={m({
        id: "nUY_TW"
      })} value={x} onChange={e => p(e.target.value)} required={true} />]}
          </label>, usedByLimits.length > 0 ? <div className={"space-y-2"}>
              {[<p className={AccountFormStylesApi.k}>
                  {[m({
          id: "yG8LKz",
          values: {
            usedByLimitsCount: k
          }
        }), " ", <button data-element-id={"admin-limits-ruleset-used-by-toggle-button"} type={"button"} className={AccountFormStylesApi.r} aria-expanded={N} onClick={() => w(e => !e)}>
                      {N ? m({
            id: "VwziL4"
          }) : m({
            id: "EAlyBt"
          })}
                    </button>]}
                </p>, N ? <UsedByLimitsView usedByLimits={usedByLimits} /> : null]}
            </div> : null, <div className={"space-y-2"}>
            {[<div className={AccountFormStylesApi.K}>{<LinguiReact.O id={"4EZrJN"} />}</div>, <AdminLimitsRuleItemView rules={rules} setRules={setRules} supportedLimitTypes={supportedLimitTypes} disabled={!!j} />]}
          </div>, <div className={"flex flex-wrap items-center justify-end gap-2"}>
            {[b ? <p role={"alert"} className={"w-full text-sm text-red-600 dark:text-red-400"}>
                  {b}
                </p> : null, <ThemedButton data-element-id={"admin-limits-ruleset-form-cancel-button"} disabled={!!j} onClick={onCancel} theme={"light-slate"}>
                {<span>{<LinguiReact.O id={"dEgA5A"} />}</span>}
              </ThemedButton>, <ThemedButton data-element-id={"admin-limits-ruleset-form-save-button"} type={"submit"} disabled={j}>
                {["save" === j ? <LoadingSpinner /> : null, group.id ? <span>{<LinguiReact.O id={"EkH9pt"} />}</span> : <span>{<LinguiReact.O id={"tfDRzk"} />}</span>]}
              </ThemedButton>]}
          </div>]}
      </form>;
};
