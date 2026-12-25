import { Box } from "../components/ui/Box.jsx";

export function ChangelogSkeletonList(props) {
  return (
    <Box
      space="0.5"
      transition="opacity"
      clickThrough
      duration="300"
      {...props}
    />
  );
}
