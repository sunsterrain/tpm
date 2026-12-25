import { Box } from "../components/ui/Box.jsx";

export function FirstSyncBackdrop(props) {
  return <Box position="fixed" fill="white" edges="all" {...props} />;
}

export function SignedInAsCard(props) {
  return (
    <Box
      tone="grayMuted"
      textSize="xs"
      textAlign="center"
      mt="8"
      pt="4"
      borderTop
      line="grayFaint"
      className="dark:border-gray-800"
      {...props}
    />
  );
}
