import { adminTableHeaderClasses } from "./settingsPanelHelpers.js";
import { RefreshIcon } from "../../services/storage/ChatStorage.jsx";
import { SidebarThemedIconButton } from "../../shared/ui/SidebarIconButton.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { useLingui, Trans } from "@lingui/react";
import { UsageLimitEntityRow } from "./UsageLimitEntityRow.jsx";
import { UsageLimitRuleRow } from "./UsageLimitRuleRow.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { DividedTable } from "../../shared/ui/common/DividedTable.jsx";
import { TableHeader } from "../../shared/ui/TableHeader.jsx";
import { UsageRow } from "./UsageRow.jsx";

export function AdminLimitsProgressList({ entities, loading, onRefresh }) {
  const { _ } = useLingui();
  return (
    <Stack overflow="xAuto">
      <DividedTable data-element-id="admin-limits-progress-list">
        <thead>
          <tr>
            <th
              scope="col"
              className={joinClassNames(
                adminTableHeaderClasses,
                "w-28 text-start",
              )}
            >
              <Trans id="yRkqG9" /* Limit */ />
            </th>
            <th
              scope="col"
              className={joinClassNames(adminTableHeaderClasses, "text-start")}
            >
              <UsageRow>
                <Trans id="7FaY4u" /* Usage */ />
                <SidebarThemedIconButton
                  data-element-id="admin-limits-progress-refresh-button"
                  type="button"
                  onClick={onRefresh}
                  disabled={loading}
                  icon={RefreshIcon}
                  iconClassName={loading ? "animate-spin" : ""}
                  tooltipContent={_({
                    id: "_zZIA3" /* Refresh usage */,
                  })}
                  aria-label={_({
                    id: "_zZIA3" /* Refresh usage */,
                  })}
                  size="small"
                  followSidebarTheme={false}
                />
              </UsageRow>
            </th>
            <TableHeader
              scope="col"
              layout="start"
              w="48"
              className={joinClassNames(adminTableHeaderClasses)}
            >
              <Trans id="NzGdtw" /* Next reset */ />
            </TableHeader>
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
              {rules.map((rule, index) => (
                <UsageLimitRuleRow
                  entity={entity}
                  rule={rule}
                  isFirstOfMetric={
                    index === 0 || rules[index - 1].limitBy !== rule.limitBy
                  }
                  key={rule.id}
                />
              ))}
            </tbody>
          );
        })}
      </DividedTable>
    </Stack>
  );
}
