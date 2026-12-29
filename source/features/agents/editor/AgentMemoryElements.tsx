import { SelectField } from "../../../shared/ui/SelectField.tsx";
import { TextAreaField } from "../../../shared/ui/TextAreaField.tsx";
import type { FieldProps } from "../../../shared/ui/Field.tsx";

export function AgentsEditorTrainingDataAccessSelect(props: FieldProps) {
  return (
    <SelectField
      scale="selectLoose"
      rounded="md"
      layout="animated"
      focusLine="blueRing"
      fill="zincDark"
      lineColor="gray300"
      bordered
      {...props}
    />
  );
}

export function AgentsEditorTrainingExampleUserText(props: FieldProps) {
  return (
    <TextAreaField
      variant="raisedLight"
      scale="roomy"
      rounded="md"
      layout="animated"
      focusLineDark="blue"
      className="dark:border-gray-500"
      {...props}
    />
  );
}

export function AgentsEditorTrainingExampleAssistantText(props: FieldProps) {
  return (
    <TextAreaField
      variant="raisedLight"
      scale="roomy"
      rounded="md"
      layout="animated"
      className="dark:border-gray-600"
      {...props}
    />
  );
}
