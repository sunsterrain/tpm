import { Row } from "../components/ui/Row.jsx";
import { Stack } from "../components/ui/Stack.jsx";

export function WorkspaceTabSkeletonSection(props) {
  return (
    <Stack fullHeight fullWidth overflow="hidden" padding="6" {...props} />
  );
}

export function SkeletonCard(props) {
  return (
    <Stack
      space="5"
      rounded="xl"
      bordered
      line="slateLight"
      padding="6"
      extraClassName="dark:border-white/10"
      {...props}
    />
  );
}

export function SkeletonSidebar(props) {
  return (
    <Stack
      hidden
      className="w-60"
      noShrink
      space="5"
      extraClassName="lg:block"
      {...props}
    />
  );
}

export function SkeletonListRow(props) {
  return (
    <Row
      align="start"
      gap="4"
      rounded="xl"
      bordered
      line="slateLight"
      padding="4"
      extraClassName="dark:border-white/10"
      {...props}
    />
  );
}

export function SkeletonTextGroup(props) {
  return <Stack minZero grow space="3" py="1" {...props} />;
}
