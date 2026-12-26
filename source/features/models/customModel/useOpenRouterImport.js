import { getResponseError } from "../../../services/api/responseError.js";
import { useState } from "react";
import { somethingWentWrongMessage } from "../../../shared/constants/errorMessages.js";
import { mapOpenRouterModel } from "../modelsHelpers.js";

/** The list of models an OpenRouter account offers, and which of them are picked for import. */
export function useOpenRouterImport({ _, i18n, setErrorMessage }) {
  const [openRouterAPIKey, setOpenRouterAPIKey] = useState("");
  const [models, setModels] = useState([]);
  const [selectedOrModels, setSelectedOrModels] = useState([]);
  const [isDisabled, setIsDisabled] = useState(false);
  const [isAddingModels, setIsAddingModels] = useState(false);
  const importOpenRouterModels = async () => {
    setIsDisabled(true);
    setErrorMessage("");
    try {
      const response = await fetch("https://openrouter.ai/api/v1/models/user", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${openRouterAPIKey}`,
          "Content-Type": "application/json",
        },
      });
      if (response.status === 401 || response.status === 403) {
        setErrorMessage(
          _({
            id: "zEycHG" /* Invalid API key. Please check your API key and try again. */,
          }),
        );
        return;
      }
      const responseError = await getResponseError({ i18n, response, translate: false });
      if (responseError) {
        setErrorMessage(responseError);
        return;
      }
      const fetchedModels = ((await response.json()).data || []).map(mapOpenRouterModel);
      setModels(fetchedModels);
      setSelectedOrModels([]);
    } catch (error) {
      setErrorMessage(i18n._(somethingWentWrongMessage));
      console.error("or test failed", error);
    } finally {
      setIsDisabled(false);
    }
  };
  return {
    importOpenRouterModels,
    isAddingModels,
    isDisabled,
    models,
    openRouterAPIKey,
    selectedOrModels,
    setIsAddingModels,
    setModels,
    setOpenRouterAPIKey,
    setSelectedOrModels,
  };
}
