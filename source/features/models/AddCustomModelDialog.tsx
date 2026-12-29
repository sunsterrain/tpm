import type { CustomModel } from "../../shared/types"; import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { CustomModelEditor } from "./CustomModelEditor.tsx";
import type { HostConfig } from "../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface AddCustomModelDialogProps {
  isAddModelDialogOpen: boolean;
  setIsAddModelDialogOpen: Dispatch<SetStateAction<boolean>>;
  setCustomModels: (next: any) => void;
  customModels: CustomModel[];
  setUserInstalledModelIDs: (
    nextStateOrUpdater: (previousUserInstalledModelIDs: string[]) => any[],
  ) => void;
  serverHostConfig: HostConfig;
}

export function AddCustomModelDialog({
  isAddModelDialogOpen,
  setIsAddModelDialogOpen,
  setCustomModels,
  customModels,
  setUserInstalledModelIDs,
  serverHostConfig,
}: AddCustomModelDialogProps) {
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
