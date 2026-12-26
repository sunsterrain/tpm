import { WarningTriangleIcon } from "../../shared/icons/WarningTriangleIcon.jsx";

import { PluginIcon } from "../plugins/PluginIcon.jsx";
import { Tooltip } from "react-tooltip";
import { Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.jsx";
import { Box } from "../../shared/ui/Box.jsx";

/** The name of an assigned plugin, with a warning when it can't be used. */
export function AssignedPluginBadge({
  assignedPlugin,
  unsupportedModelNames,
  available,
  label,
  tooltipID,
}) {
  return (
    <Box
      tone={available ? "strong" : "danger"}
      layout="row"
      align="center"
      gap="1"
      textSize="xs"
      weight="semibold"
      antialiased
      data-tooltip-id={tooltipID}
      tabIndex={available ? undefined : 0}
    >
      {available ? (
        <Text layout="row" box="4" justify="center">
          <PluginIcon plugin={assignedPlugin} />
        </Text>
      ) : (
        <WarningTriangleIcon size="4" />
      )}
      <span>{label}</span>
      {available ? null : (
        <Tooltip id={tooltipID} place="top">
          {unsupportedModelNames ? (
            <Trans
              id="BUA20-"
              /* {unsupportedModelNames} can't use this plugin. */ values={{
                unsupportedModelNames,
              }}
            />
          ) : (
            <Trans
              id="4AaI7a" /* This plugin is assigned to the AI agent but could not be used. Please check if you have in... */
            />
          )}
        </Tooltip>
      )}
    </Box>
  );
}
