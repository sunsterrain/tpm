import { Anchor } from "../components/ui/Anchor.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SpriteImage } from "../i18n/SiteLocaleHook.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";

export function FooterCallToAction(props) {
  return <Stack maxWidth="5xl" px="4" pxSm="6" mx="auto" {...props} />;
}

export function ResponsiveGridSection(props) {
  return (
    <Stack
      overflow="hidden"
      position="relative"
      className="bg-neutral-900"
      padding="6"
      paddingSm="16"
      rounded="3xl"
      {...props}
    />
  );
}

export function MarketingFooterHeading(props) {
  return (
    <h2
      className="md:text-start text-4xl sm:text-5xl tracking-tight font-medium text-white"
      {...props}
    />
  );
}

export function PageFooterNewsletterEmailInput(props) {
  return (
    <input
      className="w-full sm:flex-1 sm:min-w-0 placeholder:text-sm block rounded-lg bg-neutral-800 text-white px-3.5 py-2 shadow-sm border border-slate-600 placeholder:text-slate-300 focus:outline-blue-600 focus:outline-offset-0 focus:border-transparent focus:ring-0 sm:leading-6"
      {...props}
    />
  );
}

export function PageFooterNewsletterSubmitButton(props) {
  return (
    <Button
      rounded="md"
      weight="semibold"
      fullWidth
      scale="sm"
      wrap="nowrap"
      border
      outlineOffset
      ring
      tone="slateStrong"
      line="transparent"
      fill="slateFaint"
      outlineColor="white"
      outlineWidth="2"
      py="2.5"
      className="sm:w-fit px-3.5 hover:bg-slate-200 active:bg-slate-300"
      {...props}
    />
  );
}

export function FooterDecoration(props) {
  return (
    <Box
      position="absolute"
      insetTo="top"
      className="-end-10 md:-top-10"
      {...props}
    />
  );
}

export function MarketingFooterFrame(props) {
  return (
    <footer
      className="bg-neutral-900 text-white pt-10 pb-10 sm:pt-20"
      {...props}
    />
  );
}

export function MarketingFooterContent(props) {
  return (
    <Stack maxWidth="7xl" mx="auto" px="4" pxSm="6" space="12" {...props} />
  );
}

export function FooterWordmark(props) {
  return (
    <Row
      cursor="default"
      gap="2"
      px="2"
      py="1.5"
      textSize="xl"
      weight="semibold"
      rounded="xl"
      {...props}
    />
  );
}

export function FooterLogoFrame(props) {
  return <Stack box="10" noShrink rounded="xl" overflow="hidden" {...props} />;
}

export function PageFooterSocialLink(props) {
  return (
    <Anchor
      tone="grayFaint"
      block
      transition="all"
      hoverTone="accentPlain"
      className="p-2"
      {...props}
    />
  );
}

export function FooterBadgeSprite(props) {
  return (
    <SpriteImage
      className="block h-14 w-14 aspect-square shrink-0"
      {...props}
    />
  );
}

export function FooterLinkGrid(props) {
  return (
    <Box
      gap="4"
      columnsLg="4"
      columnsSm="2"
      className="col-span-3 xl:col-span-4 columns-2 sm:grid"
      {...props}
    />
  );
}

export function CopyrightAllRigColumn(props) {
  return (
    <Column
      borderTop
      className="border-gray-700"
      pt="8"
      gap="2"
      extraClassName="md:flex-row"
      justify="between"
      align="center"
      {...props}
    />
  );
}

export function FooterStatusDot(props) {
  return (
    <Text
      position="relative"
      layout="inlineFlex"
      rounded="full"
      box="2"
      fill="green"
      {...props}
    />
  );
}
