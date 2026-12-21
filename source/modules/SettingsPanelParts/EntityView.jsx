import { LinguiReact, UsageLimitUtilitiesSection1 } from "../SettingsPanel.jsx";
export function EntityView({
  entity
}) {
  let {
    i18n,
    _: l
  } = (0, LinguiReact.z)();
  return <tr className={"bg-slate-50 dark:bg-white/5"}>
      {<th scope={"colgroup"} colSpan={3} className={"truncate px-3 py-3 text-start text-sm font-semibold text-slate-900 dark:text-white"}>
          {(({
        entity: e,
        i18n: t
      }) => {
        let s = (({
          entity: e,
          i18n: t
        }) => e === UsageLimitUtilitiesSection1.p.ORG ? t._({
          id: "2GT3Hf"
        }) : e === UsageLimitUtilitiesSection1.p.USER ? t._({
          id: "7PzzBU"
        }) : e === UsageLimitUtilitiesSection1.p.MODEL ? t._({
          id: "scu3wk"
        }) : e === UsageLimitUtilitiesSection1.p.CHARACTER ? t._({
          id: "MnmJG1"
        }) : e === UsageLimitUtilitiesSection1.p.PLUGIN ? t._({
          id: "fOuPPd"
        }) : void 0)({
          entity: e.entity,
          i18n: t
        });
        return e.entity === UsageLimitUtilitiesSection1.p.ORG || e.entity === UsageLimitUtilitiesSection1.p.USER ? s : t._({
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
