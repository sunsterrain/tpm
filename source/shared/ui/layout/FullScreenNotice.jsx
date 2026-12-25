import { Column } from "../Column.jsx";

export function FullScreenNotice(props) {
  return (
    <Column
      align="center"
      justify="center"
      gap="4"
      padding="6"
      fill="grayMist"
      minScreen
      {...props}
    />
  );
}
