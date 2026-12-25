import { Box } from "../components/ui/Box.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Stack } from "../components/ui/Stack.jsx";

export function ThisPluginHasFunctionSSection(props) {
  return <Stack fill="mist" padding="4" rounded="xl" mt="2" {...props} />;
}

export function SkillInstructions(props) {
  return (
    <Box
      prose="small"
      fill="mist"
      padding="4"
      rounded="xl"
      maxWidth="full"
      {...props}
    />
  );
}

export function SkillFacts(props) {
  return (
    <dl
      className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs text-slate-600 dark:text-slate-400"
      {...props}
    />
  );
}

export function SourceRow(props) {
  return (
    <Row gap="2" className="sm:col-span-2" minZero align="none" {...props} />
  );
}
