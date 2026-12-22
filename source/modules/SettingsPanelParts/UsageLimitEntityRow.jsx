import "../SettingsPanel.jsx";
import { LIMIT_BY } from "../providers/UsageLimitUtilities.jsx";
import { useLingui } from "@lingui/react";
export function UsageLimitEntityRow({ entity }) {
  const { i18n, _ } = useLingui();
  return (
    <tr className="bg-slate-50 dark:bg-white/5">
      <th
        scope="colgroup"
        colSpan={3}
        className="truncate px-3 py-3 text-start text-sm font-semibold text-slate-900 dark:text-white"
      >
        {(({ entity, i18n }) => {
          const typeLabel = (({ entity, i18n }) =>
            entity === LIMIT_BY.ORG
              ? i18n._({
                  id: "2GT3Hf" /* Global */,
                })
              : entity === LIMIT_BY.USER
                ? i18n._({
                    id: "7PzzBU" /* User */,
                  })
                : entity === LIMIT_BY.MODEL
                  ? i18n._({
                      id: "scu3wk" /* Model */,
                    })
                  : entity === LIMIT_BY.CHARACTER
                    ? i18n._({
                        id: "MnmJG1" /* AI Agent */,
                      })
                    : entity === LIMIT_BY.PLUGIN
                      ? i18n._({
                          id: "fOuPPd" /* Plugin */,
                        })
                      : undefined)({
            entity: entity.entity,
            i18n,
          });
          return entity.entity === LIMIT_BY.ORG ||
            entity.entity === LIMIT_BY.USER
            ? typeLabel
            : i18n._({
                id: "AhaA6B" /* {typeLabel}: {0} */,
                values: {
                  typeLabel,
                  0: entity.entityName || entity.entityID,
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
