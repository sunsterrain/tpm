import type { ComponentProps } from "react";
import { LIMIT_BY } from "../account/UsageLimitUtilities.ts";
import { useLingui } from "@lingui/react";

import type { I18n } from "@lingui/core";

function GlobalHeaderCell(props: ComponentProps<"th">) {
  return (
    <th
      className="text-slate-900 dark:text-white text-sm font-semibold text-start truncate px-3 py-3"
      {...props}
    />
  );
}

function getTypeLabel({ entity, i18n }: { entity: any; i18n: I18n }) {
  if (entity === LIMIT_BY.ORG) return i18n._("Global");
  if (entity === LIMIT_BY.USER) return i18n._("User");
  if (entity === LIMIT_BY.MODEL) return i18n._("Model");
  if (entity === LIMIT_BY.CHARACTER) return i18n._("AI Agent");
  if (entity === LIMIT_BY.PLUGIN) return i18n._("Plugin");
  return undefined;
}

function getEntityLabel({ entity, i18n }: { entity: any; i18n: I18n }) {
  const typeLabel = getTypeLabel({
    entity: entity.entity,
    i18n,
  });
  return entity.entity === LIMIT_BY.ORG || entity.entity === LIMIT_BY.USER
    ? typeLabel
    : i18n._("{typeLabel}: {0}", {
        typeLabel,
        0: entity.entityName || entity.entityID,
      });
}

export function UsageLimitEntityRow({ entity }: { entity: any }) {
  const { i18n, _: translate } = useLingui();
  return (
    <tr className="bg-slate-50 dark:bg-white/5">
      <GlobalHeaderCell scope="colgroup" colSpan={3}>
        {getEntityLabel({
          entity,
          i18n,
        })}
      </GlobalHeaderCell>
    </tr>
  );
}
