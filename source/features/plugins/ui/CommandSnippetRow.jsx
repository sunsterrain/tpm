import { SplitRow } from "../../../shared/ui/SplitRow.jsx";

export function CommandSnippetRow(props) {
  return (
    <SplitRow
      weight="semibold"
      mono
      textSize="sm"
      extraClassName="bg-gray-200 dark:bg-slate-700"
      padding="2"
      rounded="md"
      my="2"
      gap="2"
      {...props}
    />
  );
}
