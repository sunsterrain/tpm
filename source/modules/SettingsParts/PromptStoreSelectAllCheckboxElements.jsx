import { Button } from "../components/ui/Button.jsx";
import { Field } from "../components/ui/Field.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { Row } from "../components/ui/Row.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";

export function PromptStoreSearchInput(props) {
  return (
    <Field
      variant="soft10"
      layout="filled"
      rounded="xl"
      fullWidth
      text="base"
      ps="10"
      pe="2"
      fullHeight
      className="grow"
      {...props}
    />
  );
}

export function PromptTagRow(props) {
  return (
    <Row
      padding="4"
      bordered
      line="grayMid"
      rounded="xl"
      gap="4"
      fullHeight
      fullWidth
      {...props}
    />
  );
}

export function StorePromptTitle(props) {
  return (
    <Heading
      level={3}
      leading="5"
      lineClamp="1"
      scale="lg"
      weight="semibold"
      {...props}
    />
  );
}

export function PromptTagText(props) {
  return (
    <WrappingRow
      align="center"
      gap="1"
      tone="body"
      textSize="xs"
      extraClassName="leading-5"
      {...props}
    />
  );
}

export function PromptStorePromptAddButton(props) {
  return (
    <Button
      rounded="md"
      weight="medium"
      layout="inlineRow"
      gap="2"
      focusRing
      scale="sm"
      padding="compact"
      border
      tone="white"
      line="transparent"
      fill="greenStrong"
      shadow="sm"
      disabledFill="gray"
      className="h-fit hover:bg-green-600/80 active:bg-green-600/75 focus:ring-green-600"
      {...props}
    />
  );
}
