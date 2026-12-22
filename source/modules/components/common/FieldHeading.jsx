// A form label with a muted helper line under it.
import { MUTED_TEXT_CLASS } from "../../ui/AccountFormStyles.jsx";
import { FormLabel } from "../ui/FormLabel.jsx";
import { joinClassNames } from "../../ChatUtilitiesParts/helpers/joinClassNames.jsx";
import { Stack } from "../ui/Stack.jsx";
export function FieldHeading({
  "data-element-id": elementId,
  htmlFor,
  label,
  hint,
}) {
  return (
    <div>
      <FormLabel data-element-id={elementId} htmlFor={htmlFor}>
        {label}
      </FormLabel>
      <Stack mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>
        {hint}
      </Stack>
    </div>
  );
}
