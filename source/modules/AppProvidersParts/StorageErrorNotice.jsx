import * as ea from "react";
import { isStorageQuotaError } from "../AppProviders.jsx";
import { StorageDebug } from "../StorageDebug.jsx";
import { i18n } from "@lingui/core";
import { captureException } from "@sentry/browser";
import { AppCrashReloadButtonView } from "./AppCrashReloadButtonView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
export function createStorageErrorNotice() {
  return class StorageErrorNotice extends ea.default.Component {
    constructor(value) {
      super(value);
      this.state = {
        hasError: false,
        error: null,
        storageQuotaExceeded: false,
      };
    }
    static getDerivedStateFromError(value) {
      return {
        hasError: true,
        error: value,
        storageQuotaExceeded: isStorageQuotaError(value),
      };
    }
    componentDidMount() {
      this.unsubscribeLocaleChange = i18n.on("change", () => {
        this.state.hasError && queueMicrotask(() => this.forceUpdate());
      });
    }
    componentWillUnmount() {
      this.unsubscribeLocaleChange?.();
    }
    componentDidCatch(value, value2) {
      console.error("App render error", value, value2);
      if (isStorageQuotaError(value)) {
        let value3 = (() => {
          try {
            let mapped = Object.keys(localStorage).map((item) => {
              let size = new Blob([localStorage.getItem(item) || ""]).size;
              return {
                key: item,
                sizeInBytes: size,
              };
            });
            mapped.sort((left, right) => right.sizeInBytes - left.sizeInBytes);
            return mapped.slice(0, 5);
          } catch {
            return [];
          }
        })();
        captureException(value, {
          extra: {
            top5LocalStorageKeys: value3,
          },
        });
      } else captureException(value);
    }
    render() {
      return this.state.hasError ? (
        this.state.storageQuotaExceeded ? (
          <Stack
            padding="4"
            className="min-h-screen max-w-4xl"
            mx="auto"
            layout="row"
            align="center"
            extraClassName="flex-col"
            gap="4"
          >
            <div className="text-5xl">📦</div>
            <Stack
              textSize="xl"
              textAlign="center"
              weight="semibold"
              className="text-red-600"
            >
              {i18n._({
                id: "I95uOr",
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
                    id: "nIDxP7",
                  })}
                </p>
                <ol className="list-decimal list-inside space-y-1 ms-1">
                  <li>
                    {i18n._({
                      id: "cm__Lf",
                    })}
                  </li>
                  <li>
                    {i18n._({
                      id: "f5DL0A",
                    })}
                  </li>
                  <li>
                    {i18n._({
                      id: "XdLV2d",
                    })}
                  </li>
                </ol>
              </Stack>
            </div>
            <Stack fullWidth>
              <StorageDebug />
            </Stack>
          </Stack>
        ) : (
          <Stack
            padding="4"
            className="min-h-screen"
            layout="row"
            align="center"
            justify="center"
            extraClassName="flex-col"
          >
            <div className="text-7xl">💥</div>
            <div className="text-red-500 font-semibold ">
              {i18n._({
                id: "2a1XZX",
              })}
            </div>
            {this.state.error && (
              <div className="max-w-2xl mx-auto">
                <details className="block w-full mt-10">
                  <summary className="cursor-pointer hover:underline">
                    {i18n._({
                      id: "sdqPbk",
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
            <AppCrashReloadButtonView />
          </Stack>
        )
      ) : (
        this.props.children
      );
    }
  };
}
