import { Field } from "../../shared/ui/Field.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function PromptLibrarySearchInput(props: FieldProps) {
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

export function PromptSearchIconSlot(props: TextProps) {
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
