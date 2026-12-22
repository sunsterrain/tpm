import { InfoCircleIcon } from "../icons/InfoCircleIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import { ChevronLeftIcon } from "../icons/ChevronLeftIcon.jsx";
import { CloudFilesClearSelectionButton } from "./CloudFilesViews/CloudFilesClearSelectionButton.jsx";
import { CloudFilesSelectAllCheckbox } from "./CloudFilesViews/CloudFilesSelectAllCheckbox.jsx";
import { defaultCloudFilesSection, messageFWsBTs } from "../Account.jsx";
import {
  DATA_TYPE_LABELS,
  resourceTypes,
  getApiOrigin,
  DATA_TYPE_LABEL_MESSAGES,
  joinClassNames,
  RESOURCE_TYPE_LABEL_MESSAGES,
} from "../ChatUtilities.jsx";
import { useServerHostConfig } from "../state/ServerHostConfigContext.jsx";
import { useSession } from "../Session.jsx";
import { useLingui, Trans } from "@lingui/react";
import JsCookieJsCookie from "js-cookie";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
import * as React from "react";
import "react/jsx-runtime";
import "lodash/range";
import { ContainerBox } from "../components/ui/ContainerBox.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Text } from "../components/ui/Text.jsx";
import { YellowNoticeColumn } from "../components/common/YellowNoticeColumn.jsx";
export function CloudFiles({ dataType, onBackButtonClicked }) {
  let { scheduleSync, syncStats } = useSession(),
    { i18n } = useLingui(),
    value = new Intl.NumberFormat(i18n.locale, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
      useGrouping: false,
    }),
    serverHostConfig = useServerHostConfig(),
    [flag, setFlag] = React.useState(false),
    [state, setState] = React.useState(null),
    [state2, setState2] = React.useState(null),
    [state3, setState3] = React.useState(null),
    [record, setRecord] = React.useState({}),
    [record2, setRecord2] = React.useState({
      sortBy: "syncedAt",
      order: "desc",
    }),
    [count, setCount] = React.useState(0),
    [count2, setCount2] = React.useState(0),
    [count3, setCount3] = React.useState(0),
    [state4, setState4] = React.useState(null),
    [items, setItems] = React.useState([]),
    [state5, setState5] = React.useState(defaultCloudFilesSection),
    ref = React.useRef({}),
    [flag2, setFlag2] = React.useState(false),
    [value2, setValue2] = React.useState(""),
    [flag3, setFlag3] = React.useState(false),
    [isDisabled, setIsDisabled] = React.useState(false),
    text = `delete all ${DATA_TYPE_LABELS[dataType]?.toLowerCase()}`,
    matches = dataType === resourceTypes.RECENTLY_DELETED;
  React.useEffect(() => {
    (async () => {
      setIsDisabled(true);
      await callback2({
        selectedType: dataType,
        selectedDeletedType: state5,
      });
      setIsDisabled(false);
    })();
  }, []);
  React.useEffect(() => {
    if (!matches) {
      ref.current = {};
      setState5(defaultCloudFilesSection);
    }
  }, [matches]);
  let helper = (value3 = true) => {
      setRecord(
        items.reduce(
          (accumulator, item) => ({
            ...accumulator,
            [item.id]: value3,
          }),
          {},
        ),
      );
    },
    helper2 = (value3) => {
      setRecord({
        ...record,
        [value3]: !record[value3],
      });
    },
    helper3 = async (value3) => {
      let options;
      setFlag(true);
      setRecord2(
        (options =
          record2?.sortBy === value3
            ? {
                sortBy: value3,
                order: record2.order === "asc" ? "desc" : "asc",
              }
            : {
                sortBy: value3,
                order: "asc",
              }),
      );
      setCount(0);
      await callback2({
        sort: options,
        page: 0,
        selectedType: dataType,
        selectedDeletedType: state5,
      });
      setFlag(false);
    },
    helper4 = async (count4) => {
      setFlag(true);
      setCount(count4);
      setRecord({});
      setFlag2(false);
      await callback2({
        page: count4,
        selectedType: dataType,
        selectedDeletedType: state5,
      });
      setFlag(false);
    },
    helper5 = async (items2) => {
      setFlag(true);
      setState4(null);
      try {
        if (
          !(
            await fetch(
              getApiOrigin(serverHostConfig?.orgURL) +
                "/api/cloud/storage/delete",
              {
                headers: {
                  "Content-Type": "application/json",
                  Authorization:
                    "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
                },
                method: "POST",
                body: JSON.stringify({
                  ids: items2.map((item) => item.id),
                  type: dataType,
                }),
              },
            )
          ).ok
        )
          return void setState4(i18n._(messageFWsBTs));
        scheduleSync();
        callback2({
          selectedType: dataType,
        });
        toast.success(
          CoreI18n._({
            id: "uNTuV6",
          }),
        );
      } catch (error) {
        setState4(i18n._(messageFWsBTs));
        console.error(error);
      } finally {
        setFlag(false);
        setRecord({});
        setState(null);
      }
    },
    callback = async () => {
      setFlag(true);
      setState4(null);
      setFlag3(true);
      try {
        if (
          !(
            await fetch(
              getApiOrigin(serverHostConfig?.orgURL) +
                "/api/cloud/storage/delete",
              {
                headers: {
                  "Content-Type": "application/json",
                  Authorization:
                    "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
                },
                method: "POST",
                body: JSON.stringify({
                  isDeleteAll: true,
                  type: dataType,
                }),
              },
            )
          ).ok
        )
          return void setState4(i18n._(messageFWsBTs));
        scheduleSync();
        setCount(0);
        await callback2({
          selectedType: dataType,
          page: 0,
        });
        toast.success(
          CoreI18n._({
            id: "uNTuV6",
          }),
        );
      } catch (error) {
        setState4(i18n._(messageFWsBTs));
        console.error(error);
      } finally {
        setFlag(false);
        setFlag3(false);
        setFlag2(false);
        setRecord({});
      }
    },
    helper6 = async (items2) => {
      setFlag(true);
      setState4(null);
      try {
        if (
          !(
            await fetch(
              getApiOrigin(serverHostConfig?.orgURL) +
                "/api/cloud/storage/restore",
              {
                headers: {
                  "Content-Type": "application/json",
                  Authorization:
                    "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
                },
                method: "POST",
                body: JSON.stringify({
                  ids: items2.map((item) => item.id),
                  type: state5,
                }),
              },
            )
          ).ok
        )
          return void setState4(i18n._(messageFWsBTs));
        scheduleSync();
        let value3 = await callback2({
          selectedType: dataType,
          selectedDeletedType: state5,
        });
        if (!value3.items?.length && count > 0) {
          setCount(count - 1);
          await callback2({
            page: count - 1,
            selectedType: dataType,
            selectedDeletedType: state5,
          });
        }
        toast.success(
          CoreI18n._({
            id: "wg0w_G",
          }),
        );
      } catch (error) {
        setState4(i18n._(messageFWsBTs));
        console.error(error);
      } finally {
        setFlag(false);
        setRecord({});
      }
    },
    helper7 = async (items2) => {
      setFlag(true);
      setState4(null);
      try {
        if (
          !(
            await fetch(
              getApiOrigin(serverHostConfig?.orgURL) +
                "/api/cloud/storage/permanent-delete",
              {
                headers: {
                  "Content-Type": "application/json",
                  Authorization:
                    "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
                },
                method: "POST",
                body: JSON.stringify({
                  ids: items2.map((item) => item.id),
                  type: state5,
                }),
              },
            )
          ).ok
        )
          return void setState4(i18n._(messageFWsBTs));
        scheduleSync();
        let value3 = await callback2({
          selectedType: dataType,
          selectedDeletedType: state5,
        });
        if (!value3.items?.length && count > 0) {
          setCount(count - 1);
          await callback2({
            page: count - 1,
            selectedType: dataType,
            selectedDeletedType: state5,
          });
        }
        toast.success(
          CoreI18n._({
            id: "WUFbV_",
          }),
        );
      } catch (error) {
        setState4(i18n._(messageFWsBTs));
        console.error(error);
      } finally {
        setFlag(false);
        setRecord({});
        setState2(null);
      }
    };
  function callback2(items2 = {}) {
    return callback3({
      page: items2.page ?? count,
      sort: items2.sort ?? record2,
      selectedType: items2.selectedType ?? dataType,
      selectedDeletedType: items2.selectedDeletedType ?? state5,
    });
  }
  let callback3 = async ({ page, sort, selectedType, selectedDeletedType }) => {
      try {
        setState4(null);
        let response = await fetch(
          getApiOrigin(serverHostConfig?.orgURL) + "/api/cloud/storage",
          {
            headers: {
              "Content-Type": "application/json",
              Authorization:
                "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
            },
            method: "POST",
            body: JSON.stringify({
              offset: 50 * page,
              limit: 50,
              orderBy: sort?.sortBy,
              orderDir: sort?.order,
              type: selectedType,
              deletedType:
                selectedType === resourceTypes.RECENTLY_DELETED
                  ? selectedDeletedType
                  : null,
            }),
          },
        );
        if (!response.ok) throw Error("Error on getting storage data");
        let data = await response.json();
        setItems(data.items);
        setCount2(data.count);
        setCount3(data.totalSize);
        selectedType === resourceTypes.RECENTLY_DELETED &&
          (({
            deletedType,
            files,
            totalResult,
            totalSize,
            page: page2,
            sort: sort2,
          }) => {
            ref.current[deletedType] = {
              files,
              totalResult,
              totalSize,
              page: page2,
              sort: sort2,
            };
          })({
            deletedType: selectedDeletedType,
            files: data.items,
            totalResult: data.count,
            totalSize: data.totalSize,
            page,
            sort,
          });
        return data;
      } catch (error) {
        setState4(i18n._(messageFWsBTs));
        console.error("Error on getting storage data", error);
      } finally {
        setRecord({});
      }
    },
    callback4 = async (state52) => {
      if (state52 === state5) return;
      setState5(state52);
      setRecord({});
      let items2 = ref.current[state52];
      if (items2) {
        setItems(items2.files);
        setCount2(items2.totalResult);
        setCount3(items2.totalSize);
        setCount(items2.page);
        setRecord2(items2.sort);
        return;
      }
      setCount(0);
      setRecord2({
        sortBy: "deletedAt",
        order: "desc",
      });
      setItems([]);
      setCount2(0);
      setCount3(0);
      setIsDisabled(true);
      await callback2({
        page: 0,
        sort: {
          sortBy: "deletedAt",
          order: "desc",
        },
        selectedDeletedType: state52,
      });
      setIsDisabled(false);
    },
    length = Object.values(record).filter(Boolean).length,
    matches2 = items.length > 0 && length === items.length && !matches;
  React.useEffect(() => {
    !matches2 && flag2 && setFlag2(false);
  }, [matches2, flag2]);
  React.useEffect(() => {
    flag2 || setValue2("");
  }, [flag2]);
  let amount = Math.ceil(count2 / 50) - 1;
  return (
    <ContainerBox layout="column" gapY="4" className="min-h-[450px]">
      <Stack layout="column" gapY="4">
        <Button
          data-element-id="cloud-files-back-button"
          onClick={() => {
            onBackButtonClicked();
          }}
          variant="linkHover"
          weight="medium"
          layout="row"
          gap="2"
          scale="sm"
          className="dark:hover:text-blue-400"
        >
          <ChevronLeftIcon className="w-3.5 h-3.5 shrink-0" />
          <Trans id="h4ON-K" />
        </Button>
        <Text as="h3" scale="xl" weight="bold">
          {i18n._(DATA_TYPE_LABEL_MESSAGES[dataType])}
        </Text>
      </Stack>
      {state4 && (
        <Text as="p" scale="sm" tone="error">
          {state4}
        </Text>
      )}
      {flag2 ? (
        <div
          className={joinClassNames(
            flag || flag3 ? "opacity-70" : "",
            "border border-yellow-400 dark:border-yellow-400/60 bg-yellow-50 dark:bg-yellow-900/30 p-4 rounded-xl",
          )}
        >
          <Stack layout="row" align="start" gap="3">
            <WarningTriangleIcon
              className="h-5 w-5 text-yellow-500 shrink-0"
              aria-hidden="true"
            />
            <YellowNoticeColumn>
              <p>
                <Trans
                  id="GVmPdt"
                  values={{
                    0: i18n._(RESOURCE_TYPE_LABEL_MESSAGES[dataType]),
                  }}
                />
              </p>
              <Stack space="1">
                <p>
                  <Trans
                    id="hUL_8-"
                    values={{
                      deleteAllConfirmPhrase: text,
                    }}
                    components={{
                      0: <b />,
                    }}
                  />
                </p>
                <input
                  data-element-id="cloud-files-delete-all-confirm-input"
                  type="text"
                  className="sm:text-sm text-base border border-slate-300 dark:border-white/30 py-2.5 disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/20 text-slate-900 dark:text-white placeholder:text-slate-600 dark:placeholder:text-slate-400 px-3 grow sm:min-w-[300px] h-full rounded-lg"
                  value={value2}
                  onChange={(event) => setValue2(event.target.value)}
                  disabled={flag || flag3}
                />
              </Stack>
              <Stack layout="row" align="center" gap="2">
                <Button
                  data-element-id="cloud-files-delete-all-confirm-button"
                  type="button"
                  rounded="lg"
                  weight="medium"
                  layout="inlineCenter"
                  transition="colors"
                  scale="sm"
                  padding="cozy"
                  align="center"
                  wrap="nowrap"
                  position="relative"
                  overflowHidden
                  outlineOffset
                  className="disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 hover:bg-red-600/80 active:bg-red-600/75 bg-red-600 text-white focus-visible:outline-red-600"
                  onClick={() => callback()}
                  disabled={
                    flag || flag3 || value2.trim().toLowerCase() !== text
                  }
                >
                  <span className={joinClassNames(flag3 ? "opacity-0" : "")}>
                    <Trans id="XHovrD" />
                  </span>
                  {flag3 ? (
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <LoadingSpinner />
                    </div>
                  ) : null}
                </Button>
                <Button
                  data-element-id="cloud-files-delete-all-cancel-button"
                  type="button"
                  rounded="lg"
                  weight="medium"
                  layout="inlineCenter"
                  transition="colors"
                  scale="sm"
                  padding="cozy"
                  align="center"
                  wrap="nowrap"
                  position="relative"
                  overflowHidden
                  outlineOffset
                  className="disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 dark:bg-white dark:text-slate-900 dark:hover:bg-white/80 dark:active:bg-white/75 active:bg-slate-900/75 bg-slate-900 text-white focus-visible:outline-slate-900"
                  onClick={() => {
                    setFlag2(false);
                    setValue2("");
                  }}
                  disabled={flag || flag3}
                >
                  <Trans id="dEgA5A" />
                </Button>
              </Stack>
            </YellowNoticeColumn>
          </Stack>
        </div>
      ) : null}
      {matches ? (
        <Stack
          layout="row"
          className="flex-row"
          gap="2"
          overflow="xAuto"
          scrollbar
          pb="2"
        >
          {[
            {
              label: <Trans id="8Q-lLG" />,
              value: "chat",
            },
            {
              label: <Trans id="uHkL3b" />,
              value: "agent",
            },
            {
              label: <Trans id="Qmr3jO" />,
              value: "prompt",
            },
            {
              label: <Trans id="ohUJJM" />,
              value: "plugin",
            },
            {
              label: <Trans id="HSh8u_" />,
              value: "folder",
            },
          ].map((item) => (
            <Stack
              data-element-id="cloud-files-type-tab"
              data-element-key={item.value}
              layout="row"
              align="center"
              position="relative"
              rounded="xl"
              shrinkNone
              className={joinClassNames(
                "transition-all",
                state5 === item.value
                  ? "bg-slate-900/10 dark:bg-white/10 text-slate-900 dark:text-white"
                  : "hover:bg-slate-900/10 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300",
              )}
              key={item.value}
            >
              <Button
                data-element-id="cloud-files-type-button"
                onClick={() => callback4(item.value)}
                padding="iconMd"
                grow
                layout="row"
                gap="2"
                wrap="nowrap"
                className="outline-none"
                scale="sm"
                weight="medium"
                extraClassName="disabled:pointer-events-none"
                disabled={isDisabled}
              >
                {item.label}
              </Button>
            </Stack>
          ))}
        </Stack>
      ) : null}
      {count2 > 0 && !isDisabled ? (
        <Stack layout="column" gapY="4">
          <CloudFilesClearSelectionButton
            eb={matches}
            eL={length}
            T={count3}
            syncStats={syncStats}
            x={value}
            E={count2}
            eg={helper}
            eC={helper7}
            H={items}
            C={record}
            h={flag}
            g={state2}
            y={state3}
            eN={helper6}
            ew={helper5}
            p={state}
            eA={matches2}
            ex={flag3}
            eo={setFlag2}
          />
          {dataType === resourceTypes.BLOB ? (
            <Stack
              fullWidth
              className="text-slate-700 dark:text-slate-300"
              padding="3"
              extraClassName="bg-slate-100 dark:bg-slate-800"
              rounded="lg"
              layout="row"
              gap="2"
              textSize="xs"
            >
              <InfoCircleIcon className="w-5 h-5 flex-shrink-0 text-slate-500" />
              <span>
                <Trans id="n4yjgM" />
              </span>
            </Stack>
          ) : null}
          <CloudFilesSelectAllCheckbox
            h={flag}
            eL={length}
            H={items}
            eg={helper}
            dataType={dataType}
            ev={helper3}
            S={record2}
            eb={matches}
            C={record}
            ej={helper2}
            g={state2}
            j={setState2}
            eC={helper7}
            y={state3}
            w={setState3}
            eN={helper6}
            p={state}
            b={setState}
            ew={helper5}
            L={count}
            E={count2}
            ey={helper4}
            eE={amount}
          />
        </Stack>
      ) : isDisabled || state4 ? (
        state4 ? null : (
          <Stack pt="8" pb="8" layout="row" align="center" justify="center">
            <LoadingSpinner />
          </Stack>
        )
      ) : (
        <Stack
          pb="8"
          pt="8"
          textAlign="center"
          className="text-slate-600 dark:text-slate-400"
        >
          <Trans id="Ev2r9A" />
        </Stack>
      )}
    </ContainerBox>
  );
}
