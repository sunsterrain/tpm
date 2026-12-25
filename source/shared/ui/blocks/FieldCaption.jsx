import { FormLabel } from "../FormLabel.jsx";
import { MUTED_TEXT_CLASS } from "../AccountFormStyles.js";
import { Text } from "../Text.jsx";
import { joinClassNames } from "../../utils/joinClassNames.js";

export function FieldCaption({ label, children }) {
  return (
    <Text block>
      <FormLabel as="span">{label}</FormLabel>
      <Text block mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>
        {children}
      </Text>
    </Text>
  );
}
