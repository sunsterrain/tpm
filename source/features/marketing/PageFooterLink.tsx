import type { ComponentProps, MouseEvent } from "react";

import { ArrowUpRightCurvedIcon } from "../../shared/icons/ArrowUpRightCurvedIcon.tsx";

import type { I18n } from "@lingui/core";

function PageFooter(props: ComponentProps<"a">) {
  return (
    <a
      className="text-white text-sm block py-1 relative w-full transition-all h-full hover:text-blue-500 group"
      {...props}
    />
  );
}

function getFooterItemName({ i18n, item }: { i18n: I18n; item: any }) {
  const footerNameMsg = item.footerName ? item.footerNameMsg : item.nameMsg;
  return footerNameMsg ? i18n._(footerNameMsg) : item.footerName || item.name;
}

interface PageFooterLinkProps {
  name: string;
  data: any[];
  i18n: I18n;
  localizeHref: (text: string) => any;
  rememberPageLocale: (event: MouseEvent<any>) => void;
}

export const PageFooterLink = ({
  name,
  data,
  i18n,
  localizeHref,
  rememberPageLocale,
}: PageFooterLinkProps) => {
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
    <div className="text-start space-y-2">
      <p className="font-medium text-xs text-gray-400 uppercase">{name}</p>
      <ul>
        {links.map((link, index) => (
          <li key={index}>
            <PageFooter
              data-element-id="page-footer-link"
              data-element-key={link.link}
              target={link.newTab ? "_blank" : ""}
              href={
                link.newTab ? localizeHref(link.link) + "/?ref=typingmind" : localizeHref(link.link)
              }
              onClick={link.link === "/" ? rememberPageLocale : undefined}
            >
              {getFooterItemName({
                i18n,
                item: link,
              })}
              {link.newTab ? (
                <ArrowUpRightCurvedIcon className="absolute inset-y-0 mt-2 end-2.5 opacity-0 group-hover:opacity-100 h-4 w-4" />
              ) : null}
            </PageFooter>
          </li>
        ))}
      </ul>
    </div>
  );
};
