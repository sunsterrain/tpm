import * as ea from "react";
import { isStorageQuotaError } from "../AppProviders.jsx";
import { StorageDebug } from "../StorageDebug.jsx";
import { i18n } from "@lingui/core";
import { captureException } from "@sentry/browser";
import { AppCrashReloadButton } from "./AppCrashReloadButton.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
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
            className="min-h-screen max-w-4xl"
          >
            <div className="text-5xl">📦</div>
            <Stack
              textSize="xl"
              textAlign="center"
              weight="semibold"
              className="text-red-600"
            >
              {i18n._({
                id: "I95uOr" /* Unexpected Storage Error */,
              })}
            </Stack>
            <div className="text-start w-full bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded p-3 text-sm text-yellow-900 dark:text-yellow-100">
              <Stack
                mt="1"
                textSize="xs"
                className="text-yellow-800 dark:text-yellow-200"
                space="2"
              >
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
            </div>
            <Stack fullWidth>
              <StorageDebug />
            </Stack>
          </Column>
        );
      }
      return (
        <Column
          align="center"
          justify="center"
          padding="4"
          className="min-h-screen"
        >
          <div className="text-7xl">💥</div>
          <div className="text-red-500 font-semibold ">
            {i18n._({
              id: "2a1XZX" /* Oops! The app has been corrupted due to an unexpected error. Opening the console log may r... */,
            })}
          </div>
          {this.state.error && (
            <div className="max-w-2xl mx-auto">
              <details className="block w-full mt-10">
                <summary className="cursor-pointer hover:underline">
                  {i18n._({
                    id: "sdqPbk" /* View Technical Details */,
                  })}
                </summary>
                <code className="my-2 text-xs overflow-auto max-w-full px-2 block font-semibold">
                  {this.state.error.message}
                </code>
                <code
                  className="my-2 text-xs overflow-auto max-w-full px-2 block whitespace-pre-line"
                  style={{
                    height: 300,
                  }}
                >
                  {this.state.error.stack}
                </code>
              </details>
            </div>
          )}
          <AppCrashReloadButton />
        </Column>
      );
    }
  };
}
