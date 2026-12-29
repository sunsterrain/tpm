import { Column } from "../../../shared/ui/Column.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function SidebarContentColumn(props: StackProps) {
  return (
    <Stack
      layout="column"
      grow
      minHeightZero
      noPrint
      className="bg-gray-800 max-w-[100vw]"
      {...props}
    />
  );
}

export function DemoInstanceLabel(props: StackProps) {
  return (
    <Stack textAlign="center" textSize="xs" extraClassName="text-gray-500" my="1" {...props} />
  );
}

export function ChatSidebarPanel({
  alwaysDark,
  ...props
}: Omit<StackProps, "alwaysDark"> & { alwaysDark: boolean }) {
  return (
    <Column
      as="nav"
      pb="--workspace-height"
      h="calc(100dvh)"
      hMd="svh"
      psMd="--workspace-width"
      pbMd="0"
      className={
        alwaysDark
          ? "bg-[color:--sidebar-color]"
          : "text-slate-900 dark:text-white bg-slate-100 dark:bg-[color:--sidebar-color]"
      }
      {...props}
    />
  );
}
