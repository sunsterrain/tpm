import { joinClassNames } from "../utils/joinClassNames.ts";
import { Field, type FieldProps } from "./Field.tsx";

// A horizontal slider.
// Every other prop goes to Field.
export function RangeSlider(props: Omit<FieldProps, "value"> & { value?: any }) {
  return (
    <Field
      scale="slider"
      variant="filled"
      {...props}
      className={joinClassNames("rounded-lg", props.className)}
    />
  );
}
