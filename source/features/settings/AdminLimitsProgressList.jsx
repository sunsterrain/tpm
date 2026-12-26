import { Box } from "../../shared/ui/Box.jsx";
import { RefreshIcon } from "../../shared/icons/RefreshIcon.jsx";
import { SidebarThemedIconButton } from "./ui/SidebarIconButton.jsx";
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
            <Box
              as="th"
              scope="col"
              tone="strong"
              textSize="sm"
              textAlign="start"
              weight="semibold"
              px="3"
              py="3.5"
              w="28"
            >
              <Trans id="yRkqG9" /* Limit */ />
            </Box>
            <Box
              as="th"
              scope="col"
              tone="strong"
              textSize="sm"
              textAlign="start"
              weight="semibold"
              px="3"
              py="3.5"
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
            </Box>
            <TableHeader
              scope="col"
              layout="start"
              w="48"
              tone="strong"
              scale="sm"
              weight="semibold"
              px="3"
              py="3.5"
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
                  isFirstOfMetric={index === 0 || rules[index - 1].limitBy !== rule.limitBy}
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
