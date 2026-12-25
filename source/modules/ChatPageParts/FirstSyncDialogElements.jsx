import { Stack } from "../components/ui/Stack.jsx";

export function FirstSyncPopupSection(props) {
  return <Stack px="6" py="8" pxSm="8" pySm="10" {...props} />;
}

export function PutToBackgroundSection(props) {
  return (
    <Stack
      mt="8"
      borderTop
      line="grayFaint"
      pt="5"
      textAlign="center"
      extraClassName="dark:border-gray-800"
      {...props}
    />
  );
}
