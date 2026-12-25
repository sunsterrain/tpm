import { Box } from "../../shared/ui/Box.jsx";
import { ChevronRightFlatIcon } from "../../shared/icons/ChevronRightFlatIcon.jsx";

export function ExampleDivider(props) {
  return <Box fill="gray" my="4" className="h-px first:hidden" {...props} />;
}

export function ExamplesChevron(props) {
  return (
    <ChevronRightFlatIcon
      className="h-4 w-4 text-gray-700 dark:text-gray-200 transition-all group-open:rotate-90 rtl:-scale-x-100 rtl:group-open:-rotate-90"
      {...props}
    />
  );
}
