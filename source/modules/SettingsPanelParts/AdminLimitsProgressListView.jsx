import { adminTableHeaderClasses } from "../SettingsPanel.jsx";
import { RefreshIcon } from "../ChatStorage.jsx";
import { SidebarThemedIconButton } from "../ui/SidebarIconButton.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import { EntityView } from "./EntityView.jsx";
import { EntityRuleView } from "./EntityRuleView.jsx";
export function AdminLimitsProgressListView({ entities, loading, onRefresh }) {
  let { _: i } = useLingui();
  return (
    <div className="overflow-x-auto">
      <table
        data-element-id="admin-limits-progress-list"
        className="w-full min-w-[540px] divide-y divide-slate-900/10 dark:divide-white/10"
      >
        <thead>
          <tr>
            <th
              scope="col"
              className={joinClassNames(
                adminTableHeaderClasses,
                "w-28 text-start",
              )}
            >
              <Trans id="yRkqG9" />
            </th>
            <th
              scope="col"
              className={joinClassNames(adminTableHeaderClasses, "text-start")}
            >
              <div className="mx-auto flex w-full max-w-2xl items-center gap-1">
                <Trans id="7FaY4u" />
                <SidebarThemedIconButton
                  data-element-id="admin-limits-progress-refresh-button"
                  type="button"
                  onClick={onRefresh}
                  disabled={loading}
                  icon={RefreshIcon}
                  iconClassName={loading ? "animate-spin" : ""}
                  tooltipContent={i({
                    id: "_zZIA3",
                  })}
                  aria-label={i({
                    id: "_zZIA3",
                  })}
                  size="small"
                  followSidebarTheme={false}
                />
              </div>
            </th>
            <th
              scope="col"
              className={joinClassNames(
                adminTableHeaderClasses,
                "w-48 text-start",
              )}
            >
              <Trans id="NzGdtw" />
            </th>
          </tr>
        </thead>
        {entities.map((e) => {
          let rules = e.rules;
          return (
            <tbody
              data-element-id="admin-limits-progress-item"
              data-element-key={e.id}
              key={e.id}
            >
              <EntityView entity={e} />
              {rules.map((a, l) => (
                <EntityRuleView
                  entity={e}
                  rule={a}
                  isFirstOfMetric={
                    0 === l || rules[l - 1].limitBy !== a.limitBy
                  }
                  key={a.id}
                />
              ))}
            </tbody>
          );
        })}
      </table>
    </div>
  );
}
