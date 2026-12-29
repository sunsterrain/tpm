import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Text } from "../../../shared/ui/Text.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

type SortDirectionMarkProps = Omit<TextProps, "active" | "ascending"> & {
  active: string | boolean;
  ascending: boolean;
};

export function SortDirectionMark({ active, ascending, ...props }: SortDirectionMarkProps) {
  return (
    <Text
      rounded="base"
      ms="2"
      fixedSize
      className={joinClassNames(
        active
          ? "text-gray-700 bg-gray-100 dark:bg-zinc-800 dark:text-white group-hover:bg-gray-200 dark:group-hover:bg-zinc-700"
          : "invisible text-gray-500 group-hover:visible",
        ascending ? "-scale-y-100" : "",
      )}
      {...props}
    />
  );
}
