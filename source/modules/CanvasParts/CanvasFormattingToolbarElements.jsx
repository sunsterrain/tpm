import { Button } from "../components/ui/Button.jsx";
import { ContainerBox } from "../components/ui/ContainerBox.jsx";
import { Field } from "../components/ui/Field.jsx";
import { Row } from "../components/ui/Row.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";

export function TextStyleCard(props) {
  return <ContainerBox layout="column" gap="2" minZero py="2" {...props} />;
}

export function TextStyleRow(props) {
  return (
    <Row
      minZero
      grow
      gap="1"
      className="@[50rem]/editor-toolbar:gap-2"
      {...props}
    />
  );
}

export function FormattingToolbarEnd(props) {
  return (
    <Row
      ms="auto"
      noShrink
      gap="1"
      extraClassName="@[50rem]/editor-toolbar:gap-2"
      {...props}
    />
  );
}

export function LinkUrlRow(props) {
  return (
    <WrappingRow
      align="center"
      gap="2"
      rounded="lg"
      bordered
      line="light"
      padding="2"
      extraClassName="dark:border-zinc-700"
      {...props}
    />
  );
}

export function LinkUrlField(props) {
  return (
    <Field
      rounded="md"
      text="sm"
      grow
      fill="clear"
      minZero
      lineColor="gray300"
      className="dark:border-zinc-600"
      {...props}
    />
  );
}

export function ApplyButton(props) {
  return (
    <Button
      variant="primaryFlat"
      rounded="md"
      weight="semibold"
      scale="xs"
      padding="cozy"
      {...props}
    />
  );
}
