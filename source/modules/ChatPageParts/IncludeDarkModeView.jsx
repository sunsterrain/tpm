import { Translation, ChatUtilitiesApi } from "../ChatPage.jsx";
export function IncludeDarkModeView({
  size = "medium",
  includeDarkMode = false
}) {
  let {
    _: s
  } = (0, Translation.z)();
  return <div className={"@container"}>
      {<div className={(0, ChatUtilitiesApi.joinClassNames)("medium" === size ? "@[650px]:grid-cols-4" : "@[465px]:grid-cols-4", "-mt-5 w-fit mx-auto grid grid-cols-2 items-center justify-center gap-x-5")}>
          {ChatUtilitiesApi.LT.map(({
        name,
        badge,
        darkBadge
      }, r) => <div className={(0, ChatUtilitiesApi.joinClassNames)("medium" === size ? "w-[145px] @[420px]:w-[160px]" : "w-[120px]", 2 === r || 3 === r ? "medium" === size ? "-mt-8 @[650px]:mt-0" : "-mt-6 @[465px]:mt-0" : "", "flex justify-between items-center aspect-[572/506]")} key={r}>
              {[<img src={badge} className={includeDarkMode ? "dark:hidden block" : "block"} alt={s({
          id: "DmyGvx",
          values: {
            name
          }
        })} />, <img src={darkBadge} className={includeDarkMode ? "dark:block hidden" : "hidden"} alt={s({
          id: "DmyGvx",
          values: {
            name
          }
        })} />]}
            </div>)}
        </div>}
    </div>;
}
