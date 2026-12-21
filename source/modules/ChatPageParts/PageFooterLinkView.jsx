import { ArrowUpRightIcon } from "../ChatPage.jsx";
import { PageFooterLink } from "../components/links/PageFooterLink.jsx";
export const PageFooterLinkView = ({
  name,
  data,
  i18n,
  localizeHref,
  rememberPageLocale,
}) => {
  let mapped = data.map((item) => {
    let link2 = item.link;
    if (link2?.startsWith("/"))
      return {
        ...item,
        newTab: item.newTab || !1,
      };
    let isMissing = !0;
    try {
      if (link2) {
        let uRL = new URL(link2);
        isMissing = "typingmind.com" !== uRL.hostname;
      }
    } catch (error) {
      isMissing = !0;
    }
    return {
      ...item,
      newTab: item.newTab || isMissing,
    };
  });
  return (
    <div className="text-start space-y-2">
      <p className="font-medium text-xs uppercase text-gray-400">{name}</p>
      <ul>
        {mapped.map((item2, index) => (
          <li key={index}>
            <PageFooterLink
              data-element-key={item2.link}
              target={item2.newTab ? "_blank" : ""}
              href={
                item2.newTab
                  ? localizeHref(item2.link) + "/?ref=typingmind"
                  : localizeHref(item2.link)
              }
              onClick={"/" === item2.link ? rememberPageLocale : void 0}
            >
              {(({ i18n: i18n2, item }) => {
                let footerNameMsg = item.footerName
                  ? item.footerNameMsg
                  : item.nameMsg;
                return footerNameMsg
                  ? i18n2._(footerNameMsg)
                  : item.footerName || item.name;
              })({
                i18n,
                item: item2,
              })}
              {item2.newTab ? (
                <ArrowUpRightIcon className="absolute inset-y-0 mt-2 end-2.5 opacity-0 group-hover:opacity-100 h-4 w-4" />
              ) : null}
            </PageFooterLink>
          </li>
        ))}
      </ul>
    </div>
  );
};
