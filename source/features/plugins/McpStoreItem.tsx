import type { Plugin } from "../../shared/types";
import { Box } from "../../shared/ui/Box.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import type { ComponentProps } from "react";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { getPluginIconUrl } from "./pluginsHelpers.ts";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { StoreInstallButton } from "./ui/StoreInstallButton.tsx";
import { Trans } from "@lingui/react";
import type { McpStoreServer } from "../../shared/types";

function McpsStoreItem(props: ComponentProps<typeof SplitRow>) {
  return (
    <SplitRow
      fullWidth
      padding="4"
      gap="2"
      rounded="xl"
      bordered
      line="slate"
      highlight="glass"
      group
      cursor="pointer"
      {...props}
    />
  );
}

function McpStoreItemTitle(props: ComponentProps<typeof Heading>) {
  return <Heading level={3} weight="semibold" scale="sm" lineClamp="2" {...props} />;
}

interface McpStoreItemProps {
  server: any;
  setSelectedServer: (server: McpStoreServer) => void;
  onDetailChange?: (value: boolean) => void;
  isSelectingMultiple: boolean;
  selectedTools: any[];
  setSelectedTools: (value: (previousItems: any[]) => any[]) => void;
  addServer: (server: Plugin) => Promise<void>;
  isDisabled: boolean;
}

export function McpStoreItem({
  server,
  setSelectedServer,
  onDetailChange,
  isSelectingMultiple,
  selectedTools,
  setSelectedTools,
  addServer,
  isDisabled,
}: McpStoreItemProps) {
  return (
    <McpsStoreItem
      data-element-id="mcps-store-item"
      data-element-key={server.url}
      onClick={() => {
        setSelectedServer(server);
        onDetailChange?.(true);
      }}
      key={server.url}
    >
      <SplitRow overflow="hidden" gap="4">
        <Row justify="start" gap="4" fullWidth>
          <Stack shrinkNone>
            {getPluginIconUrl(server) ? (
              <Box
                as="img"
                src={getPluginIconUrl(server)}
                alt={server.name}
                box="10"
                rounded="lg"
                fit="contain"
                onError={(event: any) => {
                  event.target.style.display = "none";
                }}
              />
            ) : null}
          </Stack>
          <Stack fullWidth space="1">
            <McpStoreItemTitle>{server.name}</McpStoreItemTitle>
            <Paragraph scale="xs" tone="soft" lineClamp="2">
              {server.oneLiner}
            </Paragraph>
          </Stack>
        </Row>
      </SplitRow>
      {isSelectingMultiple ? (
        <div
          data-element-id="mcps-store-item-select-panel"
          onClick={(event) => event.stopPropagation()}
        >
          <LabeledCheckbox
            data-element-id="mcps-store-item-checkbox"
            checked={selectedTools.includes(server.url)}
            onChange={() => {
              const url = server.url;
              setSelectedTools((previousItems) =>
                previousItems.includes(url)
                  ? previousItems.filter((previousItem) => previousItem !== url)
                  : [...previousItems, url],
              );
            }}
          />
        </div>
      ) : (
        <div>
          <StoreInstallButton
            data-element-id="mcps-store-item-install-button"
            onClick={(event) => {
              event.stopPropagation();
              addServer(server);
            }}
            disabled={isDisabled}
            wrap="nowrap"
          >
            <Trans id="TKQ7K-" /* Install */ />
          </StoreInstallButton>
        </div>
      )}
    </McpsStoreItem>
  );
}
