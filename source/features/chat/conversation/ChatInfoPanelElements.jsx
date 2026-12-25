import { AlertCircleIcon } from "../../../shared/icons/AlertCircleIcon.jsx";
import { Button } from "../../../shared/ui/Button.jsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { Text } from "../../../shared/ui/Text.jsx";

export function ClosePanelRow(props) {
  return <Row noShrink gap="2" px="4" pt="2" {...props} />;
}

export function ChatInfoCloseButton(props) {
  return (
    <Button
      rounded="lg"
      layout="rowCenter"
      box="9"
      noShrink
      hoverFill="glassSoft"
      {...props}
    />
  );
}

export function InfoCountBullet(props) {
  return (
    <CenteredRow
      rounded="full"
      padding="1"
      box="4"
      className="bg-slate-300"
      {...props}
    />
  );
}

export function InfoHintIcon(props) {
  return (
    <AlertCircleIcon
      className="sm:inline-block hidden w-3.5 h-3.5 shrink-0"
      {...props}
    />
  );
}

export function ChatFileCount(props) {
  return (
    <Text
      grow
      minZero
      flex
      className="flex-wrap items-baseline"
      gap="1"
      {...props}
    />
  );
}

export function DisplaySettingsTitle(props) {
  return (
    <h1
      className="leading-6 w-full text-base font-semibold flex items-center justify-between gap-2"
      {...props}
    />
  );
}
