import { Text } from "../../../shared/ui/Text.jsx";

export function HistoryDateText(props) {
  return (
    <Text
      antialiased
      className="min-w-none sm:min-w-[240px]"
      scale="xs"
      layout="center"
      px="2"
      extraClassName="leading-[18px]"
      tone="body"
      {...props}
    />
  );
}
