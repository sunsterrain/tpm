import { Button } from "../components/ui/Button.jsx";

export function CustomLicenseBuyAnotherButton(props) {
  return (
    <Button
      rounded="md"
      weight="medium"
      layout="inlineRow"
      focusRing
      transition="all"
      scale="base"
      padding="narrow"
      border
      tone="white"
      line="transparent"
      fill="greenStrong"
      shadow="sm"
      group
      py="3"
      className="focus:ring-indigo-500 hover:bg-green-500"
      {...props}
    />
  );
}
