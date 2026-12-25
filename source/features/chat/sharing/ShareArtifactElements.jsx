import { Field } from "../../../shared/ui/Field.jsx";
import { Heading } from "../../../shared/ui/Heading.jsx";
import { TextAreaField } from "../../../shared/ui/TextAreaField.jsx";
import { WarningTriangleIcon } from "../../../shared/icons/WarningTriangleIcon.jsx";

export function ShareArtifactHeading(props) {
  return (
    <Heading layout="row" gap="2" scale="lg" weight="semibold" {...props} />
  );
}

export function ShareArtifactWarning(props) {
  return (
    <WarningTriangleIcon
      className="w-4 h-4 shrink-0 cursor-help text-amber-700 dark:text-amber-400"
      {...props}
    />
  );
}

export function ShareArtifactNameInput(props) {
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

export function ShareArtifactDescriptionText(props) {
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

export function ShareArtifactLink(props) {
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
