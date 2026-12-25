import { PromptComboboxPanel } from "./PromptComboboxPanel.jsx";
import { usePromptSettings } from "../../prompts/promptPreferences.js";

import { useDebouncedValue } from "../../../shared/hooks/InteractionHooks.js";
import { useChatRuntimeContext } from "../ChatRuntimeContext.jsx";
import { useHostedUser } from "../../account/HostedUserProvider.jsx";
import { useStoredUserPrompts } from "../../../services/sync/SyncResponseParser.js";
import { useOrganizationUsageMetrics } from "../../account/useOrganizationUsageMetrics.js";
import { Combobox } from "@headlessui/react";

import { useMemo, useRef, useState } from "react";

export function PromptCombobox({ onApply, orgPrompts, onEscape, onPreview }) {
  const organizationUsageMetrics = useOrganizationUsageMetrics();
  const [storedUserPrompts, setStoredUserPrompts] = useStoredUserPrompts(null);
  const { user, loading } = useHostedUser();
  const { chatFeatures } = useChatRuntimeContext().serverHostConfig;
  const [promptSettings, setPromptSettings] = usePromptSettings({});
  const [inputText, setInputText] = useState("");
  const debouncedValue = useDebouncedValue(inputText, 10);
  const comboboxInputRef = useRef(null);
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
              availablePrompt.title
                .toLowerCase()
                .includes(debouncedValue.toLowerCase()) ||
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
  function closeCombobox({ reset } = {}) {
    setInputText("");
    if (onEscape) {
      onEscape({
        reset,
      });
    }
  }
  return (
    <Combobox
      onChange={(event) => {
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
              storedUserPrompts.map((storedUserPrompt) => {
                if (storedUserPrompt.id === event.id) {
                  storedUserPrompt.lastUsedAt = Date.now();
                }
                return storedUserPrompt;
              }),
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
