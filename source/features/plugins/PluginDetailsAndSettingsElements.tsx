import { Box } from "../../shared/ui/Box.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function PluginFunctionsSummary(props: StackProps) {
  return <Stack fill="mist" padding="4" rounded="xl" mt="2" {...props} />;
}

export function SkillInstructions(props: StackProps) {
  return <Box prose="small" fill="mist" padding="4" rounded="xl" maxWidth="full" {...props} />;
}

export function SkillFacts(props: ComponentProps<"dl">) {
  return (
    <dl
      className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs text-slate-600 dark:text-slate-400"
      {...props}
    />
  );
}

export function SourceRow(props: ComponentProps<typeof Row>) {
  return <Row gap="2" className="sm:col-span-2" minZero align="none" {...props} />;
}
