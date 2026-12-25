import { Box } from "../components/ui/Box.jsx";

export function AdminLimitsAssignedLimitItemFrame(props) {
  return (
    <Box
      line="grayStrong"
      padding="4"
      rounded="md"
      bordered
      fill="white"
      className="dark:bg-zinc-700 shadow"
      {...props}
    />
  );
}
