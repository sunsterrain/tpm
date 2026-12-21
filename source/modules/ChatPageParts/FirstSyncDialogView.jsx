import { ThemedButton } from "../ui/ThemedButton.jsx";
import { SessionApi, DialogApi, ThemedButtonApi, Translation, WidthHeightView4 } from "../ChatPage.jsx";
import { InitialSync } from "./InitialSync.jsx";
export function FirstSyncDialogView({
  open,
  onClose,
  onPutToBackground
}) {
  let {
    syncStatus
  } = (0, SessionApi.S)();
  return <DialogApi.f data-element-id={"first-sync-dialog"} open={open} setOpen={onClose} wide={true} showCloseButton={false} padding={false}>
      {<div data-element-id={"first-sync-popup"} className={"px-6 py-8 sm:px-8 sm:py-10"}>
          {<InitialSync active={open} footer={"error" === syncStatus ? <ThemedButton data-element-id={"first-sync-close-button"} theme={"light-slate"} className={"mt-3 w-full"} onClick={onClose}>
                    {<Translation.O id={"yz7wBu"} />}
                  </ThemedButton> : <div className={"mt-8 border-t border-gray-100 pt-5 text-center dark:border-gray-800"}>
                    {[<ThemedButton data-element-id={"first-sync-background-button"} theme={"light-slate"} className={"w-full"} onClick={onPutToBackground}>
                        {[<WidthHeightView4 />, <span>{<Translation.O id={"4bZkAM"} />}</span>]}
                      </ThemedButton>, <p className={"mt-2 text-xs text-gray-500 dark:text-gray-400"}>
                        {<Translation.O id={"OafbM3"} />}
                      </p>]}
                  </div>} />}
        </div>}
    </DialogApi.f>;
}
