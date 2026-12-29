import { Stack } from "../Stack.tsx";
import type { StackProps } from "../Stack.tsx";

export function LargeAvatarTile(props: StackProps) {
  return (
    <Stack
      fill="slate"
      layout="row"
      align="center"
      justify="center"
      noShrink
      rounded="xl"
      overflow="hidden"
      className="w-[72px] h-[72px] text-slate-400"
      {...props}
    />
  );
}
