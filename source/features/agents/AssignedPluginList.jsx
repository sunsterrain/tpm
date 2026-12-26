import { Box } from "../../shared/ui/Box.jsx";
import { NoneText } from "./ui/NoneText.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";

/** The plugins the agent may use. */
export function AssignedPluginList({ character }) {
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
