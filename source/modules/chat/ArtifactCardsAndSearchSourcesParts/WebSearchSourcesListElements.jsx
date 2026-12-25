import { Anchor } from "../../components/ui/Anchor.jsx";
import { Box } from "../../components/ui/Box.jsx";

export function WebSearchSourcesItem(props) {
  return (
    <Anchor
      gap="2"
      flex
      transition="opacity"
      alignItems="start"
      noUnderline
      group
      className="hover:opacity-80"
      {...props}
    />
  );
}

export function SourceTitle(props) {
  return (
    <Box tone="grayStrong" textSize="sm" weight="medium" truncate {...props} />
  );
}

export function SourceOpenIconSlot(props) {
  return (
    <Box
      mt="0.5"
      tone="grayFaint"
      transition="opacity"
      ms="auto"
      opacity="none"
      fixedSize
      className="group-hover:opacity-100 dark:text-gray-500"
      {...props}
    />
  );
}
