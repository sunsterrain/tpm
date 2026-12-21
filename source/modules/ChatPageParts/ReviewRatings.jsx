import { Translation, er, MirroredView, SiteLocaleHookSection1, RatingView } from "../ChatPage.jsx";
export function ReviewRatings() {
  let {
    i18n,
    _: t
  } = (0, Translation.z)();
  return <div className={"grid grid-cols-2 gap-y-6 gap-x-2 sm:grid-cols-4"}>
      {er.map(s => {
      let {
        stars
      } = s;
      return <div className={"flex flex-col items-center gap-2"} key={s.name}>
            {[<div className={"flex items-center justify-center"}>
                {[<MirroredView />, <div className={"w-[106px] text-center text-slate-900 dark:text-white"}>
                    {[<p className={"whitespace-nowrap text-[11px] font-semibold"}>
                        {i18n._(s.title)}
                      </p>, <p className={"text-sm font-semibold"}>
                        {<Translation.O id={"mWJ-EL"} values={{
                0: s.stars
              }} />}
                      </p>]}
                  </div>, <MirroredView mirrored={!0} />]}
              </div>, <div className={"flex items-center gap-1.5"}>
                {[<SiteLocaleHookSection1.f src={s.logo} alt={s.name} className={"block h-5 w-5 shrink-0 object-contain"} />, s.starsImage ? <img src={s.starsImage} alt={t({
            id: "AE6I7t",
            values: {
              stars
            }
          })} className={"h-4 w-auto shrink-0"} /> : <RatingView rating={s.stars} className={s.starColor} />]}
              </div>]}
          </div>;
    })}
    </div>;
}
