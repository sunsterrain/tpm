import type { ComponentProps, Dispatch, SetStateAction } from "react";

import { OutlinedPanelSection } from "./ui/OutlinedPanelSection.tsx";
import { PreviewSectionButton } from "./ui/PreviewSectionButton.tsx";
import { ExpandedChevron } from "./ui/ExpandedChevron.tsx";
import { CollapsedChevron } from "../../shared/ui/icons/CollapsedChevron.tsx";
import { Trans } from "@lingui/react";
import { IndentedFormSection } from "./ui/IndentedFormSection.tsx";

import { CodeOutput } from "./ui/CodeOutput.tsx";

interface PluginCallDebugInfoProps {
  setIsDebugInfoOpen: Dispatch<SetStateAction<boolean>>;
  isDebugInfoOpen: boolean;
  calledFunction: {
    functionArguments: any;
    toolResponse: string | Record<string, any> | null | undefined;
    error: any;
  };
}

export function PluginCallDebugInfo({
  setIsDebugInfoOpen,
  isDebugInfoOpen,
  calledFunction,
}: PluginCallDebugInfoProps) {
  return (
    <OutlinedPanelSection>
      <PreviewSectionButton
        icon={isDebugInfoOpen ? <ExpandedChevron /> : <CollapsedChevron />}
        data-element-id="plugins-preview-debug-button"
        onClick={() => setIsDebugInfoOpen((previousFlag) => !previousFlag)}
        className="w-full"
      >
        <Trans id="Debug info" />
      </PreviewSectionButton>
      {isDebugInfoOpen ? (
        calledFunction ? (
          <IndentedFormSection>
            {calledFunction.functionArguments ? (
              <div className="space-y-2">
                <div className="text-sm text-slate-900 dark:text-white font-semibold">
                  <Trans id="Input:" />
                </div>
                <CodeOutput>
                  <code>{JSON.stringify(calledFunction.functionArguments, null, 2)}</code>
                </CodeOutput>
              </div>
            ) : null}
            {calledFunction.error ? (
              <div className="space-y-2">
                <div className="text-sm text-red-600 dark:text-red-400 font-semibold">
                  <Trans id="Error:" />
                </div>
                <PluginErrorDetails>
                  <code>
                    {typeof calledFunction.error == "string"
                      ? calledFunction.error
                      : JSON.stringify(calledFunction.error, null, 2)}
                  </code>
                </PluginErrorDetails>
              </div>
            ) : null}
            {calledFunction.toolResponse ? (
              <div className="space-y-2">
                <div className="text-sm text-slate-900 dark:text-white font-semibold">
                  <Trans id="Output:" />
                </div>
                <CodeOutput>
                  <code>
                    {typeof calledFunction.toolResponse == "string"
                      ? calledFunction.toolResponse
                      : JSON.stringify(calledFunction.toolResponse, null, 2)}
                  </code>
                </CodeOutput>
              </div>
            ) : null}
          </IndentedFormSection>
        ) : (
          <div className="text-slate-500 dark:text-slate-400 text-sm pb-2 pt-2 ps-7 pe-2">
            <Trans id="Click on a plugin call in the chat message to see debug info." />
          </div>
        )
      ) : null}
    </OutlinedPanelSection>
  );
}

function PluginErrorDetails(props: ComponentProps<"pre">) {
  return (
    <pre
      className="text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-500/10 whitespace-pre-wrap break-words text-xs rounded-xl p-3 overflow-auto max-h-[400px]"
      {...props}
    />
  );
}
