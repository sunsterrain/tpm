import { ChevronLeftIcon } from "../icons/ChevronLeftIcon.jsx";
import { InfoCircleIcon } from "../icons/InfoCircleIcon.jsx";
import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import {
  useWidenMultiResponse,
  useContentWidth,
  FillSecondaryfillView3,
} from "../ChatPage.jsx";
import { PlusIcon } from "../ChatStorage.jsx";
import { ModelAndProviderIcons } from "../providers/ModelAndProviderIcons.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { DEFAULT_CONTENT_WIDTH } from "../state/ApplicationConstants.jsx";
import { useLingui, Trans } from "@lingui/react";
import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { ModelSearchInputView } from "./ModelSearchInputView.jsx";
import { FinalizeResponseResetPromptButtonView } from "./FinalizeResponseResetPromptButtonView.jsx";
import { ResponseItem } from "./ResponseItem.jsx";
import { ResponseDeltaMessageView } from "./ResponseDeltaMessageView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Text } from "../components/ui/Text.jsx";
import { RedCornerDot } from "../components/common/RedCornerDot.jsx";
export function MultiResponseGroup({
  getModelInfo,
  lookupPluginByCallParam,
  onSetPrimaryResponse,
  onDeleteResponseItem,
  message,
  getGenerator,
  onAddFinalizeResponseClicked,
  onAddNewResponseClicked,
  availableModels = [],
  showModelSelection = true,
  onResponseReplied,
  onShowResponseInfo,
  showMultiResponseInfo,
  isLastMessageInThread,
  renderMessage,
  renderAvatar,
  showThinkingBlock,
  searchMatchedResponseID,
  readOnly = false,
}) {
  let { _: _10 } = useLingui(),
    [widenMultiResponse, setWidenMultiResponse] = useWidenMultiResponse(false),
    [contentWidth] = useContentWidth(DEFAULT_CONTENT_WIDTH),
    items = React.useMemo(
      () => (message.responses || []).filter(Boolean),
      [message.responses],
    ),
    [_, callback] = React.useState(
      searchMatchedResponseID || message.primaryResponseID || items[0]?.id,
    ),
    [S, callback2] = React.useState(
      !!searchMatchedResponseID || !message.primaryResponseID,
    ),
    [state, setState] = React.useState(null),
    [record, setRecord] = React.useState({}),
    value = React.useMemo(
      () => items.findIndex((item) => item.id === _),
      [items, _],
    ),
    matches = value > 0,
    matches2 = value < items.length - 1,
    divRef = React.useRef(null),
    ref = React.useRef(null),
    ref2 = React.useRef(false),
    found = items.find((item) => item.id === message.primaryResponseID),
    value2 = React.useMemo(
      () => (!readOnly && found ? getGenerator(found.id) : null),
      [found, getGenerator, readOnly],
    ),
    [deltaMessage, setDeltaMessage] = React.useState(null),
    [loading, setLoading] = React.useState(!!value2 && !value2.isClosed()),
    finalized = React.useMemo(
      () => items.some((item) => item.combined),
      [items],
    ),
    ref3 = React.useRef(message.primaryResponseID);
  React.useEffect(() => {
    if (readOnly) return;
    let items2 = [];
    for (let item of items) {
      let generator = getGenerator(item.id);
      if (!generator || generator.isClosed()) continue;
      setRecord((previousRecord) => ({
        ...previousRecord,
        [item.id]: true,
      }));
      let helper = () => {
        setRecord((previousRecord) => ({
          ...previousRecord,
          [item.id]: false,
        }));
      };
      generator.on("closed", helper);
      items2.push(() => {
        generator.off("closed", helper);
      });
    }
    return () => {
      for (let item of items2) item();
    };
  }, [items, getGenerator, readOnly]);
  React.useEffect(() => {
    if (!value2 || value2.isClosed()) {
      setLoading(false);
      setDeltaMessage(null);
      return;
    }
    setLoading(true);
    let helper = (deltaMessage2) => {
        setDeltaMessage(deltaMessage2);
        setLoading(true);
      },
      helper2 = () => {
        setLoading(false);
        setDeltaMessage(null);
      };
    value2.on("streamTextChunk", helper);
    value2.on("closed", helper2);
    return () => {
      value2.off("streamTextChunk", helper);
      value2.off("closed", helper2);
    };
  }, [value2]);
  React.useEffect(() => {
    !readOnly &&
      S &&
      message.primaryResponseID &&
      !ref3.current &&
      callback2(false);
  }, [message.primaryResponseID, readOnly]);
  let ref4 = React.useRef(!!searchMatchedResponseID);
  React.useEffect(() => {
    if (ref4.current) {
      ref4.current = false;
      return;
    }
    if (S && message.primaryResponseID) {
      setState(message.primaryResponseID);
      callback(message.primaryResponseID);
      callback3(message.primaryResponseID);
    }
  }, [S, message.primaryResponseID]);
  React.useEffect(() => {
    if (searchMatchedResponseID) {
      if (!S) {
        ref4.current = true;
        callback2(true);
      }
      callback(searchMatchedResponseID);
      callback3(searchMatchedResponseID, {
        horizontalOnly: true,
        behavior: "auto",
      });
    }
  }, [searchMatchedResponseID]);
  let value3 = Object.fromEntries(
      items.map((item) => [
        item.id,
        item.modelInfo ||
          getModelInfo(item.model) || {
            title: item.model,
          },
      ]),
    ),
    callback3 = (
      value4,
      { horizontalOnly = false, behavior = "smooth" } = {},
    ) => {
      if (!value4) return;
      let callback4 = (value5) => {
        let element = document.getElementById("response-" + value4);
        if (!(element && element.getClientRects().length > 0)) {
          value5 > 0 && requestAnimationFrame(() => callback4(value5 - 1));
          return;
        }
        if (divRef.current) {
          ref2.current = true;
          let amount = element.offsetLeft - divRef.current.offsetLeft,
            NumberResult = Number(
              window
                .getComputedStyle(divRef.current, null)
                ?.getPropertyValue("padding-left")
                ?.replace("px", ""),
            );
          divRef.current.scrollTo({
            left: amount - NumberResult - 10,
            behavior,
          });
          clearTimeout(ref.current);
          ref.current = setTimeout(() => {
            ref2.current = false;
          }, 2e3);
        }
        if (horizontalOnly) return;
        let element2 = document.querySelector(
          '[data-element-id="chat-space-middle-part"]',
        );
        if (element2) {
          let elements = element.querySelectorAll(
              '[data-element-id="response-block"][data-message-role="user"]',
            ),
            element3 = elements[elements.length - 1],
            element4 =
              element.querySelector(
                '[data-element-id="multi-response-content"]',
              ) || element,
            scrollTop = element2.scrollTop,
            rect = element2.getBoundingClientRect(),
            amount =
              scrollTop +
              ((element3 || element4).getBoundingClientRect().top - rect.top) -
              128,
            matches3 = 5 > Math.abs(scrollTop - amount);
          requestAnimationFrame(() => {
            element2.scrollTo({
              top: amount,
              behavior: matches3 ? "auto" : "smooth",
            });
          });
        }
      };
      callback4(5);
    };
  React.useEffect(() => {
    let current = divRef.current;
    if (!current) return;
    let handleScroll = () => {
      if (ref2.current) return;
      let rect = current.getBoundingClientRect(),
        amount = rect.left + rect.width / 2,
        value4 = null,
        amount2 = 1 / 0;
      items.forEach((item) => {
        let element = document.getElementById("response-" + item.id);
        if (element) {
          let rect2 = element.getBoundingClientRect(),
            value5 = Math.abs(rect2.left + rect2.width / 2 - amount);
          if (value5 < amount2) {
            amount2 = value5;
            value4 = item.id;
          }
        }
      });
      if (value4 && value4 !== _) {
        callback(value4);
        setState(null);
      }
    };
    current.addEventListener("scroll", handleScroll);
    return () => {
      current.removeEventListener("scroll", handleScroll);
    };
  }, [items, _]);
  React.useEffect(() => {
    if (readOnly) return;
    let current = divRef.current;
    if (!current || searchMatchedResponseID) return;
    let NumberResult = Number(
        window
          .getComputedStyle(current, null)
          ?.getPropertyValue("padding-left")
          ?.replace("px", ""),
      ),
      value4 = Math.min(
        (current.scrollWidth - current.clientWidth) / 2,
        NumberResult,
      );
    current.scrollTo({
      left: value4,
      behavior: "auto",
    });
  }, [readOnly]);
  if (!items.length) return null;
  let response = found || items.find((item) => item.id === _) || items[0];
  return (
    <div
      data-element-id="multi-response-group"
      data-element-key={message.uuid}
      className={joinClassNames(
        message.contextClearedAt ? "opacity-50 hover:opacity-100" : "",
      )}
    >
      <Stack
        mb="2"
        mt="2"
        mx="auto"
        className={joinClassNames()}
        style={{
          maxWidth: contentWidth,
        }}
      >
        <Button
          data-element-id="multi-response-select-mode-button"
          type="button"
          aria-expanded={S}
          onClick={() => {
            let isMissing = !S;
            callback2(isMissing);
            !readOnly &&
              (isMissing || found
                ? isMissing &&
                  message.primaryResponseID &&
                  isLastMessageInThread &&
                  onSetPrimaryResponse({
                    messageUUID: message.uuid,
                    responseID: null,
                  })
                : onSetPrimaryResponse({
                    messageUUID: message.uuid,
                    responseID: items[0].id,
                  }));
          }}
          layout="inlineCenter"
          gap="2"
          scale="sm"
          className="text-gray-500"
          weight="medium"
          extraClassName="hover:text-gray-700 dark:text-white/80 dark:hover:text-white/100 ps-2"
        >
          {S ? (
            <span>
              <Trans id="4naYOx" />
            </span>
          ) : (
            <Text layout="rowStart" className="ms-2">
              {items.map((item) => (
                <Text
                  position="relative"
                  className={joinClassNames(
                    "-ms-2",
                    item.id === message.primaryResponseID
                      ? "outline outline-1 outline-green-500 rounded-full border border-white dark:border-gray-600"
                      : "",
                  )}
                  key={item.id}
                >
                  {item.combined ? (
                    <span className="w-4 h-4 bg-gray-200 dark:bg-gray-700 rounded-full relative flex items-center justify-center">
                      <FillSecondaryfillView3 className="w-3 h-3" />
                    </span>
                  ) : (
                    <ModelAndProviderIcons
                      model={item.model}
                      size="extra-small"
                      defaultURL={value3[item.id]?.iconUrl}
                    />
                  )}
                </Text>
              ))}
            </Text>
          )}
          {S ? (
            <ChevronDownIcon className="w-4 h-4" />
          ) : (
            <ChevronRightIcon className="w-4 h-4" />
          )}
        </Button>
      </Stack>
      {S ? (
        <ReactJsxRuntime.Fragment>
          <div
            className={joinClassNames("sticky top-0 z-[5] mx-auto")}
            style={{
              maxWidth: contentWidth,
            }}
          >
            <div className="px-2 -ms-2 sm:rounded-b-xl bg-white dark:bg-[--main-dark-color] flex items-center justify-start gap-1 sm:gap-2 sm:flex-wrap w-fit max-w-full flex-wrap">
              {items.map((item) => (
                <Button
                  data-element-id="multi-response-tab"
                  data-element-key={item.id}
                  data-tooltip-id="global"
                  data-tooltip-content={
                    (item.combined
                      ? _10({
                          id: "ahsC2t",
                        })
                      : "") + value3[item.id]?.title || item.model
                  }
                  onClick={() => {
                    callback(item.id);
                    setState(item.id);
                    callback3(item.id);
                  }}
                  layout="rowStart"
                  gap="2"
                  transition="colors"
                  padding="icon"
                  wrap="nowrap"
                  className={joinClassNames(
                    "sm:p-2 border-b-2",
                    item.id === _
                      ? "border-blue-500"
                      : "border-transparent hover:border-blue-300",
                  )}
                  key={item.id}
                >
                  <Text
                    position="relative"
                    className={joinClassNames(
                      item.id === message.primaryResponseID
                        ? "outline outline-2 outline-green-500 rounded-full outline-offset-2"
                        : "",
                    )}
                  >
                    {item.combined ? (
                      <span className="w-7 h-7 bg-gray-200 dark:bg-gray-700 rounded-full relative flex items-center justify-center">
                        <FillSecondaryfillView3 />
                        <span className="absolute -bottom-2 -end-2">
                          <ModelAndProviderIcons
                            model={item.model}
                            size="extra-small"
                            defaultURL={value3[item.id]?.iconUrl}
                          />
                        </span>
                      </span>
                    ) : (
                      <ModelAndProviderIcons
                        model={item.model}
                        size="rounded-small"
                        defaultURL={value3[item.id]?.iconUrl}
                      />
                    )}
                    {item.error ? <RedCornerDot /> : null}
                    {record[item.id] ? (
                      <span className="w-2 h-2 rounded-full absolute bg-green-500 bottom-0 end-0 animate-pulse" />
                    ) : null}
                  </Text>
                </Button>
              ))}
              {!readOnly && showModelSelection ? (
                <div className="ps-4 border-s border-gray-300 dark:border-gray-600 flex items-center justify-center gap-4">
                  {availableModels.length ? (
                    <Popover className="relative">
                      {({ open, close }) => (
                        <ReactJsxRuntime.Fragment>
                          <PopoverButton
                            data-element-id="multi-response-add-model-button"
                            data-tooltip-id="global"
                            data-tooltip-content={_10({
                              id: "0eL7n8",
                            })}
                            className={joinClassNames(
                              open
                                ? "bg-gray-200 dark:bg-gray-600"
                                : "hover:bg-gray-100 dark:hover:bg-gray-700 ",
                              "w-7 h-7 border border-gray-500 rounded-full flex items-center justify-center transition-colors text-gray-600 dark:text-gray-300 relative",
                            )}
                          >
                            <PlusIcon />
                          </PopoverButton>
                          <PopoverPanel
                            data-element-id="multi-response-add-model-panel"
                            anchor="bottom"
                            className="z-[100] mt-3 w-[300px] text-sm bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-2xl shadow-lg p-2"
                          >
                            <ModelSearchInputView
                              onSelected={(event) => {
                                let onAddNewResponseClickedResult =
                                  onAddNewResponseClicked({
                                    messageUUID: message.uuid,
                                    modelID: event.id,
                                  });
                                close();
                                setTimeout(() => {
                                  callback(onAddNewResponseClickedResult.id);
                                  setLoading(true);
                                  callback3(onAddNewResponseClickedResult.id);
                                  setState(onAddNewResponseClickedResult.id);
                                }, 100);
                              }}
                              size="rounded-small"
                              setModel={() => {}}
                              allModels={availableModels}
                            />
                          </PopoverPanel>
                        </ReactJsxRuntime.Fragment>
                      )}
                    </Popover>
                  ) : null}
                  {finalized ? null : (
                    <Popover className="relative">
                      {({ close, open }) => (
                        <ReactJsxRuntime.Fragment>
                          <PopoverButton
                            data-element-id="multi-response-add-finalize-button"
                            data-tooltip-id="global"
                            data-tooltip-content={_10({
                              id: "sXf8fi",
                            })}
                            className={joinClassNames(
                              open
                                ? "bg-gray-200 dark:bg-gray-600"
                                : "hover:bg-gray-100 dark:hover:bg-gray-700 ",
                              "w-7 h-7 border border-gray-500 rounded-full flex items-center justify-center transition-colors text-gray-600 dark:text-gray-300 relative",
                            )}
                          >
                            <FillSecondaryfillView3 />
                          </PopoverButton>
                          <PopoverPanel
                            data-element-id="multi-response-add-finalize-panel"
                            anchor="bottom"
                            className="z-[100] mt-3 w-[calc(100vw-2rem)] sm:w-[360px] text-sm bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-2xl shadow-lg p-4"
                          >
                            <FinalizeResponseResetPromptButtonView
                              availableModels={availableModels}
                              onSelected={({ model, finalizePrompt }) => {
                                let onAddFinalizeResponseClickedResult =
                                  onAddFinalizeResponseClicked({
                                    messageUUID: message.uuid,
                                    modelID: model.id,
                                    finalizePrompt,
                                  });
                                close();
                                callback(onAddFinalizeResponseClickedResult.id);
                                callback2(false);
                                setLoading(true);
                              }}
                            />
                          </PopoverPanel>
                        </ReactJsxRuntime.Fragment>
                      )}
                    </Popover>
                  )}
                </div>
              ) : null}
            </div>
          </div>
          {readOnly || message.primaryResponseID ? null : (
            <div
              className={joinClassNames("z-[5] mx-auto")}
              style={{
                maxWidth: contentWidth,
              }}
            >
              <Stack textSize="xs" pt="4" className="text-gray-500" px="2">
                <InfoCircleIcon className="inline w-4 h-4 me-1 text-green-500" />
                <Trans
                  id="HHtxz6"
                  values={{
                    0: items.length,
                  }}
                />
              </Stack>
            </div>
          )}
          {items.length > 1 ? (
            <div className="hidden sm:flex items-center justify-between -mt-6 mx-auto max-w-full sticky top-1/2 z-[5] pointer-events-none">
              {matches ? (
                <button
                  data-element-id="multi-response-previous-button"
                  onClick={() => {
                    if (matches) {
                      let item = items[value - 1];
                      callback(item.id);
                      setState(item.id);
                      callback3(item.id);
                    }
                  }}
                  className="z-10 w-10 h-10 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-full shadow-lg hover:shadow-xl flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-all pointer-events-auto"
                  data-tooltip-id="global"
                  data-tooltip-content={_10({
                    id: "mll8XW",
                  })}
                >
                  <ChevronLeftIcon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                </button>
              ) : (
                <div />
              )}
              {matches2 ? (
                <button
                  data-element-id="multi-response-next-button"
                  onClick={() => {
                    if (matches2) {
                      let item = items[value + 1];
                      callback(item.id);
                      setState(item.id);
                      callback3(item.id);
                    }
                  }}
                  className="z-10 w-10 h-10 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-full shadow-lg hover:shadow-xl flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-all pointer-events-auto"
                  data-tooltip-id="global"
                  data-tooltip-content={_10({
                    id: "13MqoW",
                  })}
                >
                  <ChevronRightIcon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                </button>
              ) : (
                <div />
              )}
            </div>
          ) : null}
          <Stack
            ref={divRef}
            className="block sm:flex"
            align="stretch"
            justify="start"
            gap="4"
            py="4"
            px="2"
            pxSm="4"
            pb="20"
            overflow="xAuto"
            extraClassName="no-scrollbar"
            style={{
              paddingLeft: `max(calc((100% - ${contentWidth}px)/2), 5px)`,
              paddingRight: `max(calc((100% - ${contentWidth}px)/2), 5px)`,
            }}
          >
            {items.map((item) => (
              <ResponseItem
                className={item.id === _ ? "" : "hidden sm:block"}
                response={item}
                showThinkingBlock={showThinkingBlock}
                readOnly={readOnly}
                muted={
                  !readOnly &&
                  message.primaryResponseID &&
                  message.primaryResponseID !== item.id
                }
                modelInfo={value3[item.id]}
                generator={readOnly ? null : getGenerator(item.id)}
                isPrimary={item.id === found?.id}
                isHighlighted={state === item.id}
                onTitleClick={() => {
                  callback(item.id);
                  setState(null);
                  callback3(item.id);
                }}
                onDelete={() => {
                  onDeleteResponseItem({
                    messageUUID: message.uuid,
                    responseID: item.id,
                  });
                  if (item.id === _) {
                    let value4 = items.findLastIndex(
                      (item2) => item2.id !== item.id,
                    );
                    if (value4 >= 0) {
                      let item2 = items[value4];
                      callback(item2.id);
                      setState(item2.id);
                      callback3(item2.id);
                    } else {
                      callback(null);
                      setState(null);
                    }
                  }
                }}
                onClickSetPrimary={() => {
                  onSetPrimaryResponse({
                    messageUUID: message.uuid,
                    responseID: item.id,
                  });
                  callback2(false);
                  setState(null);
                }}
                renderMessage={renderMessage}
                renderAvatar={renderAvatar}
                lookupPluginByCallParam={lookupPluginByCallParam}
                widenResponse={widenMultiResponse}
                setWidenResponse={setWidenMultiResponse}
                finalized={finalized}
                onReply={(event) => {
                  onResponseReplied({
                    responseID: item.id,
                    messageUUID: message.uuid,
                    replyContent: event,
                  });
                }}
                onShowResponseInfo={() => {
                  onShowResponseInfo(item);
                }}
                showMultiResponseInfo={showMultiResponseInfo}
                key={item.id}
              />
            ))}
          </Stack>
        </ReactJsxRuntime.Fragment>
      ) : (
        <div>
          <ResponseDeltaMessageView
            contentWidth={contentWidth}
            response={response}
            deltaMessage={deltaMessage}
            loading={loading}
            renderMessage={renderMessage}
            renderAvatar={renderAvatar}
            showThinkingBlock={showThinkingBlock}
            lookupPluginByCallParam={lookupPluginByCallParam}
            showAvatar={true}
            key={response.id}
          />
          {response.error ? (
            <Stack
              style={{
                maxWidth: contentWidth,
              }}
              className="text-red-500"
              textSize="sm"
              weight="medium"
              mt="4"
              mx="auto"
            >
              {response.error}
            </Stack>
          ) : null}
        </div>
      )}
    </div>
  );
}
