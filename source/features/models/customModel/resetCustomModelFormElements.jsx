import { Button } from "../../../shared/ui/Button.jsx";

export function EntryMethodButton({ selected, ...props }) {
  return (
    <Button
      type="button"
      rounded="md"
      weight="medium"
      transition="colors"
      scale="sm"
      padding="compact"
      wrap="nowrap"
      className={
        selected
          ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-50 shadow-sm"
          : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-50"
      }
      {...props}
    />
  );
}
