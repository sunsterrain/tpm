import { Button } from "../../components/ui/Button.jsx";

export function NavSecurityButton(props) {
  return (
    <Button
      rounded="lg"
      weight="medium"
      layout="row"
      gap="2"
      fullWidth
      transition="colors"
      scale="sm"
      padding="cozy"
      cursor="default"
      {...props}
    />
  );
}
