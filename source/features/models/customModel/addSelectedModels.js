import { v4 as uuidv4 } from "uuid";
import { somethingWentWrongMessage } from "../../../shared/constants/errorMessages.js";

export async function addSelectedModels({
  i18n,
  onAdd,
  onClose,
  selectedOrModels,
  setIsAddingModels,
  setErrorMessage,
  showPricingInput,
  openRouterAPIKey,
}) {
  setIsAddingModels(true);
  setErrorMessage("");
  try {
    await onAdd(
      selectedOrModels.map((selectedOrModel) => ({
        ...selectedOrModel,
        id: uuidv4(),
        bodyRows: selectedOrModel.bodyRows?.map((bodyRow) => ({
          ...bodyRow,
          id: uuidv4(),
        })),
        headerRows: [
          {
            id: uuidv4(),
            key: "Authorization",
            value: `Bearer ${openRouterAPIKey}`,
            isAuthHeader: true,
          },
          {
            id: uuidv4(),
            key: "X-Title",
            value: "TypingMind.com",
          },
          {
            id: uuidv4(),
            key: "HTTP-Referer",
            value: "https://www.typingmind.com",
          },
        ],
        skipAPIKey: true,
        pricePerMillionTokens: showPricingInput
          ? selectedOrModel.pricePerMillionTokens
          : undefined,
        createdAt: new Date(),
      })),
    );
    onClose?.();
  } catch (error) {
    console.error(error);
    setErrorMessage(error.message || i18n._(somethingWentWrongMessage));
  } finally {
    setIsAddingModels(false);
  }
}
