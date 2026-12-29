import { Stack } from "./Stack.tsx";
import type { StackProps } from "./Stack.tsx";

// A red box for an error message.
// Every other prop goes to Stack, so spacing and size are props here too.
export function ErrorNotice(props: StackProps) {
  return <Stack surface="errorNotice" {...props} />;
}
