import * as ea from "react";
import { isStorageQuotaError } from "./appProvidersHelpers.js";
import { StorageDebug } from "../services/storage/StorageDebug.jsx";
import { i18n } from "@lingui/core";
import { captureException } from "@sentry/browser";
import { AppCrashReloadButton } from "./AppCrashReloadButton.jsx";
import { Stack } from "../shared/ui/Stack.jsx";
import { Column } from "../shared/ui/Column.jsx";
import { Box } from "../shared/ui/Box.jsx";
import { SummaryLine } from "../shared/ui/SummaryLine.jsx";
import { ErrorCodeBlock } from "../shared/ui/text/ErrorCodeBlock.jsx";
import {
  StorageErrorAdvice,
  StorageErrorExplanation,
  UnexpectedStorageErrorSection,
} from "./StorageErrorNoticeElements.jsx";

export class StorageErrorNotice extends ea.default.Component {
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
              <ErrorCodeBlock weight="semibold">
                {this.state.error.message}
              </ErrorCodeBlock>
              <ErrorCodeBlock
                preLine
                style={{
                  height: 300,
                }}
              >
                {this.state.error.stack}
              </ErrorCodeBlock>
            </details>
          </Box>
        )}
        <AppCrashReloadButton />
      </Column>
    );
  }
}
