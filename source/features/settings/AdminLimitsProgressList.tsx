import { RefreshIcon } from "../../shared/icons/RefreshIcon.tsx";
import { SidebarThemedIconButton } from "./ui/SidebarIconButton.tsx";
import { useLingui, Trans } from "@lingui/react";
import { UsageLimitEntityRow } from "./UsageLimitEntityRow.tsx";
import { UsageLimitRuleRow } from "./UsageLimitRuleRow.tsx";

import { DividedTable } from "../../shared/ui/common/DividedTable.tsx";

import type { UsageLimitRule } from "../../shared/types";
import type { MouseEventHandler } from "react";

interface AdminLimitsProgressListProps {
  entities: any[];
  loading: boolean;
  onRefresh: MouseEventHandler<HTMLButtonElement>;
}

export function AdminLimitsProgressList({
  entities,
  loading,
  onRefresh,
}: AdminLimitsProgressListProps) {
  const { _: translate } = useLingui();
  return (
    <div className="overflow-x-auto">
      <DividedTable data-element-id="admin-limits-progress-list">
        <thead>
          <tr>
            <th
              scope="col"
              className="text-slate-900 dark:text-white text-sm text-start font-semibold px-3 py-3.5 w-28"
            >
              <Trans id="Limit" />
            </th>
            <th
              scope="col"
              className="text-slate-900 dark:text-white text-sm text-start font-semibold px-3 py-3.5"
            >
              <div className="flex items-center mx-auto w-full max-w-2xl gap-1">
                <Trans id="Usage" />
                <SidebarThemedIconButton
                  data-element-id="admin-limits-progress-refresh-button"
                  type="button"
                  onClick={onRefresh}
                  disabled={loading}
                  icon={RefreshIcon}
                  iconClassName={loading ? "animate-spin" : ""}
                  tooltipContent={translate("Refresh usage")}
                  aria-label={translate("Refresh usage")}
                  size="small"
                  followSidebarTheme={false}
                />
              </div>
            </th>
            <th
              scope="col"
              className="text-start w-48 text-slate-900 dark:text-white text-sm font-semibold px-3 py-3.5"
            >
              <Trans id="Next reset" />
            </th>
          </tr>
        </thead>
        {entities.map((entity) => {
          const rules = entity.rules;
          return (
            <tbody
              data-element-id="admin-limits-progress-item"
              data-element-key={entity.id}
              key={entity.id}
            >
              <UsageLimitEntityRow entity={entity} />
              {rules.map((rule: UsageLimitRule, index: number) => (
                <UsageLimitRuleRow
                  entity={entity}
                  rule={rule}
                  isFirstOfMetric={index === 0 || rules[index - 1].limitBy !== rule.limitBy}
                  key={rule.id}
                />
              ))}
            </tbody>
          );
        })}
      </DividedTable>
    </div>
  );
}
