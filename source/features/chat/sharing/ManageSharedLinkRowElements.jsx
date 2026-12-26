import { Box } from "../../../shared/ui/Box.jsx";

export function SharedLinkRowFrame({ selected, ...props }) {
  return (
    <Box
      as="tr"
      cursor="pointer"
      className={
        selected ? "bg-blue-50 dark:bg-gray-900" : "hover:bg-gray-50 dark:hover:bg-zinc-900"
      }
      {...props}
    />
  );
}
