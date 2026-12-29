import type { CSSProperties } from "react"; import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function ConnectorDemoStage(props: StackProps) {
  return (
    <CenteredRow
      position="relative"
      cursor="default"
      padding="6"
      textSize="sm"
      fullHeight
      {...props}
    />
  );
}

export function ConnectorDemoLogo(props: TextProps) {
  return <Text box="8" rounded="md" extraClassName="overflow-hidden" noShrink block {...props} />;
}

export function ConnectorDemoTextColumn(props: TextProps) {
  return <Text flex alignItems="start" column gap="0.5" {...props} />;
}

export function ConnectorDemoName(props: TextProps) {
  return (
    <Text
      layout="start"
      nowrap
      scale="xs"
      weight="medium"
      tone="slateMuted"
      leading="tight"
      {...props}
    />
  );
}

export function ConnectorDotTop(props: TextProps) {
  return (
    <Text
      edges="center"
      noShrink
      rounded="full"
      position="absolute"
      fill="clear"
      line="slateLight"
      squareAspect
      className="border-[1px] border-dashed w-[240px]"
      {...props}
    />
  );
}

export function ConnectorDotBottom(props: TextProps) {
  return (
    <Text
      edges="center"
      noShrink
      rounded="full"
      position="absolute"
      fill="clear"
      squareAspect
      className="border-[1px] border-dashed border-slate-200/80 w-[350px]"
      {...props}
    />
  );
}

export function ConnectorDotStart(props: TextProps) {
  return (
    <Text
      edges="center"
      noShrink
      rounded="full"
      position="absolute"
      fill="clear"
      squareAspect
      className="border-[1px] border-dashed border-slate-200/60 w-[450px]"
      {...props}
    />
  );
}

export function ConnectorSetupPill(props: TextProps) {
  return (
    <InlineRow
      weight="medium"
      gap="2"
      px="3"
      py="2.5"
      position="relative"
      tone="white"
      rounded="xl"
      layer="10"
      className="shadow-2xl bg-slate-900"
      {...props}
    />
  );
}

export function ConnectorDotEnd(props: Omit<TextProps, "style"> & { style?: CSSProperties }) {
  return (
    <Text
      edges="center"
      noShrink
      rounded="full"
      position="absolute"
      squareAspect
      className="inset-0 w-[400px]"
      {...props}
    />
  );
}
