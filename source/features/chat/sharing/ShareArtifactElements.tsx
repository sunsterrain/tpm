import { Field } from "../../../shared/ui/Field.tsx";
import { Heading } from "../../../shared/ui/Heading.tsx";
import { TextAreaField } from "../../../shared/ui/TextAreaField.tsx";
import { WarningTriangleIcon } from "../../../shared/icons/WarningTriangleIcon.tsx";
import type { FieldProps } from "../../../shared/ui/Field.tsx";
import type { ComponentProps } from "react";

export function ShareArtifactHeading(props: ComponentProps<typeof Heading>) {
  return <Heading layout="row" gap="2" scale="lg" weight="semibold" {...props} />;
}

export function ShareArtifactWarning(props: ComponentProps<typeof WarningTriangleIcon>) {
  return (
    <WarningTriangleIcon
      className="w-4 h-4 shrink-0 cursor-help text-amber-700 dark:text-amber-400"
      {...props}
    />
  );
}

export function ShareArtifactNameInput(props: FieldProps) {
  return (
    <Field
      line="grayZinc"
      padding="row"
      focusLine="blueRing"
      rounded="xl"
      layout="none"
      fullWidth
      text="sm"
      fill="zincDeepDark"
      lifted
      {...props}
    />
  );
}

export function ShareArtifactDescriptionText(props: FieldProps) {
  return (
    <TextAreaField
      line="grayZinc"
      padding="row"
      focusLine="blueRing"
      rounded="xl"
      layout="none"
      fullWidth
      text="sm"
      fill="zincDeepDark"
      lifted
      className="resize-y"
      {...props}
    />
  );
}

export function ShareArtifactLink(props: FieldProps) {
  return (
    <Field
      line="grayZinc"
      padding="row"
      focusLine="blueRing"
      rounded="xl"
      layout="none"
      text="sm"
      grow
      fill="zincDeepDark"
      minZero
      lifted
      className="cursor-pointer"
      {...props}
    />
  );
}
