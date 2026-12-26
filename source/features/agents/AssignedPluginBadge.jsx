import { WarningTriangleIcon } from "../../shared/icons/WarningTriangleIcon.jsx";
import { smallLabelClasses } from "./ui/smallLabelClasses.js";

import { PluginIcon } from "../plugins/PluginIcon.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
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
      className={joinClassNames(smallLabelClasses)}
      data-tooltip-id={tooltipID}
      tabIndex={available ? undefined : 0}
    >
      {available ? (
        <Text layout="row" box="4" justify="center">
          <PluginIcon plugin={assignedPlugin} />
        </Text>
      ) : (
        <WarningTriangleIcon className="w-4 h-4" />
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
