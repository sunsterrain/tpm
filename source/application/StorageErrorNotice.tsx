import { Component } from "react";
import { isStorageQuotaError } from "./appProvidersHelpers.ts";
import { StorageDebug } from "../features/settings/StorageDebug.tsx";
import { i18n } from "@lingui/core";
import { captureException } from "@sentry/browser";
import { AppCrashReloadButton } from "./AppCrashReloadButton.tsx";
import { Stack } from "../shared/ui/Stack.tsx";
import { Column } from "../shared/ui/Column.tsx";
import { Box } from "../shared/ui/Box.tsx";
import { SummaryLine } from "../shared/ui/SummaryLine.tsx";
import { ErrorCodeBlock } from "../shared/ui/text/ErrorCodeBlock.tsx";
import type { StackProps } from "../shared/ui/Stack.tsx";

function UnexpectedStorageErrorSection(props: StackProps) {
  return <Stack textSize="xl" textAlign="center" weight="semibold" tone="red" {...props} />;
}

function StorageErrorExplanation(props: StackProps) {
  return (
    <Box
      line="yellowSoft"
      fill="yellowSoft"
      fullWidth
      padding="3"
      rounded="base"
      textSize="sm"
      textAlign="start"
      bordered
      className="text-yellow-900 dark:text-yellow-100"
      {...props}
    />
  );
}

function StorageErrorAdvice(props: StackProps) {
  return <Stack mt="1" textSize="xs" tone="warningInk" space="2" {...props} />;
}

function findLargestLocalStorageKeys() {
  try {
    const storageEntries = Object.keys(localStorage).map((key) => {
      const size = new Blob([localStorage.getItem(key) || ""]).size;
      return {
        key,
        sizeInBytes: size,
      };
    });
    storageEntries.sort((left, right) => right.sizeInBytes - left.sizeInBytes);
    return storageEntries.slice(0, 5);
  } catch {
    return [];
  }
}

export class StorageErrorNotice extends Component<any, any> {
  declare unsubscribeLocaleChange?: () => void;

  constructor(props: any) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      storageQuotaExceeded: false,
    };
  }
  static getDerivedStateFromError(error: any) {
    return {
      hasError: true,
      error,
      storageQuotaExceeded: isStorageQuotaError(error),
    };
  }
  componentDidMount() {
    this.unsubscribeLocaleChange = i18n.on("change", () => {
      if (this.state.hasError) {
        queueMicrotask(() => this.forceUpdate());
      }
    });
  }
  componentWillUnmount() {
    this.unsubscribeLocaleChange?.();
  }
  componentDidCatch(error: any, errorInfo: any) {
    console.error("App render error", error, errorInfo);
    if (isStorageQuotaError(error)) {
      const top5LocalStorageKeys = findLargestLocalStorageKeys();
      captureException(error, {
        extra: {
          top5LocalStorageKeys,
        },
      });
    } else captureException(error);
  }
  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }
    if (this.state.storageQuotaExceeded) {
      return (
        <Column align="center" gap="4" padding="4" mx="auto" maxWidth="4xl" minScreen>
          <Box textSize="5xl">📦</Box>
          <UnexpectedStorageErrorSection>
            {i18n._({
              id: "I95uOr" /* Unexpected Storage Error */,
            })}
          </UnexpectedStorageErrorSection>
          <StorageErrorExplanation>
            <StorageErrorAdvice>
              <p>
                {i18n._({
                  id: "nIDxP7" /* Your browser has a strict storage limit. Please follow these steps to move your data to a... */,
                })}
              </p>
              <Box as="ol" space="1" ms="1" marker="decimal" className="list-inside">
                <li>
                  {i18n._({
                    id: "cm__Lf" /* Export and delete large chats or files below to free up space. */,
                  })}
                </li>
                <li>
                  {i18n._({
                    id: "f5DL0A" /* Refresh the page to ensure the app is working again. */,
                  })}
                </li>
                <li>
                  {i18n._({
                    id: "XdLV2d" /* Contact support if you need further assistance. */,
                  })}
                </li>
              </Box>
            </StorageErrorAdvice>
          </StorageErrorExplanation>
          <Stack fullWidth>
            <StorageDebug />
          </Stack>
        </Column>
      );
    }
    return (
      <Column align="center" justify="center" padding="4" minScreen>
        <Box textSize="7xl">💥</Box>
        <Box weight="semibold" tone="error">
          {i18n._({
            id: "2a1XZX" /* Oops! The app has been corrupted due to an unexpected error. Opening the console log may r... */,
          })}
        </Box>
        {this.state.error && (
          <Box mx="auto" maxWidth="2xl">
            <Box as="details" layout="block" fullWidth mt="10">
              <SummaryLine cursor="pointer" underlineOnHover>
                {i18n._({
                  id: "sdqPbk" /* View Technical Details */,
                })}
              </SummaryLine>
              <ErrorCodeBlock weight="semibold">{this.state.error.message}</ErrorCodeBlock>
              <ErrorCodeBlock
                preLine
                style={{
                  height: 300,
                }}
              >
                {this.state.error.stack}
              </ErrorCodeBlock>
            </Box>
          </Box>
        )}
        <AppCrashReloadButton />
      </Column>
    );
  }
}
