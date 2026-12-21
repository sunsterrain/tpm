import { ArrowUpRightIcon } from "../ChatPage.jsx";
export const PageFooterLinkView = ({
  name,
  data,
  i18n,
  localizeHref,
  rememberPageLocale,
}) => {
  let i = data.map((e) => {
    let link2 = e.link;
    if (link2?.startsWith("/"))
      return {
        ...e,
        newTab: e.newTab || !1,
      };
    let s = !0;
    try {
      if (link2) {
        let uRL = new URL(link2);
        s = "typingmind.com" !== uRL.hostname;
      }
    } catch (error) {
      s = !0;
    }
    return {
      ...e,
      newTab: e.newTab || s,
    };
  });
  return (
    <div className="text-start space-y-2">
      <p className="font-medium text-xs uppercase text-gray-400">{name}</p>
      <ul>
        {i.map((e, t) => (
          <li key={t}>
            <a
              data-element-id="page-footer-link"
              data-element-key={e.link}
              target={e.newTab ? "_blank" : ""}
              className="text-sm relative group py-1 block h-full w-full text-white hover:text-blue-500 transition-all"
              href={
                e.newTab
                  ? localizeHref(e.link) + "/?ref=typingmind"
                  : localizeHref(e.link)
              }
              onClick={"/" === e.link ? rememberPageLocale : void 0}
            >
              {(({ i18n: e, item }) => {
                let s = item.footerName ? item.footerNameMsg : item.nameMsg;
                return s ? e._(s) : item.footerName || item.name;
              })({
                i18n,
                item: e,
              })}
              {e.newTab ? (
                <ArrowUpRightIcon className="absolute inset-y-0 mt-2 end-2.5 opacity-0 group-hover:opacity-100 h-4 w-4" />
              ) : null}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};
