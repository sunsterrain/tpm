import { Button } from "../../components/ui/Button.jsx";

export function DynamicContextEndpointEditButton(props) {
  return (
    <Button
      layout="row"
      fullWidth
      transition="colors"
      padding="wide"
      align="start"
      hoverFill="glassFaint"
      gap="3"
      py="3"
      {...props}
    />
  );
}
