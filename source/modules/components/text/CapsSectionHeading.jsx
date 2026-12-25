import { Heading } from "../ui/Heading.jsx";

export function CapsSectionHeading(props) {
  return (
    <Heading
      level={4}
      scale="xs"
      weight="semibold"
      caps
      tone="soft"
      mb="2"
      {...props}
    />
  );
}
