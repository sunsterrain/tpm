import { DialogTitleText } from "../ui/DialogTitleText.jsx";

export function ViewerDialogTitle(props) {
  return (
    <DialogTitleText
      scale="sm"
      weight="medium"
      truncate
      px="1"
      minZero
      grow
      {...props}
    />
  );
}
