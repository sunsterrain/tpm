import { Box } from "../../shared/ui/Box.tsx";
import { LIMIT_BY } from "../account/UsageLimitUtilities.ts";
import { useLingui } from "@lingui/react";
import { TableHeader } from "../../shared/ui/TableHeader.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { I18n } from "@lingui/core";

function GlobalHeaderCell(props: TextProps) {
  return (
    <TableHeader
      tone="strong"
      scale="sm"
      weight="semibold"
      layout="start"
      truncate
      px="3"
      py="3"
      {...props}
    />
  );
}

function getTypeLabel({ entity, i18n }: { entity: any; i18n: I18n }) {
  if (entity === LIMIT_BY.ORG)
    return i18n._({
      id: "2GT3Hf" /* Global */,
    });
  if (entity === LIMIT_BY.USER)
    return i18n._({
      id: "7PzzBU" /* User */,
    });
  if (entity === LIMIT_BY.MODEL)
    return i18n._({
      id: "scu3wk" /* Model */,
    });
  if (entity === LIMIT_BY.CHARACTER)
    return i18n._({
      id: "MnmJG1" /* AI Agent */,
    });
  if (entity === LIMIT_BY.PLUGIN)
    return i18n._({
      id: "fOuPPd" /* Plugin */,
    });
  return undefined;
}

function getEntityLabel({ entity, i18n }: { entity: any; i18n: I18n }) {
  const typeLabel = getTypeLabel({
    entity: entity.entity,
    i18n,
  });
  return entity.entity === LIMIT_BY.ORG || entity.entity === LIMIT_BY.USER
    ? typeLabel
    : i18n._({
        id: "AhaA6B" /* {typeLabel}: {0} */,
        values: {
          typeLabel,
          0: entity.entityName || entity.entityID,
        },
      });
}

export function UsageLimitEntityRow({ entity }: { entity: any }) {
  const { i18n, _ } = useLingui();
  return (
    <Box as="tr" fill="mist">
      <GlobalHeaderCell scope="colgroup" colSpan={3}>
        {getEntityLabel({
          entity,
          i18n,
        })}
      </GlobalHeaderCell>
    </Box>
  );
}
