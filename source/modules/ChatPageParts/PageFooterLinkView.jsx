import { ArrowUpRightIcon } from "../ChatPage.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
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
    <Stack textAlign="start" space="2">
      <Text
        as="p"
        weight="medium"
        scale="xs"
        className="uppercase text-gray-400"
      >
        {name}
      </Text>
      <ul>
        {mapped.map((item2, index) => (
          <li key={index}>
            <a
              data-element-id="page-footer-link"
              data-element-key={item2.link}
              target={item2.newTab ? "_blank" : ""}
              className="text-sm relative group py-1 block h-full w-full text-white hover:text-blue-500 transition-all"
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
            </a>
          </li>
        ))}
      </ul>
    </Stack>
  );
};
