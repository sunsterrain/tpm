import { DialogTitleText } from "../../../shared/ui/DialogTitleText.jsx";

export function WrappingDialogTitle(props) {
  return (
    <DialogTitleText
      tone="strong"
      scale="xl"
      weight="semibold"
      breakWords
      {...props}
    />
  );
}
