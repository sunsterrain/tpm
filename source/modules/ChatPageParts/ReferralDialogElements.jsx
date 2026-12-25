import { Box } from "../components/ui/Box.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Field } from "../components/ui/Field.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";

export function ReferralPopupDialog(props) {
  return (
    <Box
      toast="slideUp"
      tone="strong"
      line="slateGlass"
      fill="page"
      position="fixed"
      rounded="2xl"
      bordered
      layer="100"
      shadow="2xl"
      maxWidth="md"
      duration="300"
      {...props}
    />
  );
}

export function ReferralDialogHeading(props) {
  return (
    <Heading
      level={3}
      scale="base"
      weight="bold"
      tracking="tight"
      tone="strong"
      extraClassName="leading-tight"
      {...props}
    />
  );
}

export function ReferralPopupSnoozeButton(props) {
  return (
    <Button
      tone="faint"
      hoverTone="body"
      rounded="md"
      transition="colors"
      padding="icon"
      outlineColor="blue"
      className="-me-1 -mt-1 hover:bg-slate-100 dark:hover:bg-white/10"
      {...props}
    />
  );
}

export function ReferralDialogDescription(props) {
  return (
    <Paragraph
      tone="bodyLight"
      scale="xs"
      mt="1"
      className="sm:text-sm"
      {...props}
    />
  );
}

export function ReferralPopupLink(props) {
  return (
    <Field
      layout="filled"
      fill="slate"
      tone="strong"
      rounded="lg"
      fullWidth
      ps="3"
      h="10"
      mono
      scaleSm="sm"
      className="text-xs pe-20 truncate"
      {...props}
    />
  );
}

export function ReferralPopupCopyLink(props) {
  return (
    <Button
      hoverFill="suffix"
      layout="inlineCenter"
      tone="heading"
      rounded="md"
      transition="colors"
      position="absolute"
      outlineColor="blue"
      px="2.5"
      className="end-1 top-1 bottom-1"
      {...props}
    />
  );
}

export function Gb0EarnedRow(props) {
  return (
    <SplitRow
      mt="3"
      pt="3"
      borderTop
      line="slateGlass"
      textSize="xs"
      {...props}
    />
  );
}

export function ReferralPopupDismissButton(props) {
  return (
    <Button
      tone="soft"
      hoverTone="body"
      weight="medium"
      transition="colors"
      outlineColor="blue"
      {...props}
    />
  );
}
