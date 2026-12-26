import { Stack } from "../../shared/ui/Stack.jsx";
import {
  FooterLinkArrow,
  FooterLinkCaption,
  PageFooter,
} from "./PageFooterLinkElements.jsx";

function getFooterItemName({ i18n, item }) {
  const footerNameMsg = item.footerName ? item.footerNameMsg : item.nameMsg;
  return footerNameMsg ? i18n._(footerNameMsg) : item.footerName || item.name;
}

export const PageFooterLink = ({
  name,
  data,
  i18n,
  localizeHref,
  rememberPageLocale,
}) => {
  const links = data.map((item) => {
    const link = item.link;
    if (link?.startsWith("/"))
      return {
        ...item,
        newTab: item.newTab || false,
      };
    let isExternal = true;
    try {
      if (link) {
        const parsedURL = new URL(link);
        isExternal = parsedURL.hostname !== "typingmind.com";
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
      <FooterLinkCaption>{name}</FooterLinkCaption>
      <ul>
        {links.map((link, index) => (
          <li key={index}>
            <PageFooter
              data-element-id="page-footer-link"
              data-element-key={link.link}
              target={link.newTab ? "_blank" : ""}
              href={
                link.newTab
                  ? localizeHref(link.link) + "/?ref=typingmind"
                  : localizeHref(link.link)
              }
              onClick={link.link === "/" ? rememberPageLocale : undefined}
            >
              {getFooterItemName({
                i18n,
                item: link,
              })}
              {link.newTab ? <FooterLinkArrow /> : null}
            </PageFooter>
          </li>
        ))}
      </ul>
    </Stack>
  );
};
