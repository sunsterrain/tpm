import { Stack } from "../ui/Stack.jsx";

export function LargeAvatarTile(props) {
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
