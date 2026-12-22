import { StarOutlineIcon } from "../icons/StarOutlineIcon.jsx";
import { StarFilledIcon } from "../icons/StarFilledIcon.jsx";
import { ChatbotIcon } from "../icons/ChatbotIcon.jsx";
import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import { GridIcon } from "../icons/GridIcon.jsx";
import { ListLayoutIcon } from "../icons/ListLayoutIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { TagIcon } from "../icons/TagIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { PromptLibraryEmptyCreateButtonView } from "../SettingsParts/PromptLibraryEmptyCreateButtonView.jsx";
import { PromptEditor } from "../SettingsParts/PromptEditor.jsx";
import { Trans } from "@lingui/react";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Menu, MenuButton, MenuItems } from "@headlessui/react";
import {
  TEMPLATE_VARIABLE_REGEX,
  MENTION_REGEX,
  HORIZONTAL_RULE_SPLIT_REGEX,
} from "../state/ApplicationConstants.jsx";
import { i18n as CoreI18n } from "@lingui/core";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import { toast } from "react-hot-toast";
import { ContainerBox } from "../components/ui/ContainerBox.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { BlueCheckbox } from "../components/common/BlueCheckbox.jsx";
import { Button } from "../components/ui/Button.jsx";
export function AddPromptButton({
  promptItem,
  show,
  em: em2,
  ef: ef2,
  eN: eN2,
  setShow,
  canUseCommunityPrompts,
  eu: eu2,
  v: value,
  eb: eb2,
  eh: eh2,
  ep: ep2,
  promptLibrarySortBy,
  setPromptLibrarySortBy,
  setPromptListLayout,
  promptListLayout,
  ex: ex2,
  user,
  er: er2,
  ev: ev2,
  setPromptItem,
  i18n,
  WidthHeightView2,
  WidthHeightView3,
  ek: ek2,
  ew: ew2,
  ej: ej2,
  eA: eA2,
  eM: eM2,
  eI: eI2,
  m: callback,
  scheduleSync,
  h: items,
  PromptStoreDialogView,
  ed: ed2,
  ey: ey2,
}) {
  return (
    <ContainerBox className="h-screen overflow-y-auto">
      {promptItem || show ? null : (
        <Stack padding="6" space="4" spaceSm="6">
          <Stack layout="column" gap="10" gapSm="4">
            <Stack
              layout="column"
              align="start"
              justify="between"
              gap="4"
              gapSm="2"
              responsiveRow
            >
              <Stack space="2" fullWidth>
                <Text as="h2" scale="xl3" weight="bold">
                  <Trans id="MqJtNb" />
                </Text>
                <Text as="p" tone="captionGray" scale="sm">
                  <Trans id="o0VDVK" />
                </Text>
              </Stack>
              {em2 && ef2.length !== 0 ? (
                <div className="block sm:hidden w-full sm:w-0">{eN2()}</div>
              ) : null}
              <Stack
                layout="row"
                align="end"
                justify="end"
                gap="2"
                fullWidth
                className="sm:w-fit"
              >
                <ThemedButton
                  data-element-id="add-prompt-button"
                  onClick={() => setShow(true)}
                  className="whitespace-nowrap sm:w-fit w-full"
                >
                  <span>
                    <Trans id="OawP82" />
                  </span>
                </ThemedButton>
                {canUseCommunityPrompts ? (
                  <ThemedButton
                    data-element-id="prompt-library-browse-button"
                    onClick={() => eu2(true)}
                    className="whitespace-nowrap sm:w-fit w-full"
                    theme="slate"
                  >
                    <Trans id="YYt3fR" />
                  </ThemedButton>
                ) : null}
              </Stack>
            </Stack>
            {em2 && ef2.length !== 0 ? (
              <Stack space="4" spaceSm="6">
                <Stack
                  layout="row"
                  className="sm:justify-normal"
                  justify="end"
                  align="center"
                  gap="2"
                  gapSm="4"
                  fullWidth
                >
                  <Stack className="sm:block" hidden fullWidth>
                    {eN2()}
                  </Stack>
                  <Stack
                    align="center"
                    justify="end"
                    gap="2"
                    gapSm="4"
                    className={joinClassNames(
                      "sm:justify-normal",
                      value ? "hidden sm:flex" : "flex",
                    )}
                  >
                    <Menu
                      as="div"
                      className="self-stretch relative inline-block text-start"
                    >
                      <MenuButton
                        data-element-id="prompt-library-tag-filter-button"
                        className="h-full flex items-center gap-1.5 truncate text-sm border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 dark:bg-zinc-800"
                      >
                        <TagIcon className="dark:text-gray-400 text-gray-600 h-4 w-4 shrink-0" />
                        <Text className="sm:hidden" block>
                          <Trans id="OYHzN1" />
                        </Text>
                        <Text hidden className="sm:block">
                          <Trans id="ym_yoX" />
                        </Text>
                        <ChevronDownIcon
                          className="ms-2 -me-1 h-3 w-3 sm:h-4 sm:w-4 shrink-0 dark:text-gray-400 text-gray-700"
                          aria-hidden="true"
                        />
                      </MenuButton>
                      <MenuItems
                        data-element-id="prompt-library-tag-filter-menu"
                        className="absolute start-0 z-20 mt-2 w-56 max-h-[300px] overflow-auto origin-top-left rounded-md bg-white dark:bg-zinc-800 dark:ring-gray-700 shadow-lg ring-1 ring-gray-200 focus:outline-none"
                      >
                        <Stack padding="1">
                          {eb2?.length > 0 ? (
                            eb2.map((item) => (
                              <Stack
                                data-element-id="prompt-library-tag-filter-menu-item"
                                data-element-key={item.id}
                                layout="row"
                                align="center"
                                px="3"
                                py="2"
                                textSize="sm"
                                className="dark:hover:bg-white/20 hover:bg-gray-100"
                                rounded="md"
                                extraClassName="transition-all"
                                onClick={() => {
                                  eh2((items2) =>
                                    items2.some((item2) => item2.id === item.id)
                                      ? items2.filter(
                                          (item2) => item2.id !== item.id,
                                        )
                                      : [...items2, item],
                                  );
                                }}
                                key={item.id}
                              >
                                <BlueCheckbox
                                  data-element-id="prompt-library-tag-filter-checkbox"
                                  data-element-key={item.id}
                                  type="checkbox"
                                  checked={ep2.some(
                                    (item2) => item2.id === item.id,
                                  )}
                                />
                                <span>{item.name}</span>
                              </Stack>
                            ))
                          ) : (
                            <Text
                              as="p"
                              py="2"
                              scale="sm"
                              tone="grayMuted"
                              layout="center"
                            >
                              <Trans id="JD9x0S" />
                            </Text>
                          )}
                        </Stack>
                      </MenuItems>
                    </Menu>
                    <select
                      data-element-id="sort-characters"
                      className="self-stretch flex w-fit rounded-lg py-2 ps-3 pe-7 sm:pe-8 border-gray-300 dark:border-gray-700 dark:bg-zinc-800 text-sm focus:ring-0 focus:border-gray-200 dark:focus:border-zinc-600"
                      value={promptLibrarySortBy}
                      onChange={(event) =>
                        setPromptLibrarySortBy(event.target.value)
                      }
                    >
                      <option value="title">
                        {"↓ "}
                        <Trans id="MHrjPM" />
                      </option>
                      <option value="lastUsedAt">
                        <Trans id="tKCBU0" />
                      </option>
                      <option value="createdAt">
                        <Trans id="JwWiPD" />
                      </option>
                    </select>
                    <div className="text-gray-500 hover:bg-gray-100 group hidden sm:flex sm:justify-center rounded-md transition-colors w-fit dark:hover:bg-zinc-700">
                      {[
                        {
                          id: "list",
                          icon: ListLayoutIcon,
                        },
                        {
                          id: "grid",
                          icon: GridIcon,
                        },
                      ].map((item) => (
                        <Button
                          data-element-id="prompt-library-layout-button"
                          data-element-key={item.id}
                          onClick={() => setPromptListLayout(item.id)}
                          rounded="md"
                          padding="slim"
                          border
                          className={joinClassNames(
                            "border-transparent h-full",
                            promptListLayout === item.id
                              ? "bg-gray-200 text-gray-800 group-hover:bg-gray-300 transition-colors dark:bg-zinc-700 dark:group-hover:bg-zinc-600 dark:text-gray-300"
                              : "",
                          )}
                          key={item.id}
                        >
                          <item.icon className="h-4 w-4 shrink-0" />
                        </Button>
                      ))}
                    </div>
                  </Stack>
                </Stack>
                {ep2?.length > 0 ? (
                  <Stack layout="row" align="center" gap="2">
                    {ep2.map((item) => (
                      <div
                        className="cursor-default inline-flex items-center gap-x-1.5 rounded-md px-2 py-1 text-xs font-medium text-gray-700 ring-1 ring-inset ring-gray-200 transition-all focus-visible:outline-gray-600 dark:text-gray-300 dark:ring-gray-600"
                        key={item.id}
                      >
                        <span>{item.name}</span>
                        <button
                          data-element-id="prompt-library-tag-filter-remove-button"
                          data-element-key={item.id}
                          onClick={() => {
                            eh2((items2) =>
                              items2.filter((item2) => item2.id !== item.id),
                            );
                          }}
                          className="z-10 relative transition-colors hover:text-black dark:hover:text-white"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </Stack>
                ) : null}
              </Stack>
            ) : null}
          </Stack>
          {ex2 && !user && (
            <Stack
              layout="row"
              align="center"
              justify="center"
              gap="2"
              className="text-red-500"
              rounded="lg"
              padding="4"
              extraClassName="bg-red-500/10"
              fullWidth
            >
              <WarningTriangleIcon className="w-5 h-5" />
              <Trans id="m1DS6L" />
            </Stack>
          )}
          {em2 ? (
            ef2.length === 0 ? (
              <Stack
                layout="row"
                align="center"
                justify="center"
                className="h-[70vh]"
              >
                <PromptLibraryEmptyCreateButtonView
                  canAddNew={true}
                  onAddClick={() => setShow(true)}
                  canBrowse={canUseCommunityPrompts}
                  onBrowseClick={() => eu2(true)}
                />
              </Stack>
            ) : er2(ev2, value).length === 0 ? (
              <div className="text-center text-gray-700 dark:text-gray-200 p-4 border border-dashed border-gray-300 dark:border-zinc-600 rounded-lg">
                <Trans
                  id="dk-V_P"
                  values={{
                    0: value || ep2.map((item) => item.name).join(", "),
                  }}
                />
              </div>
            ) : null
          ) : null}
          {promptItem ? null : (
            <div
              className={
                promptListLayout === "list"
                  ? "grid grid-cols-1 gap-4 auto-rows-fr"
                  : "grid @[640px]:grid-cols-2 @[1000px]:grid-cols-3 @[1400px]:grid-cols-4 grid-cols-1 gap-4 auto-rows-fr"
              }
            >
              {er2(
                [...(ev2 || [])].sort((left, right) =>
                  left.favoritedAt && !right.favoritedAt
                    ? -1
                    : !left.favoritedAt && right.favoritedAt
                      ? 1
                      : promptLibrarySortBy === "title"
                        ? left.title.localeCompare(right.title)
                        : promptLibrarySortBy === "createdAt"
                          ? new Date(right.createdAt) - new Date(left.createdAt)
                          : promptLibrarySortBy === "lastUsedAt"
                            ? new Date(right.lastUsedAt) -
                              new Date(left.lastUsedAt)
                            : 0,
                ),
                value,
              )
                .filter((item) => item?.prompt)
                .map((item) => {
                  var text;
                  let length,
                    { numVars, numAgents, numQueue } =
                      ((length = (
                        (text = item.prompt).match(TEMPLATE_VARIABLE_REGEX) ||
                        []
                      ).length),
                      {
                        numVars: length,
                        numAgents: (text.match(MENTION_REGEX) || []).length,
                        numQueue: (
                          text.match(HORIZONTAL_RULE_SPLIT_REGEX) || []
                        ).length,
                      });
                  return (
                    <Stack
                      data-element-id="prompt-library-prompt-item"
                      data-element-key={item.id}
                      layout="column"
                      justify="between"
                      gap="4"
                      fullWidth
                      padding="4"
                      rounded="xl"
                      bordered
                      fullHeight
                      group
                      className={joinClassNames(
                        "border-gray-200 dark:border-gray-600 hover:shadow-md transition-all",
                        item.isOrgPrompt ? "cursor-default" : "cursor-pointer",
                      )}
                      onClick={() => {
                        item.isOrgPrompt || setPromptItem(item);
                      }}
                      key={item.id}
                    >
                      <Stack layout="column" gap="3">
                        <Stack
                          layout="row"
                          align="center"
                          justify="between"
                          gap="4"
                        >
                          <Stack
                            layout="row"
                            gap="4"
                            minZero
                            className={joinClassNames(
                              promptListLayout === "list"
                                ? "sm:w-auto w-full sm:justify-start justify-between"
                                : "w-full justify-between",
                            )}
                          >
                            <Text
                              as="h3"
                              truncate
                              className="leading-5"
                              scale="lg"
                              weight="semibold"
                            >
                              {item.titleMsg
                                ? i18n._(item.titleMsg)
                                : item.title}
                            </Text>
                            {numVars > 0 || numAgents > 0 || numQueue > 0 ? (
                              <div
                                className={
                                  "sm:opacity-0 sm:w-0 group-hover:opacity-100 group-hover:w-auto group-[&[data-open=true]]:opacity-100 group-[&[data-open=true]]:w-auto text-gray-500 dark:text-gray-400 flex items-center gap-x-2 whitespace-nowrap justify-end"
                                }
                              >
                                {numVars > 0 ? (
                                  <Stack
                                    layout="row"
                                    align="center"
                                    textSize="xs"
                                    gapX="1"
                                  >
                                    <WidthHeightView2 className="w-3 h-3" />
                                    {numVars}{" "}
                                    {numVars === 1 ? (
                                      <Trans id="48CuDM" />
                                    ) : (
                                      <Trans id="_AB7hm" />
                                    )}
                                  </Stack>
                                ) : null}
                                {numAgents > 0 ? (
                                  <Stack
                                    layout="row"
                                    align="center"
                                    textSize="xs"
                                    gapX="1"
                                  >
                                    <ChatbotIcon className="w-3 h-3" />
                                    {numAgents}{" "}
                                    {numAgents === 1 ? (
                                      <Trans id="fcYF58" />
                                    ) : (
                                      <Trans id="ftfADk" />
                                    )}
                                  </Stack>
                                ) : null}
                                {numQueue > 0 ? (
                                  <Stack
                                    layout="row"
                                    align="center"
                                    textSize="xs"
                                    gapX="1"
                                  >
                                    <WidthHeightView3 className="w-3 h-3" />
                                    {numQueue} <Trans id="E3ezcL" />
                                  </Stack>
                                ) : null}
                              </div>
                            ) : null}
                          </Stack>
                          {promptListLayout === "list" ? (
                            <div
                              data-element-id="prompt-library-prompt-row-actions-panel"
                              data-element-key={item.id}
                              onClick={(event) => {
                                event.stopPropagation();
                              }}
                              className="sm:flex items-center hidden sm:w-auto w-0"
                            >
                              {ek2({
                                elementId: "prompt-library-favorite-button",
                                tooltipContent: item?.favoritedAt
                                  ? CoreI18n._({
                                      id: "oGlwk-",
                                    })
                                  : CoreI18n._({
                                      id: "6Ki4Pv",
                                    }),
                                iconClassName: item?.favoritedAt
                                  ? "!text-yellow-500 dark:group-hover:!text-yellow-500"
                                  : "",
                                icon: item.favoritedAt
                                  ? StarFilledIcon
                                  : StarOutlineIcon,
                                onClick: () => ew2(item),
                              })}
                              {item.isOrgPrompt ? null : (
                                <ReactJsxRuntime.Fragment>
                                  {ej2({
                                    prompt: item,
                                  })}
                                  {eA2({
                                    prompt: item,
                                  })}
                                  {eM2({
                                    prompt: item,
                                  })}
                                </ReactJsxRuntime.Fragment>
                              )}
                              <div className="ms-2">
                                {eI2({
                                  prompt: item,
                                })}
                              </div>
                            </div>
                          ) : null}
                        </Stack>
                        {item.description || item.tags?.length > 0 ? (
                          <Stack
                            layout="row"
                            align="center"
                            gap="4"
                            className={joinClassNames(
                              promptListLayout === "list"
                                ? ""
                                : "justify-between",
                            )}
                          >
                            {item.description ? (
                              <p
                                style={{
                                  overflowWrap: "anywhere",
                                }}
                                className="first-letter:capitalize text-sm text-gray-800 line-clamp-1 dark:text-gray-300"
                              >
                                {item.descriptionMsg
                                  ? i18n._(item.descriptionMsg)
                                  : item.description}
                              </p>
                            ) : null}
                            {item.tags?.length ? (
                              <Stack layout="row" align="center" gap="1">
                                {item.tags.slice(0, 3).map((item2) => (
                                  <button
                                    data-element-id="prompt-library-prompt-tag-button"
                                    data-element-key={item2.id}
                                    className="whitespace-normal sm:whitespace-nowrap inline-flex items-center gap-x-1.5 rounded-md px-2 py-1 text-xs font-medium text-gray-700 ring-1 ring-inset ring-gray-200 hover:bg-gray-50 transition-all focus-visible:outline-gray-600 dark:text-gray-300 dark:hover:bg-gray-600/30 dark:ring-gray-600"
                                    onClick={(event) => {
                                      event.stopPropagation();
                                      eh2([item2]);
                                    }}
                                    key={item2.id}
                                  >
                                    {item2.name}
                                  </button>
                                ))}
                                {item.tags.length > 3 && (
                                  <Text scale="xs" tone="grayMuted">
                                    +{item.tags.length - 3}
                                  </Text>
                                )}
                              </Stack>
                            ) : null}
                          </Stack>
                        ) : null}
                      </Stack>
                      <Stack
                        data-element-id="prompt-library-prompt-actions-panel"
                        data-element-key={item.id}
                        onClick={(event) => {
                          event.stopPropagation();
                        }}
                        align="center"
                        justify="between"
                        gap="4"
                        fullWidth
                        pt="3"
                        borderTop
                        className={joinClassNames(
                          "border-gray-100 dark:border-zinc-800",
                          promptListLayout === "list"
                            ? "sm:hidden flex"
                            : "flex",
                        )}
                      >
                        <Stack layout="row" align="center">
                          {ek2({
                            elementId: "prompt-library-favorite-button",
                            tooltipContent: item?.favoritedAt
                              ? CoreI18n._({
                                  id: "oGlwk-",
                                })
                              : CoreI18n._({
                                  id: "6Ki4Pv",
                                }),
                            iconClassName: item.favoritedAt
                              ? "!text-yellow-500 dark:group-hover:!text-yellow-500"
                              : "",
                            icon: item.favoritedAt
                              ? StarFilledIcon
                              : StarOutlineIcon,
                            onClick: () => ew2(item),
                          })}
                          {item.isOrgPrompt ? null : (
                            <Stack layout="row" align="center">
                              {ej2({
                                prompt: item,
                              })}
                              {eA2({
                                prompt: item,
                              })}
                              {eM2({
                                prompt: item,
                              })}
                            </Stack>
                          )}
                        </Stack>
                        {eI2({
                          prompt: item,
                        })}
                      </Stack>
                    </Stack>
                  );
                })}
            </div>
          )}
        </Stack>
      )}
      {promptItem || show ? (
        <PromptEditor
          promptItem={promptItem}
          onUpdate={(event) => {
            callback((items2) => {
              let index = items2.findIndex((item) => item.id === event.id);
              if (-1 === index) return items2;
              let items3 = [...items2];
              items3[index] = event;
              return items3;
            });
            setPromptItem(null);
            scheduleSync();
          }}
          show={show}
          setShow={setShow}
          onAdd={({ title, description, prompt, tags, favoritedAt }) => {
            callback([
              {
                id: "pr-" + uuidv4(),
                title,
                description,
                prompt,
                tags,
                createdAt: new Date(),
                lastUsedAt: new Date(),
                syncedAt: null,
                favoritedAt,
              },
              ...items,
            ]);
            setShow(false);
            scheduleSync();
          }}
          onCancel={() => {
            setShow(false);
            setPromptItem(null);
          }}
          tagSuggestions={eb2}
        />
      ) : null}
      {canUseCommunityPrompts ? (
        <PromptStoreDialogView
          open={ed2}
          setOpen={eu2}
          onSelected={(event) => {
            callback([
              ...(items || []),
              ...event
                .map((item) => ey2.find((item2) => item2.id === item))
                .filter(Boolean)
                .map((item) => ({
                  ...item,
                  id: "pr-" + uuidv4(),
                  lastUsedAt: new Date(),
                  syncedAt: null,
                  tags: item.tag
                    ? [
                        {
                          id: item.tag,
                          name: item.tag,
                        },
                      ]
                    : [],
                })),
            ]);
            scheduleSync();
            toast.success(
              CoreI18n._({
                id: "tywOcg",
              }),
            );
          }}
        />
      ) : null}
    </ContainerBox>
  );
}
