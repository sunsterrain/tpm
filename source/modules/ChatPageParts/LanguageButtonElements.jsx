import { Button } from "../components/ui/Button.jsx";

export function LanguageButtonFrame(props) {
  return (
    <Button
      rounded="md"
      weight="medium"
      layout="rowCenter"
      gap="1.5"
      transition="all"
      scale="sm"
      padding="mini"
      cursor="default"
      outlineOffset
      ring
      tone="white"
      fill="whiteGlassStrong"
      group
      outlineColor="white"
      outlineWidth="2"
      minWidthNone
      className="hover:bg-white/40"
      {...props}
    />
  );
}
