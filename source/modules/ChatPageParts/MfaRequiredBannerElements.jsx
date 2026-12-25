import { Button } from "../components/ui/Button.jsx";
import { Row } from "../components/ui/Row.jsx";

export function WillRequireTwoFRow(props) {
  return <Row minZero grow wrapItems gapX="3" gapY="1" {...props} />;
}

export function MfaRequiredBannerDismissButton(props) {
  return (
    <Button
      rounded="lg"
      layout="inlineCenter"
      box="9"
      noShrink
      outlineColor="blue"
      className="-me-1 hover:bg-blue-100 dark:hover:bg-blue-500/20"
      {...props}
    />
  );
}
