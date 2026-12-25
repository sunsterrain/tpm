import { adminTableHeaderClasses } from "../SettingsPanel.jsx";
import { RefreshIcon } from "../ChatStorage.jsx";
import { SidebarThemedIconButton } from "../ui/SidebarIconButton.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import { UsageLimitEntityRow } from "./UsageLimitEntityRow.jsx";
import { UsageLimitRuleRow } from "./UsageLimitRuleRow.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { DividedTable } from "../components/common/DividedTable.jsx";
import { TableHeader } from "../components/ui/TableHeader.jsx";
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
              <Row mx="auto" fullWidth maxWidth="2xl" gap="1">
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
              </Row>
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
