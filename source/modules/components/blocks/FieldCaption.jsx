// A form label with a muted explanation under it, for use inside a label element.
import { FormLabel } from "../ui/FormLabel.jsx";
import { MUTED_TEXT_CLASS } from "../../ui/AccountFormStyles.jsx";
import { Text } from "../ui/Text.jsx";
import { joinClassNames } from "../../ChatUtilitiesParts/helpers/joinClassNames.jsx";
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
