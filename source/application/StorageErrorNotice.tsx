import { type ComponentProps, Component } from "react";
import { isStorageQuotaError } from "./appProvidersHelpers.ts";
import { StorageDebug } from "../features/settings/StorageDebug.tsx";
import { i18n } from "@lingui/core";
import { captureException } from "@sentry/browser";
import { AppCrashReloadButton } from "./AppCrashReloadButton.tsx";

import { ErrorCodeBlock } from "../shared/ui/text/ErrorCodeBlock.tsx";

function StorageErrorExplanation(props: ComponentProps<"div">) {
  return (
    <div
      className="border-yellow-200 dark:border-yellow-800 bg-yellow-50 dark:bg-yellow-900/20 w-full p-3 rounded text-sm text-start border text-yellow-900 dark:text-yellow-100"
      {...props}
    />
  );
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
        <div className="flex flex-col items-center gap-4 p-4 mx-auto max-w-4xl min-h-screen">
          <div className="text-5xl">📦</div>
          <div className="text-xl text-center font-semibold text-red-600">
            {i18n._("Unexpected Storage Error")}
          </div>
          <StorageErrorExplanation>
            <div className="mt-1 text-xs text-yellow-800 dark:text-yellow-200 space-y-2">
              <p>
                {i18n._(
                  "Your browser has a strict storage limit. Please follow these steps to move your data to a supported browser:",
                )}
              </p>
              <ol className="space-y-1 ms-1 list-decimal list-inside">
                <li>{i18n._("Export and delete large chats or files below to free up space.")}</li>
                <li>{i18n._("Refresh the page to ensure the app is working again.")}</li>
                <li>{i18n._("Contact support if you need further assistance.")}</li>
              </ol>
            </div>
          </StorageErrorExplanation>
          <div className="w-full">
            <StorageDebug />
          </div>
        </div>
      );
    }
    return (
      <div className="flex flex-col items-center justify-center p-4 min-h-screen">
        <div className="text-7xl">💥</div>
        <div className="font-semibold text-red-500">
          {i18n._(
            "Oops! The app has been corrupted due to an unexpected error. Opening the console log may reveal more information.",
          )}
        </div>
        {this.state.error && (
          <div className="mx-auto max-w-2xl">
            <details className="block w-full mt-10">
              <summary className="cursor-pointer hover:underline">
                {i18n._("View Technical Details")}
              </summary>
              <ErrorCodeBlock className="font-semibold">{this.state.error.message}</ErrorCodeBlock>
              <ErrorCodeBlock
                className="whitespace-pre-line"
                style={{
                  height: 300,
                }}
              >
                {this.state.error.stack}
              </ErrorCodeBlock>
            </details>
          </div>
        )}
        <AppCrashReloadButton />
      </div>
    );
  }
}
