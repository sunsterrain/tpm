import { ResponsiveTitleBar } from "../../shared/ui/layout/ResponsiveTitleBar.tsx";

import { Trans } from "@lingui/react";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";

import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";

import { CenteredDialogText } from "../../shared/ui/layout/CenteredDialogText.tsx";
import type { Dispatch, MouseEvent, SetStateAction } from "react";

interface KnowledgeBaseFilesHeaderProps {
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  cloudTokenPayload: Record<string, any> | null;
  connectorsFrameURL: string;
  isLoading: boolean;
  errorMessage: string | null;
  onLoginCloudSync?: (event: MouseEvent<any>) => void;
}

export function KnowledgeBaseFilesHeader({
  setIsOpen,
  cloudTokenPayload,
  connectorsFrameURL,
  isLoading,
  errorMessage,
  onLoginCloudSync,
}: KnowledgeBaseFilesHeaderProps) {
  return (
    <div className="flex flex-col w-full h-full">
      <ResponsiveTitleBar className="p-6">
        <div>
          <h2 className="text-3xl font-bold flex items-center justify-start gap-2">
            <span>
              <Trans id="Knowledge Base" />{" "}
            </span>
          </h2>
          <div className="text-gray-500 text-sm mt-2">
            <Trans id="Connect data sources to create a knowledge base for your AI agents" />
          </div>
        </div>
        <ThemedButton
          data-element-id="kb-files-guide-button"
          onClick={() => setIsOpen(true)}
          theme="blue"
          className="whitespace-nowrap"
        >
          <span>
            <Trans id="How it works" />
          </span>
        </ThemedButton>
      </ResponsiveTitleBar>
      {cloudTokenPayload ? (
        <>
          {connectorsFrameURL ? (
            <iframe className="border-t border-gray-200 flex-grow" src={connectorsFrameURL} />
          ) : (
            <div className="flex items-center justify-center w-full h-full">
              {isLoading ? <LoadingSpinner /> : null}
              {errorMessage ? <div className="text-red-500">{errorMessage}</div> : null}
            </div>
          )}
        </>
      ) : (
        <div className="flex flex-col items-center justify-center flex-grow">
          <img
            src="/assets/kb-connections-small.png"
            className="w-full max-w-[467px] aspect-[895/467]"
          />
          <CenteredDialogText>
            <div className="my-4 text-gray-500 space-y-2">
              <div>
                <Trans id="Upload or connect your data. AI agents can lookup documents from your knowledge base when it needs more information to answer questions. Knowledge Base requires an embedding server for data processing, which is provided by TypingMind Cloud." />
              </div>
            </div>
            <div className="my-4 mb-2 text-sm font-medium">
              <Trans id="Login to TypingMind Cloud to get started" />
            </div>
            <ThemedButton data-element-id="kb-files-enable-cloud-button" onClick={onLoginCloudSync}>
              →
              <span>
                <Trans id="Enable TypingMind Cloud" />
              </span>
            </ThemedButton>
            <div className="text-sm text-gray-500 my-4">
              <a
                data-element-id="kb-files-docs-link"
                href="https://docs.typingmind.com/knowledge-base-(rag)"
                className="hover:underline text-blue-500 font-semibold"
                target="_blank"
              >
                {" "}
                {"→ "}
                <Trans id="Learn more about Knowledge Base" />
              </a>
            </div>
          </CenteredDialogText>
        </div>
      )}
    </div>
  );
}
