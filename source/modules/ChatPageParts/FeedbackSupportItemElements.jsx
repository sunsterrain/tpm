import { Anchor } from "../components/ui/Anchor.jsx";

export function FeedbackSupportItemFrame(props) {
  return (
    <Anchor
      block
      rounded="lg"
      padding="4"
      fill="white"
      transition="some"
      shadow="md"
      className="dark:bg-gray-900 hover:bg-gray-100"
      {...props}
    />
  );
}
