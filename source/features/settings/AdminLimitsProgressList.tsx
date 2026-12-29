import { Box } from "../../shared/ui/Box.tsx";
import { RefreshIcon } from "../../shared/icons/RefreshIcon.tsx";
import { SidebarThemedIconButton } from "./ui/SidebarIconButton.tsx";
import { useLingui, Trans } from "@lingui/react";
import { UsageLimitEntityRow } from "./UsageLimitEntityRow.tsx";
import { UsageLimitRuleRow } from "./UsageLimitRuleRow.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { DividedTable } from "../../shared/ui/common/DividedTable.tsx";
import { TableHeader } from "../../shared/ui/TableHeader.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import type { UsageLimitRule } from "../../shared/types";
import type { MouseEventHandler, ComponentProps } from "react";

function UsageRow(props: ComponentProps<typeof Row>) {
  return <Row mx="auto" fullWidth maxWidth="2xl" gap="1" {...props} />;
}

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
    </Stack>
  );
}
