import { Box } from "./components/ui/Box.jsx";
import { SplitRow } from "./components/ui/SplitRow.jsx";
import { Stack } from "./components/ui/Stack.jsx";

export function StorageDebugLoading(props) {
  return (
    <Stack
      layout="row"
      align="center"
      justify="center"
      className="h-48"
      {...props}
    />
  );
}

export function StorageDebugSpinner(props) {
  return (
    <Box
      box="8"
      rounded="full"
      line="blue"
      className="animate-spin border-b-2 dark:border-blue-400"
      {...props}
    />
  );
}

export function ErrorLoadingLocalStorageDataCard(props) {
  return (
    <Box
      tone="dangerInk"
      padding="2"
      rounded="base"
      textSize="sm"
      className="bg-red-100 dark:bg-red-900/30"
      {...props}
    />
  );
}

export function StorageDebugPage(props) {
  return <Stack maxWidth="4xl" mx="auto" padding="2" space="4" {...props} />;
}

export function BrowserInfoRow(props) {
  return (
    <Stack
      layout="wrap"
      tone="grayLight"
      fill="grayLight"
      rounded="base"
      textSize="xs"
      gapX="4"
      gapY="1"
      px="3"
      py="2"
      {...props}
    />
  );
}

export function Top15LocalStorageItemsCard(props) {
  return (
    <Box
      rounded="base"
      fill="white"
      shadow="sm"
      className="dark:bg-gray-900"
      {...props}
    />
  );
}

export function Top15LocalStorageItemsRow(props) {
  return (
    <SplitRow
      px="3"
      py="2"
      fill="grayFaint"
      className="dark:bg-gray-800"
      borderBottom
      extraClassName="dark:border-gray-700"
      {...props}
    />
  );
}

export function StorageKeyText(props) {
  return (
    <Box
      tone="grayBody"
      weight="medium"
      truncate
      className="max-w-[220px]"
      {...props}
    />
  );
}

export function StorageKeyLabel(props) {
  return (
    <Box
      textSize="fine"
      truncate
      tone="grayFaint"
      className="max-w-[220px]"
      {...props}
    />
  );
}
