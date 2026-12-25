import { Paragraph } from "../../../shared/ui/Paragraph.jsx";

export function InstalledMark(props) {
  return (
    <Paragraph
      tone="success"
      className="dark:text-green-400"
      layout="row"
      extraClassName="justify-center"
      gap="2"
      {...props}
    />
  );
}
