import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function InstalledMark(props: TextProps) {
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
