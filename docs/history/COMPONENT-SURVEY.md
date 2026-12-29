# Component survey: repeated markup patterns

Scope: every `.jsx` file under `source/modules` (about 1,500 files), not only the files named in the request.
Counts come from `node scripts/survey.mjs <modules dir>` and from plain greps on the regenerated tree, so they can be repeated on any regeneration.

## The rule that governed every merge

This rule held up to regeneration `ax`. After that the owner allowed classes to change order, so later merges keep the same set of classes but not always their order; see the last section.

The rendered `class` string stays **byte for byte identical** to the original, including token order.
A component option is used only where its tokens sit next to each other in that option's own order.
`components/ui/ordered.js` joins props in the order the call site passes them, so the order is kept by the call site and not by the component.
Each merge is checked at generation time: the class string the component would render must equal the original, otherwise the element stays as written.
Nothing is reordered to make a pattern fit. Where a pattern does not fit without reordering, it stays inline and is listed below.

## What was merged

| Pattern | Component | Variants (props) | Notes |
| --- | --- | --- | --- |
| Responsive container and grid, such as the `@container w-full` plus `grid grid-cols-1 @[1000px]:grid-cols-2 gap-6` in `ModelSettingsDialog` and the `grid grid-cols-1 gap-3 @[600px]:grid-cols-3 @[600px]:gap-4` in `Memories` | `Stack` | container query, columns per breakpoint, gap per breakpoint | One component, different parameters. Same markup and class order as before. |
| Flex rows and columns, wrappers, spacing, borders, sizing, positioning, overflow | `Stack` | about 70 option groups (direction, align, justify, gap, padding, margin, radius, border, size, overflow, position and more) | Covers about 1,400 elements. |
| Text styles: size, weight, colour, alignment, truncation, margins, padding, gap | `Text` | about 40 option groups | Covers about 725 elements. |
| Form label | `FieldLabel` | fixed, no-shrink and others | 65 uses. |
| Buttons and links | `Button`, `TextLink` | variant, size | Only where the option tokens are contiguous in order (see "Stays inline"). |
| SVG icon wrapper (`xmlns`, `viewBox`, size, fill) | `SvgIcon` | size, viewBox, fill, `as`, extra props | 250 svg elements now share one component. |
| Stroked icon path (`stroke-linecap`, `stroke-linejoin`, `stroke-width`) | `StrokePath` | `d`, `strokeWidth`, `stroke` | 205 paths now share one component. |
| Same tag and same class string used 2 or more times (class-only shared components) | 150 shared components in `components/common`, hand-named from class evidence | none: each call keeps its own `data-element-id`, `onClick`, children, other props | New in this pass. Examples: `GreenStatusDot`, `SkeletonBar`, `DividedTableBody`, `RedFieldError`. A shape used once stays plain. |

Naming: every shared component name is in `scripts/components.json` and was chosen from the classes it carries (colour, role, size). No name is a guess about product intent.

## Before and after (intrinsic elements and class names, `modules` tree)

| Measure | Before this pass (ak) | After (ap) |
| --- | --- | --- |
| Plain intrinsic elements (div, span, button, svg, path, ...) | 6,720 | 5,266 |
| Elements with a static `className` string | 2,567 | 1,438 |
| Elements with a dynamic `className` | 1,120 | 915 |
| Elements with a spread of props | 35 | 162 (see note) |
| `SvgIcon` elements | 0 | 250 |
| `StrokePath` elements | 0 | 205 |

Note on spreads: the class-only shared components forward `{...props}` to their one element, so the call sites no longer hold the class and the spread is counted inside the small files in `components/common`. This is a real change in where spreads live, not new dynamic behaviour.

## Stays inline, and why (documented deviations)

1. **Button, Field and TextLink with interleaved option tokens.** About 365 plain `button` elements with a static class remain. Their option tokens are not in a contiguous run in the option's own order. Using the component would need a reorder, which the order rule forbids. Class: intentional deviation (fewer conversions in exchange for identical class order).
2. **Dynamic `className`** (915 elements): template literals (44), `joinClassNames(...)` calls (about 540 across 206 files) and conditional expressions. The static part is not extracted because it is mixed with the condition and the order must follow the runtime result. Hand-review list below.
3. **Spread elements** that keep their own `className` next to a spread: order depends on the spread's runtime value.
4. **Plain `svg` (16) and plain `path` (266)** with `fill="currentColor"` or other shapes: not enough repeats for a shared piece. The icon function signatures were not changed.
5. **One-off shapes.** A tag plus class string used once is not turned into a component. Single-token utilities, tiny margin-only classes and `jsx-...` styled-jsx classes are never named.
6. **Two-use shapes not named.** Of the 141 two-use shapes found, 48 were named (those where the classes give a clear role). The other 93 stay plain and are unresolved, not guessed. Add them to `scripts/components.json` with a name to merge them on the next regeneration.

## Hand-review list (candidates for a manual pass)

Files with the most dynamic `className` values (open these first):

- `PluginsParts/PluginEditorViews/PluginsEditorModeTab.jsx` (20)
- `ChatPageParts/WorkspaceTabSkeletonView.jsx` (20)
- `account/AccountSecuritySectionViews/AccountSecuritySection.jsx` (19)
- `PluginsParts/PluginsOauthDocsLinkView.jsx` (18)
- `PluginsParts/PluginsActionVariablesDocsLinkView.jsx` (17)
- `PluginsParts/PluginFunctions.jsx` (17)
- `ChatPageParts/SidebarChatItemViews/ChatItemSelectPanel.jsx` (17)
- `ModelsParts/CustomModelEditorViews/ModelApiOptions.jsx` (16)
- `agents/DynamicContextEndpointEditorParts/EndpointList.jsx` (15)
- `chat/ChatFilesPanelParts/ChatFileActions.jsx` (14)

What a reviewer should look for: a `joinClassNames("fixed part", cond && "x")` where the fixed part is a known shared shape (can move into a component with an `active` or `selected` prop), tab and toggle buttons that share two states, and skeleton blocks that repeat in the same file.

## Outcome by status

- **Matched (checked by a command):** rendered class strings for every converted element (generation-time guard plus unit tests that render before and after), build, parity (49 33 296 and landing controls), audit (0 issues), orphans (0), startup test.
- **Not matched (known gaps):** the deviations above. No claim that every repeated pattern is merged.
- **Unverified:** visual identity in a real browser for every screen. Parity covers the landing screen and the logged-out flows only; the licensed app screens are not rendered here.

## Repeated shapes left after regeneration au

Measured on the regeneration `au` module tree (397 files, 4497 intrinsic elements, 120 shared components, 94 layouts, 318 elements with dynamic class names, 227 spread elements skipped, 44 render helpers converted to components at 47 call sites). A scan of every JSX element two levels deep, with class tokens sorted, found 47 multi-element shapes used at least 3 times in at least 2 files. By kind:

- Plain wrappers around one translation (`span`, `option`, `div`, `p`, `label`, `button`, `li`, `b`, `a`, `h4` holding only `<Trans>`, no class): about 780 uses. Left as they are: a component would only rename the tag and hide which element is rendered.
- SVG groups (`g` holding `path` or `StrokePath` children): about 70 uses in icon files. Each icon has different path data, so a shared component would only take the paths as props. Left inline.
- Real candidates, not merged in this round (each would need two new regenerations and a parity pass):
  - a label above a helper line, `div > label > Trans` plus `Stack > Trans`: 8 uses in 3 files (ProfileSettings, PluginFunctions, ApiKeysEncryptCheckboxView);
  - a label with a translated name and a `Text` hint: 6 uses in 4 custom model inputs (CustomModelIdInput, CustomModelNameInput, CustomModelOpenrouterApiKeyInput and one more);
  - a field heading over a grey caption, `Stack > Trans` plus `GrayCaptionBlock > Trans`: 4 uses in 2 files (AgentIdentity, PromptEditor);
  - a span holding a small chevron icon: 4 uses in 2 files (CloudFilesSelectAllCheckbox, SharedLinks).

## Regeneration aw (promoted as ax): the four candidates merged, leftovers reversed

The four "real candidates" above are now merged by `scripts/shapes.mjs` (tests: `tests/shapes.test.mjs`). Each becomes a shared component in `components/common/`, and the generated markup and class strings are the same as before:

- `FieldHeading`: a label above a muted helper line, 9 uses;
- `RequiredLabel`: a translated name with a red required star, 5 uses;
- `CaptionedHeading`: a heading over a grey caption, 5 uses;
- `SortIndicator`: a span holding the small chevron, 4 uses.

Measured in regenerations `ax` and `ay`: 12 files changed.

Leftover bundler output, reversed by hand-checked passes:

- `scripts/jsx-runtime.mjs` (tests: `tests/jsx-runtime.test.mjs`):
  - 305 `<ReactJsxRuntime.Fragment>` tags without attributes become `<>`.
  - 16 direct `jsx()` and `jsxs()` calls become JSX elements.
  - When the element type is an expression (`active ? "button" : "div"`, an icon chosen at run time, an inline icon function), it is first stored in a capitalised constant just before the statement (`Tag`, `Icon`, `StandardIcon`). This happens only when every name it uses resolves the same there and is not reassigned. 6 types were stored this way.
  - The `react/jsx-runtime` import stays as a bare import so the load order is unchanged.
- `scripts/ns-calls.mjs` (tests: `tests/ns-calls.test.mjs`):
  - 99 calls of the form `(0, Package.member)(...)` on package namespaces (classnames, lodash helpers, next/dynamic, next/router, react, react-dom, crypto-js, md5 and others; the full list is in `TABLE`) become plain imports and calls.
  - 31 stale `loadableGenerated: { modules: [ids] }` options on `dynamic()` calls are removed. They pointed at numeric module ids of the original bundle, and Next adds its own when it builds.

Still open (not merged, listed for a manual pass):

- the same `(0, Module.member)(...)` form on the project's own modules (for example `SiteLocaleAndPathUtilities.getLocalizedPath`, `LinguiReact.z`, `ChatStorage*`). These default exports are object literals whose members are not exported one by one, so rewriting them needs export changes across modules, and some members are `function`s that may use `this`. Not done.
- a share panel with a heading and two labelled fields, `div > Stack > Trans` plus two `Stack > Stack, Field`: 2 uses (CloudShare, PublicShareLinkPanel);
- `div > label > Trans` plus `input`: 2 uses;
- `div > Stack > Stack` plus `Text` in TrainingExamples: 2 uses in one file;
- a yellow warning column with a triangle icon: 2 uses (CloudFiles, CloudSyncTabListView).

Each of these appears only twice, so a shared component would mostly move markup around. They are left inline.

## Regenerations `ba` to `be`: named components instead of option lists

`Text`, `Stack`, `Button`, `ContainerBox` and `LabeledCheckbox` are normal React components from this project, not bundler output. They were hard to read because each use listed its styling. Now:

- `components/ui/`: `ActionButton`, `Button`, `CenteredActions`, `CenteredRow`, `Column`, `ContainerBox`, `DialogHeading`, `ErrorMessage`, `ErrorNotice`, `Field`, `FieldLabel`, `FormLabel`, `FormTitle`, `GlassMenuButton`, `Heading`, `HighlightedText`, `IconButton`, `InlineLink`, `InlineRow`, `LinkButton`, `MenuItemButton`, `MutedText`, `NeutralButton`, `Panel`, `Paragraph`, `PillButton`, `RangeSlider`, `ResponsiveGrid`, `Row`, `ScreenReaderText`, `SelectField`, `SplitRow`, `Stack`, `StrokePath`, `SvgIcon`, `Text`, `TextAreaField`, `TextLink`, `TextLinkButton`, `WarningNotice`, `WrappingRow`.
- `components/blocks/`: `BackButton`, `CenteredTitle`, `CheckedItem`, `FeatureBlurb`, `FeatureItem`, `FieldCaption`, `FieldTitle`, `GradientDotBadge`, `HintedField`, `LabeledText`, `ListSectionToggle`, `MenuSectionToggle`, `ModelFieldLabel`, `ModelSectionHeading`, `NameFieldLabel`, `OrDivider`, `ParameterField`, `RangeEndLabels`, `ResultGroup`, `SettingsSectionSummary`, `StatPanel`, `TitledParagraph`, `TotalRow`, `WarningAlert`.

Uses of the bare primitives fell from 1066 to 505 (`Text`), 2299 to 1139 (`Stack`) and 399 to 187 (`Button`). The rest are one-off combinations, where a name would say less than the options do.

The earlier rule "nothing is reordered" was relaxed by the owner: class order may change when the look does not. The set of classes on an element is still checked to be the same.

## Tree `bg`: class lists become props

`scripts/looks.mjs` (names in `scripts/looks-table.mjs`) changed 429 files.

| Outside `components/ui` | `bf` | `bg` |
|---|---|---|
| Elements with 5 or more classes | 1468 | 605 |

2518 elements with 1 to 4 classes remain in `bg`.

New in `components/ui/`: `Anchor`, `Box`, `CodeText`, `ComboboxField`, `DialogTitleText`, `Dropdown`, `GrowingTextArea`, `Label`, `List`, `MenuPanel`, `MenuTrigger`, `OptionList`, `OptionRow`, `PopTransition`, `PopoverCard`, `PopoverTrigger`, `Preformatted`, `SummaryLine`, `TableCell`, `TableHeader`.

Left as they are: one-off layouts in `LandingPage`, `LicensePricing`, `PricingPlanItem`, `SidebarBeginningPart`, `OnboardingChecklist` and `ConnectorDialog`, and most icon sizes.
