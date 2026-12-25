import { ArrowUpRightIcon } from "../ChatPage.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Anchor } from "../components/ui/Anchor.jsx";
export const PageFooterLink = ({
  name,
  data,
  i18n,
  localizeHref,
  rememberPageLocale,
}) => {
  const mapped = data.map((item) => {
    const link = item.link;
    if (link?.startsWith("/"))
      return {
        ...item,
        newTab: item.newTab || false,
      };
    let isExternal = true;
    try {
      if (link) {
        const uRL = new URL(link);
        isExternal = uRL.hostname !== "typingmind.com";
      }
    } catch (error) {
      isExternal = true;
    }
    return {
      ...item,
      newTab: item.newTab || isExternal,
    };
  });
  return (
    <Stack textAlign="start" space="2">
      <Paragraph weight="medium" scale="xs" tone="grayFaint" uppercase>
        {name}
      </Paragraph>
      <ul>
        {mapped.map((link, index) => (
          <li key={index}>
            <Anchor
              data-element-id="page-footer-link"
              data-element-key={link.link}
              target={link.newTab ? "_blank" : ""}
              tone="white"
              scale="sm"
              block
              py="1"
              position="relative"
              fullWidth
              transition="all"
              fullHeight
              hoverTone="accentPlain"
              group
              href={
                link.newTab
                  ? localizeHref(link.link) + "/?ref=typingmind"
                  : localizeHref(link.link)
              }
              onClick={link.link === "/" ? rememberPageLocale : undefined}
            >
              {(({ i18n, item }) => {
                const footerNameMsg = item.footerName
                  ? item.footerNameMsg
                  : item.nameMsg;
                return footerNameMsg
                  ? i18n._(footerNameMsg)
                  : item.footerName || item.name;
              })({
                i18n,
                item: link,
              })}
              {link.newTab ? (
                <ArrowUpRightIcon className="absolute inset-y-0 mt-2 end-2.5 opacity-0 group-hover:opacity-100 h-4 w-4" />
              ) : null}
            </Anchor>
          </li>
        ))}
      </ul>
    </Stack>
  );
};
