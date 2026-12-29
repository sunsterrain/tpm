import { Label } from "./Label.tsx";
import type { StackProps } from "./Stack.tsx";

export function SwitchLabel(props: StackProps) {
  return <Label layout="inline" align="center" justify="start" fullWidth shrinkNone {...props} />;
}
