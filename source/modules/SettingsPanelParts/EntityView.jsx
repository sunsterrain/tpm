import "../SettingsPanel.jsx";
import { UsageLimitUtilities_p } from "../providers/UsageLimitUtilities.jsx";
import { useLingui } from "@lingui/react";
export function EntityView({
  entity
}) {
  let {
    i18n,
    _: l
  } = useLingui();
  return <tr className={"bg-slate-50 dark:bg-white/5"}>
      {<th scope={"colgroup"} colSpan={3} className={"truncate px-3 py-3 text-start text-sm font-semibold text-slate-900 dark:text-white"}>
          {(({
        entity: e,
        i18n: t
      }) => {
        let s = (({
          entity: e,
          i18n: t
        }) => e === UsageLimitUtilities_p.ORG ? t._({
          id: "2GT3Hf"
        }) : e === UsageLimitUtilities_p.USER ? t._({
          id: "7PzzBU"
        }) : e === UsageLimitUtilities_p.MODEL ? t._({
          id: "scu3wk"
        }) : e === UsageLimitUtilities_p.CHARACTER ? t._({
          id: "MnmJG1"
        }) : e === UsageLimitUtilities_p.PLUGIN ? t._({
          id: "fOuPPd"
        }) : void 0)({
          entity: e.entity,
          i18n: t
        });
        return e.entity === UsageLimitUtilities_p.ORG || e.entity === UsageLimitUtilities_p.USER ? s : t._({
          id: "AhaA6B",
          values: {
            typeLabel: s,
            0: e.entityName || e.entityID
          }
        });
      })({
        entity,
        i18n
      })}
        </th>}
    </tr>;
}
