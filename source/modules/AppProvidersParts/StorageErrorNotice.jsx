import * as ea from "react";
import { isStorageQuotaError } from "../AppProviders.jsx";
import { StorageDebug } from "../StorageDebug.jsx";
import { i18n } from "@lingui/core";
import { captureException } from "@sentry/browser";
import { AppCrashReloadButton } from "./AppCrashReloadButton.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Box } from "../components/ui/Box.jsx";
import { CodeText } from "../components/ui/CodeText.jsx";
import { SummaryLine } from "../components/ui/SummaryLine.jsx";
export function createStorageErrorNotice() {
  return class StorageErrorNotice extends ea.default.Component {
    constructor(props) {
      super(props);
      this.state = {
        hasError: false,
        error: null,
        storageQuotaExceeded: false,
      };
    }
    static getDerivedStateFromError(error) {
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
    componentDidCatch(error, errorInfo) {
      console.error("App render error", error, errorInfo);
      if (isStorageQuotaError(error)) {
        const top5LocalStorageKeys = (() => {
          try {
            const mapped = Object.keys(localStorage).map((key) => {
              const size = new Blob([localStorage.getItem(key) || ""]).size;
              return {
                key,
                sizeInBytes: size,
              };
            });
            mapped.sort((left, right) => right.sizeInBytes - left.sizeInBytes);
            return mapped.slice(0, 5);
          } catch {
            return [];
          }
        })();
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
          <Column
            align="center"
            gap="4"
            padding="4"
            mx="auto"
            maxWidth="4xl"
            minScreen
          >
            <div className="text-5xl">📦</div>
            <Stack
              textSize="xl"
              textAlign="center"
              weight="semibold"
              tone="red"
            >
              {i18n._({
                id: "I95uOr" /* Unexpected Storage Error */,
              })}
            </Stack>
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
            >
              <Stack mt="1" textSize="xs" tone="warningInk" space="2">
                <p>
                  {i18n._({
                    id: "nIDxP7" /* Your browser has a strict storage limit. Please follow these steps to move your data to a... */,
                  })}
                </p>
                <ol className="list-decimal list-inside space-y-1 ms-1">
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
                </ol>
              </Stack>
            </Box>
            <Stack fullWidth>
              <StorageDebug />
            </Stack>
          </Column>
        );
      }
      return (
        <Column align="center" justify="center" padding="4" minScreen>
          <div className="text-7xl">💥</div>
          <Box weight="semibold" tone="error">
            {i18n._({
              id: "2a1XZX" /* Oops! The app has been corrupted due to an unexpected error. Opening the console log may r... */,
            })}
          </Box>
          {this.state.error && (
            <Box mx="auto" maxWidth="2xl">
              <details className="block w-full mt-10">
                <SummaryLine cursor="pointer" underlineOnHover>
                  {i18n._({
                    id: "sdqPbk" /* View Technical Details */,
                  })}
                </SummaryLine>
                <CodeText
                  scale="xs"
                  weight="semibold"
                  block
                  my="2"
                  px="2"
                  maxWidth="full"
                  scroll="auto"
                >
                  {this.state.error.message}
                </CodeText>
                <CodeText
                  scale="xs"
                  block
                  my="2"
                  px="2"
                  preLine
                  maxWidth="full"
                  scroll="auto"
                  style={{
                    height: 300,
                  }}
                >
                  {this.state.error.stack}
                </CodeText>
              </details>
            </Box>
          )}
          <AppCrashReloadButton />
        </Column>
      );
    }
  };
}
