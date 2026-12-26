import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { CustomModelEditor } from "./CustomModelEditor.jsx";

export function EditCustomModelDialog({
  customModel,
  setCustomModel,
  setCustomModels,
  serverHostConfig,
}) {
  return (
    <AppDialog
      data-element-id="models-edit-custom-model-dialog"
      position="top"
      open={customModel !== null}
      setOpen={() => setCustomModel(null)}
      showCloseButton={false}
      size="5xl"
    >
      {customModel ? (
        <div>
          <CustomModelEditor
            customModel={customModel}
            onUpdate={(event) => {
              setCustomModels((previousCustomModels) =>
                [...previousCustomModels].map((item) => (item.id === event.id ? event : item)),
              );
            }}
            links={serverHostConfig?.links}
            onClose={() => setCustomModel(null)}
            showIconInput={true}
            showPricingInput={true}
            showClaudeBedrockOption={false}
          />
        </div>
      ) : null}
    </AppDialog>
  );
}
