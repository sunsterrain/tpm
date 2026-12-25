import { CodeText } from "../components/ui/CodeText.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Stack } from "../components/ui/Stack.jsx";

export function MfaRecoveryCodesListol(props) {
  return (
    <ol
      className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 rounded-xl bg-slate-50 dark:bg-white/5 p-4 font-mono text-sm text-slate-900 dark:text-white"
      {...props}
    />
  );
}

export function DownloadColumn(props) {
  return <Column mt="5" gap="2" responsiveRow alignSm="center" {...props} />;
}

export function RecoveryCodesColumn(props) {
  return (
    <Column
      align="center"
      gap="3"
      responsiveRow
      className="sm:items-start"
      gapSm="5"
      {...props}
    />
  );
}

export function QrCodeFrame(props) {
  return (
    <Stack
      line="slateGlass"
      layout="row"
      align="center"
      justify="center"
      noShrink
      padding="1"
      rounded="xl"
      bordered
      fill="white"
      w="40"
      className="h-40"
      {...props}
    />
  );
}

export function QrCodeErrorText(props) {
  return (
    <Paragraph
      px="2"
      layout="center"
      scale="xs"
      tone="captionSlate"
      {...props}
    />
  );
}

export function SetupKeySection(props) {
  return <Stack minZero grow space="3" textSize="sm" {...props} />;
}

export function ManualKeyRow(props) {
  return (
    <Row
      mt="1.5"
      gap="2"
      rounded="xl"
      fill="slateMist"
      py="1"
      extraClassName="ps-3 pe-1 dark:bg-white/10"
      {...props}
    />
  );
}

export function MfaSetupKeyCodeText(props) {
  return (
    <CodeText
      tone="strong"
      scale="sm"
      minZero
      grow
      breakWords
      mono
      className="min-h-[2.5rem]"
      {...props}
    />
  );
}
