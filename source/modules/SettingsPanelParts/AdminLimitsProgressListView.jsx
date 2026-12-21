import { adminTableHeaderClasses } from "../SettingsPanel.jsx";
import { RefreshIcon } from "../ChatStorage.jsx";
import { SidebarThemedIconButton } from "../ui/SidebarIconButton.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import { EntityView } from "./EntityView.jsx";
import { EntityRuleView } from "./EntityRuleView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
export function AdminLimitsProgressListView({ entities, loading, onRefresh }) {
  let { _: _ } = useLingui();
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
              <Stack
                layout="row"
                align="center"
                gap="1"
                fullWidth
                className="mx-auto max-w-2xl"
              >
                <Trans id="7FaY4u" />
                <SidebarThemedIconButton
                  data-element-id="admin-limits-progress-refresh-button"
                  type="button"
                  onClick={onRefresh}
                  disabled={loading}
                  icon={RefreshIcon}
                  iconClassName={loading ? "animate-spin" : ""}
                  tooltipContent={_({
                    id: "_zZIA3",
                  })}
                  aria-label={_({
                    id: "_zZIA3",
                  })}
                  size="small"
                  followSidebarTheme={false}
                />
              </Stack>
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
        {entities.map((entity) => {
          let rules = entity.rules;
          return (
            <tbody
              data-element-id="admin-limits-progress-item"
              data-element-key={entity.id}
              key={entity.id}
            >
              <EntityView entity={entity} />
              {rules.map((rule, index) => (
                <EntityRuleView
                  entity={entity}
                  rule={rule}
                  isFirstOfMetric={
                    0 === index || rules[index - 1].limitBy !== rule.limitBy
                  }
                  key={rule.id}
                />
              ))}
            </tbody>
          );
        })}
      </table>
    </div>
  );
}
