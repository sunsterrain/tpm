import { Text } from "../../components/ui/Text.jsx";

export function SalesPreviewAvatar(props) {
  return <Text box="6" block rounded="full" overflowHidden {...props} />;
}

export function SalesPreviewColumn(props) {
  return (
    <Text ps="7" flex extraClassName="flex-col" gap="2" fullWidth {...props} />
  );
}

export function SalesSkeletonFaint(props) {
  return (
    <Text
      skeleton
      rounded="full"
      fill="inkFaint"
      w="2/3"
      className="h-2.5"
      {...props}
    />
  );
}

export function SalesSkeletonLine(props) {
  return (
    <Text
      skeleton
      rounded="full"
      fill="inkSoft"
      className="w-3/4 h-2.5"
      {...props}
    />
  );
}
