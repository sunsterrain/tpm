import { Heading } from "../ui/Heading.jsx";

export function EmptyStateHeading(props) {
  return (
    <Heading
      level={3}
      scale="xl"
      weight="bold"
      className="text-gray-800 dark:text-white"
      mb="2"
      {...props}
    />
  );
}
