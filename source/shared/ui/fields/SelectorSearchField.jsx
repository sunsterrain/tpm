import { ComboboxField } from "../ComboboxField.jsx";

const LOOKS = {
  outlined:
    "w-full cursor-default !rounded-md bg-white text-start text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-500 dark:focus:ring-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm sm:leading-6 dark:bg-zinc-800 dark:text-white",
};

/** Text field of a selector. `look="outlined"` gives the boxed version used in dialogs. */
export function SelectorSearchField({ size, look, ...props }) {
  const isSmall = size === "small";
  return (
    <ComboboxField
      variant="soft15"
      layout="filled"
      dimmedWhenDisabled="dark"
      greyWhenDisabled
      rounded="xl"
      text="base"
      font="normal"
      leading="normal"
      growWide
      ps="45px"
      py={isSmall ? "3" : "2.5"}
      scaleSm={isSmall ? "sm" : undefined}
      className={LOOKS[look]}
      {...props}
    />
  );
}
