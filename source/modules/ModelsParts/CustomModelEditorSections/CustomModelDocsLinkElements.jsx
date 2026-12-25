import { Row } from "../../components/ui/Row.jsx";
import { Stack } from "../../components/ui/Stack.jsx";

export function EditCustomModelSection(props) {
  return (
    <Stack
      layout="column"
      line="slateGlassStrong"
      gap="3"
      mb="3"
      pb="3"
      borderBottom
      className="md:flex-row md:items-center md:justify-between"
      {...props}
    />
  );
}

export function ModelDocsRow(props) {
  return (
    <Row
      gap="1"
      antialiased
      shrinkNone
      justify="start"
      maxWidth="full"
      overflow="xAuto"
      align="none"
      {...props}
    />
  );
}

export function ModelDocsTabs(props) {
  return (
    <Stack
      layout="inline"
      padding="1"
      fill="grayLight"
      rounded="lg"
      {...props}
    />
  );
}
