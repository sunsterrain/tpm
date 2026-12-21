import { CloseIcon } from "../../icons/CloseIcon.jsx";
import { DownloadIcon } from "../../icons/DownloadIcon.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { MinusIcon } from "../../icons/MinusIcon.jsx";
export function renderImageViewerDialog({
  HeadlessuiReact2,
  show,
  onClose,
  HeadlessuiReact,
  X,
  Y,
  d,
  ee,
  V,
  Q,
  N,
  MinusIconApi,
  C,
  _,
  ChatStorageSection13,
  et,
  WidthHeightView,
  K,
  handleSrcName,
  z,
  name,
  F,
  LoadingSpinnerApi,
  DownloadIconApi,
  CloseIconApi,
  divRef,
  q,
  S,
  er,
  I,
  imgRef,
  R,
  P,
  J,
  U,
  v,
  ea,
  B,
  LinguiReact,
  alt,
  $,
  O,
  ChatUtilitiesApi,
  imageClassName,
  H
}) {
  return <HeadlessuiReact2.I appear={true} show={show} afterLeave={onClose}>
        {<HeadlessuiReact.N onClose={X} className={"relative z-[90]"}>
            {<HeadlessuiReact.X data-element-id={"image-viewer-dialog"} transition={true} className={"group fixed inset-0 flex flex-col bg-black/95 text-white backdrop-blur-md transition-opacity duration-200 ease-out data-[closed]:opacity-0 motion-reduce:duration-0"}>
                {[<div className={"flex shrink-0 items-center gap-2 px-3 pb-2 pt-[calc(env(safe-area-inset-top)+0.5rem)] sm:gap-3 sm:px-4"}>
                    {[<HeadlessuiReact.F className={"min-w-0 flex-1 truncate px-1 text-sm font-medium"} title={Y}>
                        {Y}
                      </HeadlessuiReact.F>, <div role={"group"} aria-label={d({
            id: "ACjxWW"
          })} className={"flex shrink-0 items-center rounded-full bg-white/10 p-0.5"}>
                        {[<button data-element-id={"image-viewer-zoom-out-button"} type={"button"} onClick={() => ee(1 / 1.5)} disabled={"loaded" !== V || !Q} aria-label={d({
              id: "FjkaiT"
            })} className={N}>
                            {<MinusIcon className={C} />}
                          </button>, <button data-element-id={"image-viewer-zoom-in-button"} type={"button"} onClick={() => ee(1.5)} disabled={"loaded" !== V || _.scale >= 8} aria-label={d({
              id: "AWOSPo"
            })} className={N}>
                            {<ChatStorageSection13.f className={C} />}
                          </button>, <button data-element-id={"image-viewer-reset-zoom-button"} type={"button"} onClick={et} disabled={"loaded" !== V || !Q} aria-label={d({
              id: "1xdJD7"
            })} className={N}>
                            {<WidthHeightView className={C} />}
                          </button>]}
                      </div>, <div className={"flex shrink-0 items-center gap-1"}>
                        {[<button data-element-id={"image-viewer-download-button"} type={"button"} onClick={async () => {
              K(true), await handleSrcName({
                src: z,
                name
              }), K(false);
            }} disabled={F} aria-label={d({
              id: "dhu12h"
            })} className={N}>
                            {F ? <LoadingSpinner className={C} /> : <DownloadIcon className={C} />}
                          </button>, <button data-element-id={"image-viewer-close-button"} type={"button"} onClick={X} aria-label={d({
              id: "l49ujN"
            })} data-autofocus={true} className={N}>
                            {<CloseIcon className={C} />}
                          </button>]}
                      </div>]}
                  </div>, <div ref={divRef} onPointerDown={e => {
          if ("mouse" === e.pointerType && 0 !== e.button) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          let t = q(e);
          S.current.set(e.pointerId, t), er();
          let r = 1 === S.current.size;
          I.current && (I.current.tap = r ? {
            point: t,
            moved: false,
            onImage: e.target === imgRef.current
          } : null);
        }} onPointerMove={e => {
          if (!S.current.has(e.pointerId)) return;
          let t = q(e);
          S.current.set(e.pointerId, t);
          let r = I.current;
          if (!r) return;
          let a = [...S.current.values()];
          if (r.tap && R(t, r.tap.point) > 8 && (r.tap.moved = true), "loaded" === V) {
            if ("pan" === r.type) {
              let e = t.x - r.start.x,
                a = t.y - r.start.y;
              if (r.startView.scale <= 1) return;
              P(true), J({
                nextView: {
                  ...r.startView,
                  x: r.startView.x + e,
                  y: r.startView.y + a
                },
                animated: false
              });
            } else if ("pinch" === r.type && 2 === a.length) {
              let e = U(a[0], a[1]),
                t = v({
                  view: r.startView,
                  scale: r.startView.scale * R(a[0], a[1]) / r.startDistance,
                  point: r.startMidpoint
                });
              J({
                nextView: {
                  ...t,
                  x: t.x + e.x - r.startMidpoint.x,
                  y: t.y + e.y - r.startMidpoint.y
                },
                animated: false
              });
            }
          }
        }} onPointerUp={ea} onPointerCancel={ea} className={"relative flex min-h-0 flex-1 touch-none select-none items-center justify-center overflow-hidden p-2 pb-[calc(env(safe-area-inset-bottom)+0.5rem)] transition-transform duration-200 ease-out group-data-[closed]:scale-95 motion-reduce:duration-0 sm:p-6"}>
                    {["error" === V || B ? <div role={"alert"} className={"px-6 text-center text-sm text-white/80"}>
                          {<LinguiReact.O id={"0QFf90"} />}
                        </div> : <img ref={imgRef} src={z} alt={alt || name || ""} draggable={false} onLoad={() => $("loaded")} onError={() => $("error")} style={{
            transform: `translate3d(${_.x}px, ${_.y}px, 0) scale(${_.scale})`,
            transition: O ? "transform 150ms ease-out" : "none"
          }} className={(0, ChatUtilitiesApi.joinClassNames)("max-h-full max-w-full object-contain", imageClassName, "loaded" === V ? "" : "opacity-0", Q ? H ? "cursor-grabbing" : "cursor-grab" : "cursor-zoom-in")} />, "loading" !== V || B ? null : <div role={"status"} className={"absolute inset-0 flex items-center justify-center"}>
                          {[<LoadingSpinner className={"h-6 w-6"} />, <span className={"sr-only"}>
                              {<LinguiReact.O id={"YXowJ8"} />}
                            </span>]}
                        </div>]}
                  </div>]}
              </HeadlessuiReact.X>}
          </HeadlessuiReact.N>}
      </HeadlessuiReact2.I>;
}
