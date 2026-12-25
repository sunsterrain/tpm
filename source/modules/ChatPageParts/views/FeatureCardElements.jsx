import { Box } from "../../components/ui/Box.jsx";
import { Column } from "../../components/ui/Column.jsx";

export function FeatureCardFrame(props) {
  return (
    <Box
      position="relative"
      overflow="hidden"
      bordered
      group
      fill="white"
      transition="all"
      {...props}
    />
  );
}

export function FeatureCardContent(props) {
  return (
    <Column
      position="relative"
      layer="10"
      fullHeight
      extraClassName="bg-white"
      rounded="2xl"
      {...props}
    />
  );
}
