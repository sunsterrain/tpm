import { ordered } from "./ordered.js";
const SURFACE = {
  panel: "bg-slate-50 dark:bg-white/10 p-4 rounded-xl",
};
const LAYOUT = {
  column: "flex flex-col",
  grid: "grid",
  inline: "inline-flex",
  row: "flex",
  wrap: "flex flex-wrap",
};
const ALIGN = {
  center: "items-center",
  end: "items-end",
  start: "items-start",
  stretch: "items-stretch",
};
const JUSTIFY = {
  between: "justify-between",
  center: "justify-center",
  end: "justify-end",
  start: "justify-start",
};
const GAP = {
  0: "gap-0",
  0.5: "gap-0.5",
  1: "gap-1",
  1.5: "gap-1.5",
  10: "gap-10",
  2: "gap-2",
  2.5: "gap-2.5",
  3: "gap-3",
  4: "gap-4",
  5: "gap-5",
  6: "gap-6",
  8: "gap-8",
  px: "gap-px",
};
const SPACE = {
  0.5: "space-y-0.5",
  1: "space-y-1",
  1.5: "space-y-1.5",
  10: "space-y-10",
  12: "space-y-12",
  2: "space-y-2",
  3: "space-y-3",
  4: "space-y-4",
  5: "space-y-5",
  6: "space-y-6",
  8: "space-y-8",
};
const POSITION = {
  absolute: "absolute",
  relative: "relative",
};
const PADDING = {
  0: "p-0",
  0.5: "p-0.5",
  1: "p-1",
  1.5: "p-1.5",
  2: "p-2",
  2.5: "p-2.5",
  3: "p-3",
  4: "p-4",
  6: "p-6",
  8: "p-8",
};
const ROUNDED = {
  "2xl": "rounded-2xl",
  "3xl": "rounded-3xl",
  full: "rounded-full",
  lg: "rounded-lg",
  md: "rounded-md",
  sm: "rounded-sm",
  xl: "rounded-xl",
};
const TEXT_SIZE = {
  base: "text-base",
  lg: "text-lg",
  sm: "text-sm",
  xl: "text-xl",
  xs: "text-xs",
};
const TEXT_ALIGN = {
  center: "text-center",
  end: "text-end",
  start: "text-start",
};
const WEIGHT = {
  bold: "font-bold",
  medium: "font-medium",
  normal: "font-normal",
  semibold: "font-semibold",
};
const COLUMNS_AT1000 = {
  2: "@[1000px]:grid-cols-2",
  3: "@[1000px]:grid-cols-3",
};
const COLUMNS_AT1500 = {
  4: "@[1500px]:grid-cols-4",
};
const COLUMNS_AT288 = {
  2: "@[288px]:grid-cols-2",
};
const GAP_AT380 = {
  4: "@[380px]:gap-4",
};
const GAP_AT400 = {
  2: "@[400px]:gap-2",
};
const COLUMNS_AT512 = {
  3: "@[512px]:grid-cols-3",
};
const COLUMNS_AT540 = {
  5: "@[540px]:grid-cols-5",
};
const COLUMNS_AT550 = {
  3: "@[550px]:grid-cols-3",
};
const GAP_AT600 = {
  4: "@[600px]:gap-4",
};
const COLUMNS_AT600 = {
  3: "@[600px]:grid-cols-3",
};
const PADDING_AT600 = {
  5: "@[600px]:p-5",
};
const SPACE_AT600 = {
  4: "@[600px]:space-y-4",
  8: "@[600px]:space-y-8",
};
const COLUMNS_AT700 = {
  2: "@[700px]:grid-cols-2",
};
const COLUMNS_AT750 = {
  2: "@[750px]:grid-cols-2",
};
const PX_AT750 = {
  2: "@[750px]:px-2",
};
const COLUMNS_AT860 = {
  2: "@[860px]:grid-cols-2",
};
const MT_AT860 = {
  16: "@[860px]:mt-16",
};
const GAP_X = {
  0: "gap-x-0",
  0.5: "gap-x-0.5",
  1: "gap-x-1",
  1.5: "gap-x-1.5",
  10: "gap-x-10",
  2: "gap-x-2",
  3: "gap-x-3",
  4: "gap-x-4",
  5: "gap-x-5",
  6: "gap-x-6",
};
const GAP_Y = {
  1: "gap-y-1",
  1.5: "gap-y-1.5",
  2: "gap-y-2",
  3: "gap-y-3",
  4: "gap-y-4",
  6: "gap-y-6",
};
const COLUMNS = {
  1: "grid-cols-1",
  12: "grid-cols-12",
  2: "grid-cols-2",
  3: "grid-cols-3",
  6: "grid-cols-6",
};
const GAP_LG = {
  1: "lg:gap-1",
  4: "lg:gap-4",
  6: "lg:gap-6",
};
const COLUMNS_LG = {
  2: "lg:grid-cols-2",
  4: "lg:grid-cols-4",
};
const PX_LG = {
  8: "lg:px-8",
};
const PY_LG = {
  4: "lg:py-4",
};
const options = {
  0.5: "mb-0.5",
  1: "mb-1",
  1.5: "mb-1.5",
  10: "mb-10",
  2: "mb-2",
  20: "mb-20",
  3: "mb-3",
  4: "mb-4",
  5: "mb-5",
  6: "mb-6",
  8: "mb-8",
};
const GAP_MD = {
  10: "md:gap-10",
};
const GAP_X_MD = {
  2: "md:gap-x-2",
  4: "md:gap-x-4",
};
const COLUMNS_MD = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-4",
  5: "md:grid-cols-5",
};
const MT_MD = {
  0: "md:mt-0",
};
const PADDING_MD = {
  2.5: "md:p-2.5",
};
const PX_MD = {
  10: "md:px-10",
  8: "md:px-8",
};
const PY_MD = {
  10: "md:py-10",
};
const SPACE_MD = {
  12: "md:space-y-12",
};
const options2 = {
  0.5: "mt-0.5",
  1: "mt-1",
  1.5: "mt-1.5",
  10: "mt-10",
  12: "mt-12",
  14: "mt-14",
  2: "mt-2",
  20: "mt-20",
  24: "mt-24",
  3: "mt-3",
  4: "mt-4",
  5: "mt-5",
  6: "mt-6",
  8: "mt-8",
};
const options3 = {
  0: "mx-0",
  2: "mx-2",
  3: "mx-3",
  4: "mx-4",
  auto: "mx-auto",
};
const options4 = {
  1: "my-1",
  10: "my-10",
  2: "my-2",
  3: "my-3",
  4: "my-4",
  5: "my-5",
  8: "my-8",
};
const options5 = {
  0.5: "pb-0.5",
  1: "pb-1",
  1.5: "pb-1.5",
  10: "pb-10",
  12: "pb-12",
  2: "pb-2",
  20: "pb-20",
  24: "pb-24",
  3: "pb-3",
  4: "pb-4",
  5: "pb-5",
  6: "pb-6",
  8: "pb-8",
};
const options6 = {
  0.5: "pt-0.5",
  1: "pt-1",
  10: "pt-10",
  16: "pt-16",
  2: "pt-2",
  2.5: "pt-2.5",
  28: "pt-28",
  3: "pt-3",
  3.5: "pt-3.5",
  4: "pt-4",
  5: "pt-5",
  6: "pt-6",
  8: "pt-8",
};
const options7 = {
  0.5: "px-0.5",
  1: "px-1",
  1.5: "px-1.5",
  10: "px-10",
  2: "px-2",
  2.5: "px-2.5",
  3: "px-3",
  3.5: "px-3.5",
  4: "px-4",
  5: "px-5",
  6: "px-6",
};
const options8 = {
  0.5: "py-0.5",
  1: "py-1",
  1.5: "py-1.5",
  10: "py-10",
  14: "py-14",
  16: "py-16",
  2: "py-2",
  2.5: "py-2.5",
  3: "py-3",
  32: "py-32",
  4: "py-4",
  6: "py-6",
  8: "py-8",
};
const GAP_SM = {
  1: "sm:gap-1",
  16: "sm:gap-16",
  2: "sm:gap-2",
  3: "sm:gap-3",
  4: "sm:gap-4",
  5: "sm:gap-5",
  6: "sm:gap-6",
  8: "sm:gap-8",
};
const GAP_X_SM = {
  0.5: "sm:gap-x-0.5",
  2: "sm:gap-x-2",
  2.5: "sm:gap-x-2.5",
};
const GAP_Y_SM = {
  10: "sm:gap-y-10",
  3: "sm:gap-y-3",
};
const COLUMNS_SM = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-4",
};
const MB_SM = {
  12: "sm:mb-12",
  6: "sm:mb-6",
};
const MT_SM = {
  0: "sm:mt-0",
  10: "sm:mt-10",
  16: "sm:mt-16",
  2: "sm:mt-2",
  24: "sm:mt-24",
  6: "sm:mt-6",
};
const PADDING_SM = {
  0: "sm:p-0",
  10: "sm:p-10",
  16: "sm:p-16",
  2: "sm:p-2",
  4: "sm:p-4",
  5: "sm:p-5",
  6: "sm:p-6",
  8: "sm:p-8",
};
const PX_SM = {
  4: "sm:px-4",
  6: "sm:px-6",
  8: "sm:px-8",
};
const PY_SM = {
  10: "sm:py-10",
  16: "sm:py-16",
  20: "sm:py-20",
};
const SPACE_SM = {
  16: "sm:space-y-16",
  2: "sm:space-y-2",
  6: "sm:space-y-6",
  7: "sm:space-y-7",
};
const SPACE_X = {
  1: "space-x-1",
  2: "space-x-2",
  3: "space-x-3",
  4: "space-x-4",
};
const COLUMNS_XL = {
  3: "xl:grid-cols-3",
  5: "xl:grid-cols-5",
};
const COLUMNS_XS = {
  2: "xs:grid-cols-2",
};
const OVERFLOW = {
  auto: "overflow-auto",
  hidden: "overflow-hidden",
  xAuto: "overflow-x-auto",
  yAuto: "overflow-y-auto",
};
const CURSOR = {
  default: "cursor-default",
  pointer: "cursor-pointer",
};
const AXES = {
  surface: SURFACE,
  layout: LAYOUT,
  align: ALIGN,
  justify: JUSTIFY,
  gap: GAP,
  space: SPACE,
  fullWidth: "w-full",
  grow: "flex-1",
  noShrink: "shrink-0",
  minZero: "min-w-0",
  position: POSITION,
  padding: PADDING,
  rounded: ROUNDED,
  textSize: TEXT_SIZE,
  textAlign: TEXT_ALIGN,
  weight: WEIGHT,
  columnsAt1000: COLUMNS_AT1000,
  columnsAt1500: COLUMNS_AT1500,
  columnsAt288: COLUMNS_AT288,
  gapAt380: GAP_AT380,
  gapAt400: GAP_AT400,
  columnsAt512: COLUMNS_AT512,
  columnsAt540: COLUMNS_AT540,
  columnsAt550: COLUMNS_AT550,
  gapAt600: GAP_AT600,
  columnsAt600: COLUMNS_AT600,
  paddingAt600: PADDING_AT600,
  spaceAt600: SPACE_AT600,
  columnsAt700: COLUMNS_AT700,
  columnsAt750: COLUMNS_AT750,
  pxAt750: PX_AT750,
  columnsAt860: COLUMNS_AT860,
  mtAt860: MT_AT860,
  gapX: GAP_X,
  gapY: GAP_Y,
  columns: COLUMNS,
  gapLg: GAP_LG,
  columnsLg: COLUMNS_LG,
  pxLg: PX_LG,
  pyLg: PY_LG,
  mb: options,
  gapMd: GAP_MD,
  gapXMd: GAP_X_MD,
  columnsMd: COLUMNS_MD,
  mtMd: MT_MD,
  paddingMd: PADDING_MD,
  pxMd: PX_MD,
  pyMd: PY_MD,
  spaceMd: SPACE_MD,
  mt: options2,
  mx: options3,
  my: options4,
  pb: options5,
  pt: options6,
  px: options7,
  py: options8,
  gapSm: GAP_SM,
  gapXSm: GAP_X_SM,
  gapYSm: GAP_Y_SM,
  columnsSm: COLUMNS_SM,
  mbSm: MB_SM,
  mtSm: MT_SM,
  paddingSm: PADDING_SM,
  pxSm: PX_SM,
  pySm: PY_SM,
  spaceSm: SPACE_SM,
  spaceX: SPACE_X,
  columnsXl: COLUMNS_XL,
  columnsXs: COLUMNS_XS,
  container: "@container",
  overflow: OVERFLOW,
  bordered: "border",
  borderTop: "border-t",
  borderBottom: "border-b",
  fullHeight: "h-full",
  minHeightZero: "min-h-0",
  shrinkNone: "flex-shrink-0",
  wrapItems: "flex-wrap",
  truncate: "truncate",
  antialiased: "antialiased",
  squareAspect: "aspect-square",
  fitWidth: "w-fit",
  hidden: "hidden",
  group: "group",
  scrollbar: "custom-scrollbar",
  cursor: CURSOR,
  responsiveRow: "sm:flex-row",
};
export function Stack({ as: Tag = "div", ...props }) {
  const { className, rest } = ordered(props, AXES);
  return <Tag className={className} {...rest} />;
}
