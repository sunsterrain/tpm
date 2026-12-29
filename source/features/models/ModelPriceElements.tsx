import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function PriceLabel({
  explained,
  ...props
}: Omit<TextProps, "explained"> & { explained: boolean | undefined }) {
  return (
    <InlineRow
      gap="1"
      cursor="default"
      className={
        explained ? "underline underline-offset-2 decoration-dashed decoration-slate-400" : ""
      }
      {...props}
    />
  );
}
