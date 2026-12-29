import { OptionList } from "../OptionList.tsx";
import type { OptionListProps } from "../OptionList.tsx";

const MAX_HEIGHTS: Record<string, any> = {
  "300px": "[--anchor-max-height:300px]",
  "388px": "[--anchor-max-height:388px]",
};

/** Floating list under a selector field, as wide as the field. */
export function SelectorOptionList({
  maxHeight,
  ...props
}: Omit<OptionListProps, "maxHeight"> & { maxHeight: string }) {
  return (
    <OptionList
      surface="popup"
      layout="column"
      rounded="xl"
      padding="2"
      placement="floating"
      scroll="hidden"
      anchor={{ to: "bottom start", gap: 10 }}
      modal={false}
      style={{ width: "var(--input-width)" }}
      className={MAX_HEIGHTS[maxHeight]}
      {...props}
    />
  );
}
