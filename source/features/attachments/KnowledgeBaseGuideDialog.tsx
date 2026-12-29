import type { ComponentProps, Dispatch, MouseEvent, SetStateAction } from "react";

import { AppDialog } from "../../shared/ui/Dialog.tsx";

import { Trans } from "@lingui/react";

import { AccentIconBadge } from "./ui/AccentIconBadge.tsx";
import { OpenBookIcon } from "../../shared/icons/OpenBookIcon.tsx";

import { IndentedStack } from "./ui/IndentedStack.tsx";

import { i18n } from "@lingui/core";
import { ChatbotIcon } from "../../shared/icons/ChatbotIcon.tsx";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";

interface KnowledgeBaseGuideDialogProps {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  goToAgentPage?: (event: MouseEvent<any>) => void;
}

export function KnowledgeBaseGuideDialog({
  isOpen,
  setIsOpen,
  goToAgentPage,
}: KnowledgeBaseGuideDialogProps) {
  return (
    <AppDialog
      data-element-id="kb-files-guide-dialog"
      open={isOpen}
      setOpen={setIsOpen}
      showCloseButton={false}
      size="lg"
    >
      <div className="@container antialiased space-y-5 sm:space-y-7">
        <div className="text-center font-semibold text-2xl">
          <Trans id="How it works" />
        </div>
        <div className="text-base space-y-2">
          <div className="flex items-center gap-2">
            <AccentIconBadge>
              <OpenBookIcon className="w-4 h-4" />
            </AccentIconBadge>
            <p className="text-lg font-semibold">
              <Trans id="How to enable Knowledge Base" />
            </p>
          </div>
          <IndentedStack>
            <p>
              <Trans id="Toggle the Knowledge Base icon in the chat box to enable or disable the AI from searching your knowledge content." />
            </p>
            <div className="border-slate-200 dark:border-slate-700 rounded-2xl mx-auto overflow-hidden border w-[250px] @[400px]:w-[320px] aspect-[756/226]">
              <img
                src="/assets/enable-search-knowledge-base-guide.png"
                className="w-full"
                alt={i18n._("Enable search knowledge base demo")}
              />
            </div>
          </IndentedStack>
        </div>
        <div className="text-base space-y-2">
          <div className="flex items-center gap-2">
            <AccentIconBadge>
              <ChatbotIcon className="w-4 h-4" />
            </AccentIconBadge>
            <p className="text-lg font-semibold">
              <Trans id="How to use with AI Agents " />
            </p>
          </div>
          <IndentedStack>
            <ul className="space-y-2 ms-4 list-disc">
              {[
                i18n._("Go to Agents → Select an AI agent → Edit"),
                i18n._('Set Knowledge base access to "All" or "None" or "Tag based"'),
                i18n._("Start a new chat with the AI agent with Knowledge Base enabled."),
              ].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </IndentedStack>
        </div>
        <GoToAgentsPageColumn>
          <ThemedButton data-element-id="kb-files-guide-agents-button" onClick={goToAgentPage}>
            <span>
              <Trans id="Go to Agents page" />
            </span>
          </ThemedButton>
          <a
            data-element-id="kb-files-guide-docs-link"
            href="https://docs.typingmind.com/knowledge-base-(rag)"
            className="dark:text-blue-500 hover:underline text-blue-600"
            target="_blank"
          >
            <Trans id="Learn more about Knowledge Base" />
            {" →"}
          </a>
        </GoToAgentsPageColumn>
      </div>
    </AppDialog>
  );
}

function GoToAgentsPageColumn(props: ComponentProps<"div">) {
  return (
    <div
      className="flex flex-col border-t border-slate-200 dark:border-slate-700 pt-5 sm:pt-7 text-center items-center justify-center gap-2 sm:gap-4"
      {...props}
    />
  );
}
