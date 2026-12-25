import { Box } from "../ui/Box.jsx";

export function WarningConfirmCard(props) {
  return (
    <Box
      line="yellow"
      padding="4"
      rounded="xl"
      bordered
      fill="warning"
      className="dark:bg-yellow-900/30"
      {...props}
    />
  );
}
