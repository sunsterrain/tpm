import { ThemedButton } from "../ui/ThemedButton.jsx";
import { Translation, DialogApi, ExamplesFolderLocalizationApi, ThemedButtonApi } from "../ChatPage.jsx";
export function FolderDeleteDialogView({
  open,
  setOpen,
  folder,
  onConfirmed,
  getDeletionCounts
}) {
  if (!folder) return null;
  let {
      chatsCount,
      subfoldersCount
    } = getDeletionCounts ? getDeletionCounts(folder.id) : {
      chatsCount: 0,
      subfoldersCount: 0
    },
    l = null;
  return subfoldersCount > 0 && chatsCount > 0 ? l = <Translation.O id={"8oH0sZ"} values={{
    subfoldersCount,
    chatsCount
  }} /> : subfoldersCount > 0 ? l = <Translation.O id={"Uk3MeX"} values={{
    subfoldersCount
  }} /> : chatsCount > 0 && (l = <Translation.O id={"l_Y5BD"} values={{
    chatsCount
  }} />), <DialogApi.f data-element-id={"folder-delete-dialog"} showCloseButton={false} open={open} setOpen={setOpen}>
        {<div className={"flex flex-col space-y-2"}>
            {[<span className={"text-center text-base"}>
                {<Translation.O id={"iByrXX"} values={{
          0: (0, ExamplesFolderLocalizationApi.b)(folder)
        }} components={{
          0: <br />,
          1: <b />
        }} />}
              </span>, <div className={"text-center text-sm text-gray-600 dark:text-gray-400 mb-4"}>
                {l}
              </div>, <ThemedButton data-element-id={"folder-delete-confirm-button"} onClick={() => {
        onConfirmed && onConfirmed(), setOpen(false);
      }} theme={"red"} className={"w-full cursor-default"}>
                {<Translation.O id={"cnGeoo"} />}
              </ThemedButton>, <ThemedButton data-element-id={"folder-delete-cancel-button"} onClick={() => setOpen(false)} theme={"transparent"} className={"w-full cursor-default"}>
                {<Translation.O id={"dEgA5A"} />}
              </ThemedButton>]}
          </div>}
      </DialogApi.f>;
}
