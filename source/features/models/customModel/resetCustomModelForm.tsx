import type { ModelApiType } from "../../../shared/types/model";
import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import { v4 as uuidv4 } from "uuid";
import type { BodyRow } from "../../../shared/types";
import type { Dispatch, SetStateAction } from "react";

function EntryMethodButton({
  selected,
  ...props
}: Omit<ButtonProps, "selected"> & { selected: boolean }) {
  return (
    <Button
      type="button"
      rounded="md"
      weight="medium"
      transition="colors"
      scale="sm"
      padding="compact"
      wrap="nowrap"
      className={
        selected
          ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-50 shadow-sm"
          : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-50"
      }
      {...props}
    />
  );
}

interface ResetCustomModelFormInput {
  setModelTitle: Dispatch<SetStateAction<string>>;
  getParameterGroup: (apiType: string) => any;
  isAutoCheckInitiallyOn: boolean;
  isAddingModels: boolean;
  isDisabled: boolean;
  locked: boolean;
  setUsesTypingMindProxy: Dispatch<SetStateAction<boolean>>;
  setCapabilitiesAutoCheck: (isAutoCheckInitiallyOn: boolean) => void;
  setModels: (value: any[] | SetStateAction<any[]>) => void;
  setModelPricingEntry: Dispatch<
    SetStateAction<{
      prompt: string;
      completion: string;
      cache_creation: string;
      cache_read: string;
    }>
  >;
  setTestResponse: Dispatch<SetStateAction<{ status: string; result: null }>>;
  setSelectedOrModels: (value: any[] | SetStateAction<any[]>) => void;
  setIconUrl: Dispatch<SetStateAction<string>>;
  setExternalImageURLSupported: Dispatch<SetStateAction<boolean>>;
  setProxyExpiryHours: Dispatch<SetStateAction<number | null>>;
  setEntryMethodID: Dispatch<SetStateAction<string>>;
  setEndpoint: Dispatch<SetStateAction<string>>;
  setSupportedParameters: Dispatch<any>;
  setApiType: (next: ModelApiType) => void;
  setUseProxy: Dispatch<SetStateAction<boolean>>;
  setFilteredHeaderRows: (value: any[] | SetStateAction<any[]>) => void;
  setBodyRows: Dispatch<SetStateAction<BodyRow[]>>;
  setAuthType: Dispatch<SetStateAction<string>>;
  setAuthHeaderRows: (value: { id: string; key: string; value: string }[]) => void;
  setErrorMessage: Dispatch<SetStateAction<string>>;
  setSelectedTabID: Dispatch<SetStateAction<string>>;
  setCustomModelDescription: Dispatch<SetStateAction<string>>;
  setContextLength: Dispatch<SetStateAction<number>>;
  setModelID: Dispatch<SetStateAction<string>>;
  setJsonText: Dispatch<SetStateAction<string>>;
  setOpenRouterAPIKey: Dispatch<SetStateAction<string>>;
  entryMethodID: string;
}

export function resetCustomModelForm(
  {
    setModelTitle,
    getParameterGroup,
    isAutoCheckInitiallyOn,
    isAddingModels,
    isDisabled,
    locked,
    setUsesTypingMindProxy,
    setCapabilitiesAutoCheck,
    setModels,
    setModelPricingEntry,
    setTestResponse,
    setSelectedOrModels,
    setIconUrl,
    setExternalImageURLSupported,
    setProxyExpiryHours,
    setEntryMethodID,
    setEndpoint,
    setSupportedParameters,
    setApiType,
    setUseProxy,
    setFilteredHeaderRows,
    setBodyRows,
    setAuthType,
    setAuthHeaderRows,
    setErrorMessage,
    setSelectedTabID,
    setCustomModelDescription,
    setContextLength,
    setModelID,
    setJsonText,
    setOpenRouterAPIKey,
    entryMethodID,
  }: ResetCustomModelFormInput,
  item: { id: string; title: string },
) {
  return (
    <EntryMethodButton
      data-element-id="custom-model-input-method-tab"
      data-element-key={item.id}
      onClick={() => {
        setEntryMethodID(item.id);
        setSelectedTabID("authentication");
        setModelTitle("");
        setCustomModelDescription("");
        setIconUrl("");
        setEndpoint("");
        setModelID("");
        setApiType("openai");
        setSupportedParameters(getParameterGroup("openai"));
        setContextLength(128_000);
        setUseProxy(false);
        setFilteredHeaderRows([]);
        setBodyRows([]);
        setExternalImageURLSupported(true);
        setErrorMessage("");
        setJsonText("");
        setModelPricingEntry({
          prompt: "",
          completion: "",
          cache_creation: "",
          cache_read: "",
        });
        setCapabilitiesAutoCheck(isAutoCheckInitiallyOn);
        setUsesTypingMindProxy(false);
        setProxyExpiryHours(null);
        setAuthType("no-auth");
        setAuthHeaderRows([
          {
            id: uuidv4(),
            key: "Authorization",
            value: "",
          },
        ]);
        setOpenRouterAPIKey("");
        setModels([]);
        setSelectedOrModels([]);
        setTestResponse({
          status: "idle",
          result: null,
        });
      }}
      disabled={locked || isDisabled || isAddingModels}
      selected={entryMethodID === item.id}
      key={item.id}
    >
      {item.title}
    </EntryMethodButton>
  );
}
