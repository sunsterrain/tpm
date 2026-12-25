import { Column } from "../../shared/ui/Column.jsx";
import {
  ConnectorChoiceCard,
  ConnectorChoiceHeader,
  ConnectorChoiceTags,
  ConnectorChoiceTag,
  ConnectorFeatureList,
  ConnectorFeatureCheck,
} from "./McpConnectorSetupElements.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { Trans } from "@lingui/react";

export function McpConnectorTypePicker({
  translate,
  selectedConnectorType,
  setSelectedConnectorType,
  selectConnectorType,
}) {
  return (
    <Column gap="4">
      {[
        {
          id: "local",
          label: translate({
            id: "xqoJ1u" /* This Device */,
          }),
          features: [
            translate({
              id: "3WkBgA" /* Run MCP servers directly on this device */,
            }),
            translate({
              id: "BwAUx_" /* Easy access local files, folders, and apps (read/write/execute) */,
            }),
            translate({
              id: "9l4ATe" /* Keep the servers running in the background to use the MCP tools */,
            }),
          ],
          tags: [
            translate({
              id: "SPNbMN" /* Easy setup */,
            }),
            translate({
              id: "dDfWQx" /* Single device only */,
            }),
          ],
        },
        {
          id: "remote",
          label: translate({
            id: "91qraF" /* Remote Server */,
          }),
          features: [
            translate({
              id: "8lyIgp" /* Use your own remote server to run MCP */,
            }),
            translate({
              id: "qJw3vL" /* Securely run MCP servers without giving access to your local device */,
            }),
            translate({
              id: "rBPHiL" /* Easy access to MCP tools on TypingMind across multiple devices */,
            }),
          ],
          tags: [
            translate({
              id: "eiGNYb" /* Advanced setup */,
            }),
            translate({
              id: "Pg-8AP" /* Isolated environment */,
            }),
          ],
        },
      ].map((item) => (
        <ConnectorChoiceCard
          className={
            item.id === selectedConnectorType
              ? "border-blue-500 ring-1 ring-blue-500"
              : "dark:border-zinc-600 border-gray-200"
          }
          key={item.label}
        >
          <ConnectorChoiceHeader>
            <Row justify="start" gap="2">
              <input
                data-element-id="mcp-setup-mode-radio-input"
                data-element-key={item.id}
                type="radio"
                checked={item.id === selectedConnectorType}
                onChange={() => setSelectedConnectorType(item.id)}
              />
              <Paragraph weight="bold" nowrap>
                {item.label}
              </Paragraph>
            </Row>
            <ConnectorChoiceTags>
              {item.tags.map((tag) => (
                <ConnectorChoiceTag key={tag}>{tag}</ConnectorChoiceTag>
              ))}
            </ConnectorChoiceTags>
          </ConnectorChoiceHeader>
          <ConnectorFeatureList>
            {item.features.map((feature) => (
              <div className={""} key={feature}>
                <ConnectorFeatureCheck /> {feature}
              </div>
            ))}
          </ConnectorFeatureList>
        </ConnectorChoiceCard>
      ))}
      <div>
        <ThemedButton
          data-element-id="mcp-setup-mode-next-button"
          disabled={!selectedConnectorType}
          onClick={() => {
            selectConnectorType(selectedConnectorType);
          }}
          fullWidth
        >
          <Trans id="hXzOVo" /* Next */ />
        </ThemedButton>
      </div>
    </Column>
  );
}
