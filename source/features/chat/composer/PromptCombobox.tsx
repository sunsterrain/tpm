import { PromptComboboxPanel } from "./PromptComboboxPanel.tsx";
import { usePromptSettings } from "../../prompts/promptPreferences.ts";

import { useDebouncedValue } from "../../../shared/hooks/InteractionHooks.ts";
import { useChatRuntimeContext } from "../ChatRuntimeContext.tsx";
import { useHostedUser } from "../../account/HostedUserProvider.tsx";
import { useStoredUserPrompts } from "../../../services/sync/SyncResponseParser.ts";
import { useOrganizationUsageMetrics } from "../../account/useOrganizationUsageMetrics.ts";
import { Combobox } from "@headlessui/react";

import { useMemo, useRef, useState } from "react";
import type { Prompt } from "../../../shared/types";

interface PromptComboboxProps {
  onApply: (event: Record<string, any>) => void;
  orgPrompts: Prompt[];
  onEscape: (value: { reset?: boolean | undefined }) => void;
  onPreview: (value: string) => void;
}

export function PromptCombobox({ onApply, orgPrompts, onEscape, onPreview }: PromptComboboxProps) {
  const organizationUsageMetrics: any = useOrganizationUsageMetrics();
  const [storedUserPrompts, setStoredUserPrompts] = useStoredUserPrompts(null);
  const { user, loading } = useHostedUser();
  const { chatFeatures } = useChatRuntimeContext().serverHostConfig;
  const [promptSettings, setPromptSettings] = usePromptSettings({});
  const [inputText, setInputText] = useState("");
  const debouncedValue = useDebouncedValue(inputText, 10);
  const comboboxInputRef = useRef<HTMLInputElement | null>(null);
  const availablePrompts = useMemo(
    () =>
      storedUserPrompts
        ? [
            ...(orgPrompts || []).map((orgPrompt) => ({
              ...orgPrompt,
              isOrgPrompt: true,
              favoritedAt: promptSettings[orgPrompt.id]?.favoritedAt,
              lastUsedAt: promptSettings[orgPrompt.id]?.lastUsedAt,
            })),
            ...storedUserPrompts,
          ].sort((left, right) => {
            const lastUsedAt = left.lastUsedAt || left.createdAt || 0;
            return (right.lastUsedAt || right.createdAt || 0) - lastUsedAt;
          })
        : [],
    [storedUserPrompts, orgPrompts, promptSettings],
  );
  const matchingPrompts = useMemo(
    () =>
      debouncedValue
        ? availablePrompts.filter(
            (availablePrompt) =>
              availablePrompt.title.toLowerCase().includes(debouncedValue.toLowerCase()) ||
              (availablePrompt.description || "")
                .toLowerCase()
                .includes(debouncedValue.toLowerCase()),
          )
        : availablePrompts,
    [debouncedValue, availablePrompts],
  );
  const isRestrictedToMembers =
    useMemo(
      () => !!chatFeatures?.systemPromptsForOnlyMembers,
      [chatFeatures?.systemPromptsForOnlyMembers],
    ) &&
    ((user && user?.externalUserID === "anonymous") || !user);
  function closeCombobox({ reset }: { reset?: boolean } = {}) {
    setInputText("");
    if (onEscape) {
      onEscape({
        reset,
      });
    }
  }
  return (
    <Combobox
      onChange={(event: any) => {
        if (event) {
          if (event?.isOrgPrompt) {
            setPromptSettings({
              ...promptSettings,
              [event.id]: {
                ...(promptSettings[event.id] || {}),
                lastUsedAt: Date.now(),
              },
            });
          } else {
            setStoredUserPrompts(
              storedUserPrompts!.map((storedUserPrompt) => {
                if (storedUserPrompt.id === event.id) {
                  storedUserPrompt.lastUsedAt = Date.now();
                }
                return storedUserPrompt;
              }) as any,
            );
          }
          onApply(event);
          if (event.isOrgPrompt) {
            organizationUsageMetrics({
              promptID: event.id,
            });
          }
          closeCombobox();
          setInputText("");
        }
      }}
    >
      <PromptComboboxPanel
        isRestrictedToMembers={isRestrictedToMembers}
        availablePrompts={availablePrompts}
        setInputText={setInputText}
        closeCombobox={closeCombobox}
        inputText={inputText}
        comboboxInputRef={comboboxInputRef}
        matchingPrompts={matchingPrompts}
        onPreview={onPreview}
      />
    </Combobox>
  );
}
