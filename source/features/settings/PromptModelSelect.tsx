import { InsetSelectField } from "../../shared/ui/fields/InsetSelectField.tsx";
import type { ReactNode } from "react";

interface PromptModelSelectProps {
  elementId: string;
  modelID: any;
  modelTitlesByID: string;
  modelOptions: any[];
  onModelChange: (newModelID: string) => void;
  emptyLabel: ReactNode;
}

/** Model picker of an internal prompt; `emptyLabel` is shown while no model is chosen. */
export function PromptModelSelect({
  elementId,
  modelID,
  modelTitlesByID,
  modelOptions,
  onModelChange,
  emptyLabel,
}: PromptModelSelectProps) {
  return (
    <InsetSelectField
      data-element-id={elementId}
      className="mt-1"
      value={modelTitlesByID[modelID!] ? modelID : ""}
      onChange={(event) => onModelChange(event.target.value)}
    >
      <option value={""}>{emptyLabel}</option>
      {modelOptions.map((modelOption) => (
        <option value={modelOption.id} key={modelOption.id}>
          {modelOption.title}
        </option>
      ))}
    </InsetSelectField>
  );
}
