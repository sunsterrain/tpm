import { uuidv4 } from "../../state/UuidUtilities.jsx";
import { messageFWsBTs } from "../../Models.jsx";
export async function handleClick22({
  i18n,
  onAdd,
  onClose,
  selectedOrModels,
  setFlag2,
  setText,
  showPricingInput,
  value6,
}) {
  setFlag2(true);
  setText("");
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
            value: `Bearer ${value6}`,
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
  } catch (error2) {
    console.error(error2);
    setText(error2.message || i18n._(messageFWsBTs));
  } finally {
    setFlag2(false);
  }
}
