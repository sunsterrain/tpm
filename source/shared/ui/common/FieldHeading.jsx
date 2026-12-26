import { MUTED_TEXT_CLASS } from "../AccountFormStyles.ts";
import { FormLabel } from "../FormLabel.jsx";
import { joinClassNames } from "../../utils/joinClassNames.ts";
import { Stack } from "../Stack.jsx";

export function FieldHeading({ "data-element-id": elementId, htmlFor, label, hint }) {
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
