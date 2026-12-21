import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import { useRemindBackupDone, useLastReminded, MountEffectHookApi, DialogApi, ReactIconsLargeSolidPackApi, Translation, Locale, ReactIconsFiveGlyphPackApi } from "../ChatPage.jsx";
import * as React from "react";
export function BackupReminder({
  open,
  setOpen,
  setOpenBackupSync
}) {
  let [remindBackupDone, setRemindBackupDone] = useRemindBackupDone(false),
    [lastReminded, setLastReminded] = useLastReminded(0),
    [l, o] = (0, React.useState)(false),
    [d, c] = (0, React.useState)(false),
    [u, m] = (0, React.useState)(false);
  return (0, MountEffectHook)(() => {
    remindBackupDone && Date.now() - (lastReminded || 0) > 2592e6 && setRemindBackupDone(false);
  }), <DialogApi.f data-element-id={"remind-backup-sync-dialog"} open={open} setOpen={() => {}} showCloseButton={false} max={true} position={"top"}>
        {[<h2 className={"text-3xl font-bold tracking-tight my-4 text-center flex items-center justify-center gap-2"}>
            {[<ReactIconsLargeSolidPackApi.l className={"inline-block text-green-500"} />, <Translation.O id={"y-HKwM"} />]}
          </h2>, <div className={" flex items-center justify-start gap-2 flex-col sm:flex-row"}>
            {[<img src={"/assets/privacy-badge.png"} alt={Locale.f._({
        id: "SnV-up"
      })} className={"w-48 h-48"} />, <div className={"my-4 space-y-2"}>
                {[<h3 className={"text-lg font-semibold"}>
                    {[<ReactIconsFiveGlyphPackApi.u className={"w-5 h-5 text-orange-500 me-2 inline-block"} />, <Translation.O id={"24snR-"} />]}
                  </h3>, <p>
                    {[<Translation.O id={"6nDmw9"} components={{
            0: <b />
          }} />, " ", <Translation.O id={"sFQY0W"} components={{
            0: <b />
          }} />]}
                  </p>, <p>
                    {<Translation.O id={"TT5b0p"} components={{
            0: <b />
          }} />}
                  </p>]}
              </div>]}
          </div>, <div className={"text-center flex items-center justify-center gap-2 flex-wrap flex-col"}>
            {<div className={"grid grid-cols-1 gap-2"}>
                {[<button data-element-id={"remind-backup-sync-setup-button"} onClick={() => {
          setOpen(false), d && (setRemindBackupDone(true), setLastReminded(Date.now())), setTimeout(() => {
            setOpenBackupSync(true);
          }, 700);
        }} type={"submit"} className={"inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"}>
                    {[<ReactIconsLargeSolidPackApi.A className={"w-4 h-4"} />, <span>{<Translation.O id={"ah70YE"} />}</span>]}
                  </button>, <button data-element-id={"remind-backup-sync-skip-button"} onClick={() => {
          m(true);
        }} type={"submit"} className={"inline-flex items-center justify-center px-4 py-2 gap-2 text-orange-600 font-semibold"}>
                    {[<span>{"→"}</span>, <span>{<Translation.O id={"TSjITo"} />}</span>]}
                  </button>]}
              </div>}
          </div>, u ? <div className={"mt-4"}>
              {[<div className={"text-orange-600 text-xs"}>
                  {<Translation.O id={"HW9F5K"} />}
                </div>, <div className={"my-4 space-y-2"}>
                  {[<div>
                      {<label className={"flex items-center justify-start gap-1"}>
                          {[<input data-element-id={"remind-backup-sync-understood-checkbox"} type={"checkbox"} className={"me-2"} checked={l} onChange={e => {
              o(e.target.checked);
            }} />, <span className={"text-sm"}>
                              {<Translation.O id={"rNQi7X"} />}
                            </span>]}
                        </label>}
                    </div>, <div>
                      {<label className={"flex items-center justify-start gap-1"}>
                          {[<input data-element-id={"remind-backup-sync-dont-show-checkbox"} type={"checkbox"} className={"me-2"} checked={d} onChange={e => {
              c(e.target.checked);
            }} />, <span className={"text-sm"}>
                              {<Translation.O id={"HdQ8cc"} />}
                            </span>]}
                        </label>}
                    </div>]}
                </div>, <button data-element-id={"remind-backup-sync-confirm-skip-button"} disabled={!l} onClick={() => {
        d && (setRemindBackupDone(true), setLastReminded(Date.now())), m(false), o(false), setOpen(false);
      }} type={"submit"} className={"inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:bg-gray-400 gap-2"}>
                  {[<span>{" →"}</span>, <span>{<Translation.O id={"7VpPHA"} />}</span>]}
                </button>]}
            </div> : null]}
      </DialogApi.f>;
}
