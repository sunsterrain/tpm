import { Box } from "../components/ui/Box.jsx";

export function FeatureUnavailableNotice(props) {
  return (
    <Box
      tone="danger"
      fill="page"
      rounded="md"
      textSize="xs"
      weight="semibold"
      px="4"
      py="2"
      bordered
      className="border-red-500"
      {...props}
    />
  );
}
