import { IconButton } from "../components/ui/IconButton.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Stack } from "../components/ui/Stack.jsx";

export function ChatsRow(props) {
  return (
    <Row
      className="flex-row"
      gap="2"
      overflow="xAuto"
      scrollbar
      pb="2"
      align="none"
      {...props}
    />
  );
}

export function CloudFilesTypeButton(props) {
  return (
    <IconButton
      grow
      layout="row"
      gap="2"
      wrap="nowrap"
      className="outline-none"
      scale="sm"
      weight="medium"
      extraClassName="disabled:pointer-events-none"
      {...props}
    />
  );
}

export function InfoCircleIconRow(props) {
  return (
    <Row
      fullWidth
      tone="label"
      padding="3"
      extraClassName="bg-slate-100 dark:bg-slate-800"
      rounded="lg"
      gap="2"
      textSize="xs"
      align="none"
      {...props}
    />
  );
}

export function NoResultsSection(props) {
  return <Stack pb="8" pt="8" textAlign="center" tone="body" {...props} />;
}
