import { Field } from "../../shared/ui/Field.jsx";
import { Text } from "../../shared/ui/Text.jsx";

export function PromptLibrarySearchInput(props) {
  return (
    <Field
      text="fine"
      rounded="lg"
      padding="y2"
      fullWidth
      ps="9"
      pe="3"
      fill="zincDeepDark"
      lineColor="gray300"
      bordered
      className="dark:border-gray-700"
      {...props}
    />
  );
}

export function PromptSearchIconSlot(props) {
  return (
    <Text
      layout="row"
      tone="captionGray"
      position="absolute"
      edges="row"
      ps="3"
      insetTo="start"
      justify="center"
      className="self-center"
      {...props}
    />
  );
}
