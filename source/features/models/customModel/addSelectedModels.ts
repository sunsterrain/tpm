import type { I18n } from "@lingui/core";
import type { BodyRow } from "../../../shared/types";
import { v4 as uuidv4 } from "uuid";
import { somethingWentWrongMessage } from "../../../shared/constants/errorMessages.ts";

export async function addSelectedModels({
  i18n,
  onAdd,
  onClose,
  selectedOrModels,
  setIsAddingModels,
  setErrorMessage,
  showPricingInput,
  openRouterAPIKey,
}: {
  i18n: I18n;
  onAdd: (...args: any[]) => any;
  onClose: (...args: any[]) => any;
  selectedOrModels: any;
  setIsAddingModels: (value: any) => void;
  setErrorMessage: (value: any) => void;
  showPricingInput: any;
  openRouterAPIKey: (...args: any[]) => any;
}) {
  setIsAddingModels(true);
  setErrorMessage("");
  try {
    await onAdd(
      selectedOrModels.map((selectedOrModel: any) => ({
        ...selectedOrModel,
        id: uuidv4(),
        bodyRows: selectedOrModel.bodyRows?.map((bodyRow: BodyRow) => ({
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
        pricePerMillionTokens: showPricingInput ? selectedOrModel.pricePerMillionTokens : undefined,
        createdAt: new Date(),
      })),
    );
    onClose?.();
  } catch (error: any) {
    console.error(error);
    setErrorMessage(error.message || i18n._(somethingWentWrongMessage));
  } finally {
    setIsAddingModels(false);
  }
}
