import { Text } from "../../shared/ui/Text.jsx";

export function ResearchPlanText(props) {
  return (
    <Text
      layout="start"
      scale="xs"
      flex
      column
      gap="2"
      extraClassName="text-slate-600"
      {...props}
    />
  );
}
