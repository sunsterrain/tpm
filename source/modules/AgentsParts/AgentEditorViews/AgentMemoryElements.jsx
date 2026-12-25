import { SelectField } from "../../components/ui/SelectField.jsx";
import { TextAreaField } from "../../components/ui/TextAreaField.jsx";

export function AgentsEditorTrainingDataAccessSelect(props) {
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

export function AgentsEditorTrainingExampleUserText(props) {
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

export function AgentsEditorTrainingExampleAssistantText(props) {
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
