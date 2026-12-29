import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { CustomModelEditor } from "./CustomModelEditor.tsx";
import type { HostConfig, Model } from "../../shared/types";

interface EditCustomModelDialogProps {
  customModel: Model;
  setCustomModel: (value: null) => void;
  setCustomModels: (nextStateOrUpdater: (previousCustomModels: any) => any[]) => void;
  serverHostConfig: HostConfig;
}

export function EditCustomModelDialog({
  customModel,
  setCustomModel,
  setCustomModels,
  serverHostConfig,
}: EditCustomModelDialogProps) {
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
            onUpdate={(event: any) => {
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
