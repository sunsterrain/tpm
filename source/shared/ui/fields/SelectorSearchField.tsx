import { joinClassNames } from "../../utils/joinClassNames.ts";
import { ComboboxField, type ComboboxFieldProps } from "../ComboboxField.tsx";

const LOOKS: Record<string, string> = {
  outlined:
    "w-full cursor-default !rounded-md bg-white text-start text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-500 dark:focus:ring-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm sm:leading-6 dark:bg-zinc-800 dark:text-white",
};

type SelectorSearchFieldProps = Omit<ComboboxFieldProps, "size" | "look" | "placeholder"> & {
  size: string;
  look?: string;
  placeholder?: string;
};

/** Text field of a selector. `look="outlined"` gives the boxed version used in dialogs. */
export function SelectorSearchField({ size, look, className, ...props }: SelectorSearchFieldProps) {
  const isSmall = size === "small";
  return (
    <ComboboxField
      variant="soft15"
      layout="filled"
      className={joinClassNames(
        "dark:disabled:bg-gray-700 dark:disabled:text-neutral-500 dark:disabled:opacity-50 disabled:bg-gray-200 disabled:text-neutral-400 rounded-xl text-base font-normal leading-normal flex-grow ps-[45px]",
        look && LOOKS[look],
        isSmall ? "py-3" : "py-2.5",
        isSmall ? "sm:text-sm" : "",
        className,
      )}
      {...props}
    />
  );
}
