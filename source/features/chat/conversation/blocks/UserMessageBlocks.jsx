import { Column } from "../../../../shared/ui/Column.jsx";

export function UserMessageBlocks(props) {
  return (
    <Column
      align="start"
      justify="start"
      gap="2"
      fullWidth
      mb="2"
      mt="1"
      {...props}
    />
  );
}
