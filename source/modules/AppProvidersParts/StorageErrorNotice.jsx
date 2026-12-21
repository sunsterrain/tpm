import * as ea from "react";
import { isStorageQuotaError } from "../AppProviders.jsx";
import { StorageDebug } from "../StorageDebug.jsx";
import { i18n } from "@lingui/core";
import { captureException } from "@sentry/browser";
import { AppCrashReloadButtonView } from "./AppCrashReloadButtonView.jsx";
export function createStorageErrorNotice() {
  return class StorageErrorNotice extends ea.default.Component {
    constructor(e) {
      super(e);
      this.state = {
        hasError: false,
        error: null,
        storageQuotaExceeded: false,
      };
    }
    static getDerivedStateFromError(e) {
      return {
        hasError: true,
        error: e,
        storageQuotaExceeded: isStorageQuotaError(e),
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
    componentDidCatch(e, t) {
      console.error("App render error", e, t);
      if (isStorageQuotaError(e)) {
        let t = (() => {
          try {
            let e = Object.keys(localStorage).map((e) => {
              let size = new Blob([localStorage.getItem(e) || ""]).size;
              return {
                key: e,
                sizeInBytes: size,
              };
            });
            e.sort((e, t) => t.sizeInBytes - e.sizeInBytes);
            return e.slice(0, 5);
          } catch {
            return [];
          }
        })();
        captureException(e, {
          extra: {
            top5LocalStorageKeys: t,
          },
        });
      } else captureException(e);
    }
    render() {
      return this.state.hasError ? (
        this.state.storageQuotaExceeded ? (
          <div className="p-4 min-h-screen max-w-4xl mx-auto flex items-center flex-col gap-4">
            <div className="text-5xl">📦</div>
            <div className="text-xl text-center font-semibold text-red-600">
              {i18n._({
                id: "I95uOr",
              })}
            </div>
            <div className="text-start w-full bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded p-3 text-sm text-yellow-900 dark:text-yellow-100">
              <div className="mt-1 text-xs text-yellow-800 dark:text-yellow-200 space-y-2">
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
              </div>
            </div>
            <div className="w-full">
              <StorageDebug />
            </div>
          </div>
        ) : (
          <div className="p-4 min-h-screen flex items-center justify-center flex-col">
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
          </div>
        )
      ) : (
        this.props.children
      );
    }
  };
}
