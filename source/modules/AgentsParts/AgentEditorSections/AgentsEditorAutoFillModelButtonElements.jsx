import { Text } from "../../components/ui/Text.jsx";

export function ModelOptionTitle(props) {
  return (
    <Text
      block
      truncate
      weight="normal"
      className="group-data-[selected]:font-semibold"
      {...props}
    />
  );
}

export function ModelOptionCheck(props) {
  return (
    <Text
      layout="row"
      tone="accentLight"
      position="absolute"
      edges="row"
      ps="1.5"
      insetTo="start"
      {...props}
    />
  );
}
