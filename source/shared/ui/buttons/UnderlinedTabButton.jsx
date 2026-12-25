import { Button } from "../Button.jsx";

export function UnderlinedTabButton(props) {
  return (
    <Button
      layout="rowStart"
      gap="1"
      padding="wide"
      cursor="pointer"
      disabledCursor
      mutedText="light"
      {...props}
    />
  );
}
