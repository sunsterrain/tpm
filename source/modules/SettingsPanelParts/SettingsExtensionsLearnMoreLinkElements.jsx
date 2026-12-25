import { Anchor } from "../components/ui/Anchor.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Row } from "../components/ui/Row.jsx";

export function SettingsExtensionsLearnMoreLinkFrame(props) {
  return (
    <Anchor
      tone="accentLight"
      scale="xs"
      weight="semibold"
      ms="1"
      underlineOnHover
      {...props}
    />
  );
}

export function EnterExtensionUrlRow(props) {
  return <Row align="stretch" justify="center" gap="2" my="2" {...props} />;
}

export function SettingsExtensionsItem(props) {
  return (
    <CenteredRow
      mt="1"
      fullWidth
      padding="2"
      fill="grayZinc"
      rounded="md"
      gap="2"
      {...props}
    />
  );
}
