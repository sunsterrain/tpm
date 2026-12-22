// A form label with a muted helper line under it.
import {
  FIELD_LABEL_CLASS,
  MUTED_TEXT_CLASS,
} from "../../ui/AccountFormStyles.jsx";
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
      <label
        data-element-id={elementId}
        className={FIELD_LABEL_CLASS}
        htmlFor={htmlFor}
      >
        {label}
      </label>
      <Stack mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>
        {hint}
      </Stack>
    </div>
  );
}
