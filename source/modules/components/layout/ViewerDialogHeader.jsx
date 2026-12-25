import { Row } from "../ui/Row.jsx";

export function ViewerDialogHeader(props) {
  return (
    <Row
      noShrink
      gap="2"
      px="3"
      pb="2"
      className="pt-[calc(env(safe-area-inset-top)+0.5rem)]"
      gapSm="3"
      pxSm="4"
      {...props}
    />
  );
}
