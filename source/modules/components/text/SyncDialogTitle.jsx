import { DialogTitleText } from "../ui/DialogTitleText.jsx";

export function SyncDialogTitle(props) {
  return (
    <DialogTitleText
      tone="grayStrong"
      scale="xl"
      weight="semibold"
      mt="5"
      {...props}
    />
  );
}
