import { Row } from "../ui/Row.jsx";

export function AnimatedTabTrack(props) {
  return (
    <Row
      position="relative"
      rounded="xl"
      shrinkNone
      transition="all"
      {...props}
    />
  );
}
