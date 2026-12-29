import type { ComponentProps, Dispatch, SetStateAction } from "react";

import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import type { Translate } from "../../shared/types";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { Trans } from "@lingui/react";

interface McpConnectorTypePickerProps {
  translate: Translate;
  selectedConnectorType: boolean;
  setSelectedConnectorType: Dispatch<SetStateAction<boolean>>;
  selectConnectorType: (selectedType: boolean) => void;
}

export function McpConnectorTypePicker({
  translate,
  selectedConnectorType,
  setSelectedConnectorType,
  selectConnectorType,
}: McpConnectorTypePickerProps) {
  return (
    <div className="flex flex-col gap-4">
      {[
        {
          id: "local",
          label: translate("This Device"),
          features: [
            translate("Run MCP servers directly on this device"),
            translate("Easy access local files, folders, and apps (read/write/execute)"),
            translate("Keep the servers running in the background to use the MCP tools"),
          ],
          tags: [translate("Easy setup"), translate("Single device only")],
        },
        {
          id: "remote",
          label: translate("Remote Server"),
          features: [
            translate("Use your own remote server to run MCP"),
            translate("Securely run MCP servers without giving access to your local device"),
            translate("Easy access to MCP tools on TypingMind across multiple devices"),
          ],
          tags: [translate("Advanced setup"), translate("Isolated environment")],
        },
      ].map((item: any) => (
        <ConnectorChoiceCard selected={item.id === selectedConnectorType} key={item.label}>
          <div className="flex justify-between items-center border-b border-gray-200 dark:border-zinc-400 gap-2 py-3 px-4">
            <div className="flex items-center justify-start gap-2">
              <input
                data-element-id="mcp-setup-mode-radio-input"
                data-element-key={item.id}
                type="radio"
                checked={item.id === selectedConnectorType}
                onChange={() => setSelectedConnectorType(item.id)}
              />
              <p className="font-bold whitespace-nowrap">{item.label}</p>
            </div>
            <div className="flex items-center justify-end sm:justify-center gap-2 flex-wrap">
              {item.tags.map((tag: string) => (
                <ConnectorChoiceTag key={tag}>{tag}</ConnectorChoiceTag>
              ))}
            </div>
          </div>
          <div className="space-y-2 p-4 text-sm font-normal">
            {item.features.map((feature: any) => (
              <div className={""} key={feature}>
                <CheckIcon className="w-4 h-4 text-green-500 inline align-middle" /> {feature}
              </div>
            ))}
          </div>
        </ConnectorChoiceCard>
      ))}
      <div>
        <ThemedButton
          data-element-id="mcp-setup-mode-next-button"
          disabled={!selectedConnectorType}
          onClick={() => {
            selectConnectorType(selectedConnectorType);
          }}
          className="w-full"
        >
          <Trans id="Next" />
        </ThemedButton>
      </div>
    </div>
  );
}

function ConnectorChoiceCard({
  selected,
  ...props
}: Omit<ComponentProps<"label">, "selected"> & { selected: boolean }) {
  return (
    <label
      className={`block rounded-lg border cursor-pointer shadow-md ${selected ? "border-blue-500 ring-1 ring-blue-500" : "dark:border-zinc-600 border-gray-200"}`}
      {...props}
    />
  );
}

function ConnectorChoiceTag(props: ComponentProps<"span">) {
  return (
    <span
      className="text-xs font-semibold text-gray-500 bg-gray-200 dark:bg-slate-700 rounded-full px-2 py-1"
      {...props}
    />
  );
}
