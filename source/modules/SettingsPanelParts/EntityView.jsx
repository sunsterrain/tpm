import "../SettingsPanel.jsx";
import { LIMIT_BY } from "../providers/UsageLimitUtilities.jsx";
import { useLingui } from "@lingui/react";
export function EntityView({ entity }) {
  let { i18n, _: _ } = useLingui();
  return (
    <tr className="bg-slate-50 dark:bg-white/5">
      <th
        scope="colgroup"
        colSpan={3}
        className="truncate px-3 py-3 text-start text-sm font-semibold text-slate-900 dark:text-white"
      >
        {(({ entity: entity2, i18n: i18n2 }) => {
          let value = (({ entity: entity3, i18n: i18n3 }) =>
            entity3 === LIMIT_BY.ORG
              ? i18n3._({
                  id: "2GT3Hf",
                })
              : entity3 === LIMIT_BY.USER
                ? i18n3._({
                    id: "7PzzBU",
                  })
                : entity3 === LIMIT_BY.MODEL
                  ? i18n3._({
                      id: "scu3wk",
                    })
                  : entity3 === LIMIT_BY.CHARACTER
                    ? i18n3._({
                        id: "MnmJG1",
                      })
                    : entity3 === LIMIT_BY.PLUGIN
                      ? i18n3._({
                          id: "fOuPPd",
                        })
                      : undefined)({
            entity: entity2.entity,
            i18n: i18n2,
          });
          return entity2.entity === LIMIT_BY.ORG ||
            entity2.entity === LIMIT_BY.USER
            ? value
            : i18n2._({
                id: "AhaA6B",
                values: {
                  typeLabel: value,
                  0: entity2.entityName || entity2.entityID,
                },
              });
        })({
          entity,
          i18n,
        })}
      </th>
    </tr>
  );
}
