import { Text } from "../ui/Text.jsx";

export function SelectedOptionMark(props) {
  return (
    <Text
      layout="row"
      tone="accent"
      position="absolute"
      edges="row"
      pe="2"
      insetTo="end"
      className="dark:text-blue-500"
      {...props}
    />
  );
}
