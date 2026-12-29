import { Box } from "../../shared/ui/Box.tsx";
import { NoneText } from "./ui/NoneText.tsx";
import { PluginIcon } from "../plugins/PluginIcon.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import type { Agent } from "../../shared/types";

/** The plugins the agent may use. */
export function AssignedPluginList({ character }: { character: Agent }) {
  return (
    <Column pb="5" gap="5">
      {Object.values(character?.assignedPlugins || {})?.length ? (
        <Box as="ol" space="2" marker="decimal">
          {Object.values(character?.assignedPlugins || {})?.map((plugin, index) => (
            <Row as="li" preLine gap="2" key={index}>
              <span>{index + 1}.</span>
              <PluginIcon plugin={plugin} />
              <span>{plugin.title}</span>
            </Row>
          ))}
        </Box>
      ) : (
        <NoneText as="div" />
      )}
    </Column>
  );
}
