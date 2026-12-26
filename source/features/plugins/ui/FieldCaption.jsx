import { FormLabel } from "../../../shared/ui/FormLabel.jsx";
import { MUTED_TEXT_CLASS } from "../../../shared/ui/AccountFormStyles.ts";
import { Text } from "../../../shared/ui/Text.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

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
