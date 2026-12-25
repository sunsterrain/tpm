import { Column } from "../Column.jsx";

export function FullScreenMessage(props) {
  return (
    <Column align="center" justify="center" padding="4" minScreen {...props} />
  );
}
