import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { CustomModelEditor } from "./CustomModelEditor.jsx";

export function AddCustomModelDialog({
  isAddModelDialogOpen,
  setIsAddModelDialogOpen,
  setCustomModels,
  customModels,
  setUserInstalledModelIDs,
  serverHostConfig,
}) {
  return (
    <AppDialog
      data-element-id="models-add-custom-model-dialog"
      position="top"
      open={isAddModelDialogOpen}
      setOpen={setIsAddModelDialogOpen}
      showCloseButton={false}
      size="5xl"
    >
      <CustomModelEditor
        onAdd={(event) => {
          setCustomModels([...customModels, ...event]);
          setUserInstalledModelIDs((previousUserInstalledModelIDs) => [
            ...event.map((item) => item.id),
            ...previousUserInstalledModelIDs,
          ]);
        }}
        links={serverHostConfig?.links}
        onClose={() => setIsAddModelDialogOpen(false)}
        showIconInput={true}
        showPricingInput={true}
        showClaudeBedrockOption={false}
      />
    </AppDialog>
  );
}
