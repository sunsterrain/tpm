import type { PluginFunction } from "../../shared/types";
import { v4 as uuidv4 } from "uuid";

import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.ts";
import PluginImportAndValidation from "./PluginImportAndValidation.ts";
import { useDebouncedValue } from "../../shared/hooks/InteractionHooks.ts";

import { tryParseJson } from "../../shared/utils/data.ts";
import { useLingui } from "@lingui/react";
import { toast } from "react-hot-toast";
import { useEffect, useMemo, useState } from "react";
import stableStringify from "fast-json-stable-stringify";

/** The function being edited: reports valid edits as they are made, and can be saved or discarded. */
export function usePluginFunctionDraft({
  pluginFunction,
  onChange,
  onSaved,
}: {
  pluginFunction: any;
  onChange: (...args: any[]) => any;
  onSaved: (...args: any[]) => any;
}) {
  const { i18n } = useLingui();
  const [name, setName] = useState(pluginFunction.name || "");
  const [type, setType] = useState(pluginFunction.implementationType || "javascript");
  const [json, setJson] = useState(
    pluginFunction.openaiSpec ? JSON.stringify(pluginFunction.openaiSpec, null, 2) : "",
  );
  const [code, setCode] = useState(pluginFunction.code || "");
  const [networkAccess, setNetworkAccess] = useState(pluginFunction.networkAccess);
  const [httpAction, setHttpAction] = useState(pluginFunction.httpAction);
  const [details, setDetails] = useState(pluginFunction.mcpDetails);
  const [outputType, setOutputType] = useState(pluginFunction.outputType || "respond_to_ai");
  const [savedFunction, setSavedFunction] = useState({
    ...pluginFunction,
  });
  const editedFunction = useMemo(
    () => ({
      id: pluginFunction.id,
      name,
      implementationType: type,
      openaiSpec: tryParseJson(json) || "",
      code,
      ...(networkAccess === undefined
        ? {}
        : {
            networkAccess,
          }),
      httpAction,
      mcpDetails: details,
      outputType,
    }),
    [pluginFunction.id, name, type, json, code, networkAccess, httpAction, details, outputType],
  );
  const debouncedValue = useDebouncedValue(editedFunction, 300);
  useEffect(() => {
    if (stableStringify(debouncedValue) !== stableStringify(pluginFunction)) {
      try {
        PluginImportAndValidation.validatePluginFunction(debouncedValue);
        onChange(debouncedValue);
      } catch (error) {
        if (!(error instanceof PluginImportAndValidation.PluginFunctionValidationError))
          throw error;
      }
    }
  }, [debouncedValue]);
  const hasUnsavedChanges = stableStringify(editedFunction) !== stableStringify(savedFunction);
  const discardChanges = () => {
    onChange(savedFunction);
    setName(savedFunction.name || "");
    setType(savedFunction.implementationType || "javascript");
    setJson(savedFunction.openaiSpec ? JSON.stringify(savedFunction.openaiSpec, null, 2) : "");
    setCode(savedFunction.code || "");
    setNetworkAccess(savedFunction.networkAccess);
    setHttpAction(savedFunction.httpAction);
    setDetails(savedFunction.mcpDetails);
    setOutputType(savedFunction.outputType || "respond_to_ai");
  };
  const saveChanges = () => {
    try {
      PluginImportAndValidation.validatePluginFunction(editedFunction);
    } catch (error) {
      if (error instanceof PluginImportAndValidation.PluginFunctionValidationError) {
        toast.error(
          handleI18nMessage({
            i18n,
            message: error.message,
          }),
        );
        return;
      }
      throw error;
    }
    setSavedFunction({
      ...editedFunction,
    });
    onSaved();
  };
  const changeType = (type: any) => {
    setType(type);
    if (!httpAction) {
      setHttpAction({
        id: uuidv4(),
        name: "",
        url: "",
        method: "GET",
      });
    }
  };
  const changeHttpActionField = (field: any, value: any) => {
    setHttpAction((previousHttpAction: any) => ({ ...previousHttpAction, [field]: value }));
  };
  return {
    name,
    setName,
    type,
    changeType,
    json,
    setJson,
    code,
    setCode,
    networkAccess,
    setNetworkAccess,
    httpAction,
    changeHttpActionField,
    details,
    setDetails,
    outputType,
    setOutputType,
    hasUnsavedChanges,
    discardChanges,
    saveChanges,
  };
}
