import { Row } from "../../shared/ui/Row.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function WorkspaceTabSkeletonSection(props: StackProps) {
  return <Stack fullHeight fullWidth overflow="hidden" padding="6" {...props} />;
}

export function SkeletonCard(props: StackProps) {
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

export function SkeletonSidebar(props: StackProps) {
  return <Stack hidden className="w-60" noShrink space="5" extraClassName="lg:block" {...props} />;
}

export function SkeletonListRow(props: ComponentProps<typeof Row>) {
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

export function SkeletonTextGroup(props: StackProps) {
  return <Stack minZero grow space="3" py="1" {...props} />;
}

export function TabSkeletonHeader({
  isTeamsTab,
  ...props
}: Omit<ComponentProps<"div">, "isTeamsTab"> & { isTeamsTab: boolean }) {
  return (
    <div
      className={
        isTeamsTab
          ? "mx-auto flex max-w-xl flex-col items-center gap-4 py-8"
          : "flex flex-wrap items-start justify-between gap-4"
      }
      {...props}
    />
  );
}

export function TabSkeletonItems({
  isGridTab,
  ...props
}: Omit<StackProps, "isGridTab"> & { isGridTab: boolean }) {
  return (
    <Stack
      grow
      minZero
      className={isGridTab ? "grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3" : "space-y-3"}
      {...props}
    />
  );
}
