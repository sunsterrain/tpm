import { Button } from "../../components/ui/Button.jsx";

export function DarkModeButtonFrame(props) {
  return (
    <Button
      rounded="md"
      layout="rowCenter"
      transition="all"
      scale="xs"
      padding="mini"
      cursor="default"
      tone="white"
      fill="whiteGlassStrong"
      group
      spaceX="2"
      className="hover:bg-white/40"
      {...props}
    />
  );
}
