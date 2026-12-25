import { Column } from "../ui/Column.jsx";

export function CenteredFeedMessage(props) {
  return (
    <Column
      align="center"
      justify="center"
      grow
      textAlign="center"
      px="6"
      {...props}
    />
  );
}
