import { TrashIcon } from "../icons/TrashIcon.jsx";
import { PrefixedSelect } from "../ui/PrefixedSelect.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { LinguiReact, tw, StyledTextInputApi, PrefixedSelectApi, tN, UsageLimitUtilitiesSection1, TrashIconApi, ChatUtilitiesApi, AccountFormStylesApi, ChatStorageSection13 } from "../Agents.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function AdminLimitsRuleItemView({
  rules,
  setRules,
  supportedLimitTypes,
  disabled
}) {
  let {
      i18n,
      _: r
    } = (0, LinguiReact.z)(),
    d = tw.filter(e => supportedLimitTypes.includes(e.limitBy)),
    o = rules.filter(e => supportedLimitTypes.includes(e.limitBy)),
    c = d.find(t => !rules.some(e => e.limitBy === t.limitBy)) || d[0],
    u = e => {
      setRules(t => t.map(t => t.id === e.id ? e : t));
    };
  return <div className={"space-y-2"}>
      {[o.map(e => <div data-element-id={"admin-limits-rule-item"} data-element-key={e.id} className={"flex flex-wrap items-center gap-2"} key={e.id}>
            {[<div className={"w-28 shrink-0"}>
                {<StyledTextInput data-element-id={"admin-limits-rule-quantity-input"} type={"number"} aria-label={r({
          id: "VbWX2u"
        })} value={e.quantity} onChange={t => u({
          ...e,
          quantity: t.target.value
        })} disabled={disabled} required={true} min={1} />}
              </div>, <label className={"grow min-w-0 w-36"}>
                {[<span className={"sr-only"}>{<LinguiReact.O id={"CgohER"} />}</span>, <PrefixedSelect data-element-id={"admin-limits-rule-type-select"} value={e.limitBy} onChange={t => (({
          rule,
          limitBy
        }) => {
          let s = tw.find(e => e.limitBy === limitBy);
          u({
            ...rule,
            limitBy,
            limitCheckIn: s.limitCheckIn,
            timeUnit: rule.timeUnit || tN[0]
          });
        })({
          rule: e,
          limitBy: t.target.value
        })} disabled={disabled} options={d.map(e => ({
          value: e.limitBy,
          label: i18n._(e.label)
        }))} />]}
              </label>, e.limitCheckIn === UsageLimitUtilitiesSection1.o.PERIOD ? <ReactJsxRuntime.Fragment>
                  {[<span className={"text-sm text-slate-600"}>
                      {<LinguiReact.O id={"m8lilg"} />}
                    </span>, <div className={"w-20 shrink-0"}>
                      {<StyledTextInput data-element-id={"admin-limits-rule-period-input"} type={"number"} aria-label={r({
            id: "W9ltLT"
          })} value={e.timeValue} onChange={t => u({
            ...e,
            timeValue: t.target.value
          })} disabled={disabled} required={true} min={1} max={UsageLimitUtilitiesSection1.P[e.timeUnit]} />}
                    </div>, <label className={"w-28 shrink-0"}>
                      {[<span className={"sr-only"}>
                          {<LinguiReact.O id={"D6Omt7"} />}
                        </span>, <PrefixedSelect data-element-id={"admin-limits-rule-period-unit-select"} value={e.timeUnit} onChange={t => u({
            ...e,
            timeUnit: t.target.value
          })} disabled={disabled} options={tN.map(t => ({
            value: t,
            label: (({
              unit,
              timeValue
            }) => {
              let s = Number(timeValue);
              return unit === UsageLimitUtilitiesSection1.N.HOUR ? r({
                id: "wlYdUk",
                values: {
                  count: s
                }
              }) : unit === UsageLimitUtilitiesSection1.N.DAY ? r({
                id: "Vmvp5H",
                values: {
                  count: s
                }
              }) : unit === UsageLimitUtilitiesSection1.N.MONTH ? r({
                id: "pyg9p5",
                values: {
                  count: s
                }
              }) : unit;
            })({
              unit: t,
              timeValue: e.timeValue
            })
          }))} />]}
                    </label>]}
                </ReactJsxRuntime.Fragment> : null, <button data-element-id={"admin-limits-rule-remove-button"} type={"button"} disabled={disabled} onClick={() => setRules(t => t.filter(t => t.id !== e.id))} className={"h-11 min-w-11 px-2 rounded-xl flex justify-center items-center shrink-0 text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors"} data-tooltip-id={"global"} data-tooltip-content={r({
        id: "cnGeoo"
      })}>
                {[<TrashIcon className={"w-5 h-5"} aria-hidden={"true"} />, <span className={"sr-only"}>{<LinguiReact.O id={"cnGeoo"} />}</span>]}
              </button>]}
          </div>), <button data-element-id={"admin-limits-rule-add-button"} type={"button"} disabled={disabled} onClick={() => {
      setRules(e => [...e, (0, UsageLimitUtilitiesSection1.V)({
        limitBy: c.limitBy,
        limitCheckIn: c.limitCheckIn,
        timeUnit: (({
          rules: e,
          limitBy
        }) => {
          let s = e.filter(e => e.limitBy === limitBy).map(e => e.timeUnit);
          return tN.find(e => !s.includes(e)) || tN[0];
        })({
          rules: e,
          limitBy: c.limitBy
        }),
        timeValue: c.defaultTimeValue,
        quantity: c.defaultQuantity
      })]);
    }} className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.r, "inline-flex items-center gap-1 py-2")}>
          {[<ChatStorageSection13.f className={"w-4 h-4"} />, <span>{<LinguiReact.O id={"O8tK4v"} />}</span>]}
        </button>]}
    </div>;
}
