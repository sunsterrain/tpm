import { Button } from "../../shared/ui/Button.tsx";
import { ContainerBox } from "../../shared/ui/ContainerBox.tsx";
import { Field } from "../../shared/ui/Field.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function TextStyleCard(props: ComponentProps<typeof ContainerBox>) {
  return <ContainerBox layout="column" gap="2" minZero py="2" {...props} />;
}

export function TextStyleRow(props: ComponentProps<typeof Row>) {
  return <Row minZero grow gap="1" className="@[50rem]/editor-toolbar:gap-2" {...props} />;
}

export function FormattingToolbarEnd(props: ComponentProps<typeof Row>) {
  return (
    <Row ms="auto" noShrink gap="1" extraClassName="@[50rem]/editor-toolbar:gap-2" {...props} />
  );
}

export function LinkUrlRow(props: StackProps) {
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

export function LinkUrlField(props: FieldProps) {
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

export function ApplyButton(props: ButtonProps) {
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
