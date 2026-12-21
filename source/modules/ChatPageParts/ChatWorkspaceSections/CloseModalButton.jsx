import { Stack } from "../../components/ui/Stack.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Trans } from "@lingui/react";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
export function CloseModalButton({ setIsOpen12, setState4, state4 }) {
  return (
    <Stack textAlign="center">
      {state4 ? (
        <ReactJsxRuntime.Fragment>
          <div className="text-xl font-semibold mb-4 text-center">
            <Trans id="jlkjMY" />
          </div>
          <div>
            <Trans
              id="ofDolX"
              components={{
                0: <br />,
              }}
            />
          </div>
          <div className="mt-5 sm:mt-6">
            <ThemedButton
              data-element-id="close-modal-button"
              type="button"
              theme="slate"
              onClick={() => {
                setIsOpen12(false);
                setState4(null);
              }}
            >
              <Trans id="yz7wBu" />
            </ThemedButton>
          </div>
        </ReactJsxRuntime.Fragment>
      ) : (
        <ReactJsxRuntime.Fragment>
          <Stack
            layout="row"
            align="center"
            justify="center"
            gap="4"
            textAlign="center"
            weight="semibold"
            className="text-xl mb-4"
          >
            <LoadingSpinner />
            <span>
              <Trans id="WG6tc6" />
            </span>
          </Stack>
          <div>
            <Trans
              id="8jBuvz"
              components={{
                0: <br />,
              }}
            />
          </div>
        </ReactJsxRuntime.Fragment>
      )}
    </Stack>
  );
}
