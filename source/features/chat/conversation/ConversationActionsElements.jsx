import { Button } from "../../../shared/ui/Button.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { Text } from "../../../shared/ui/Text.jsx";

export function MessageActionsRow(props) {
  return <Row textAlign="center" fullWidth justify="end" gap="1" {...props} />;
}

export function ItemDataElementIdItemIdButton(props) {
  return (
    <Button
      rounded="lg"
      weight="semibold"
      layout="inlineCenter"
      transition="all"
      scale="xs"
      wrap="nowrap"
      noShrink
      group
      h="9"
      {...props}
    />
  );
}

export function MessageActionIconSlot(props) {
  return (
    <Text
      layout="row"
      w="9"
      justify="center"
      squareAspect
      className="@[640px]/chat-composer:hidden"
      {...props}
    />
  );
}

export function MessageActionIcon(props) {
  return (
    <Text
      hidden
      ps="2.5"
      w="auto"
      justify="center"
      alignItems="center"
      className="pe-3.5 aspect-auto @[640px]/chat-composer:flex"
      {...props}
    />
  );
}

export function MessageActionLabel(props) {
  return (
    <Text
      inlineBlock
      antialiased
      ms="1.5"
      layout="center"
      scale="sm"
      weight="semibold"
      extraClassName="leading-5"
      {...props}
    />
  );
}
