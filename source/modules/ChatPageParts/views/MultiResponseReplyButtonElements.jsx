import { Button } from "../../components/ui/Button.jsx";

export function MultiResponseReplyButtonFrame(props) {
  return (
    <Button
      weight="semibold"
      layout="inlineRow"
      gap="2"
      scale="sm"
      disabledCursor
      tone="captionGray"
      fadedWhenDisabled
      justify="start"
      underlineOnHover
      className="disabled:hover:no-underline"
      {...props}
    />
  );
}
