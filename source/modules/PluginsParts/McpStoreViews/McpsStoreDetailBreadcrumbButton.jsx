import { CopyContentButton } from "../../ui/CopyContentButton.jsx";
import { ChevronRightIcon } from "../../icons/ChevronRightIcon.jsx";
import { ChevronDownIcon } from "../../icons/ChevronDownIcon.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { JoinClassNames } from "../../ui/JoinClassNames.jsx";
import { getPluginIconUrl } from "../../Plugins.jsx";
import { PlusIcon } from "../../ChatStorage.jsx";
import { Trans } from "@lingui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { SubtleTextButton } from "../../components/buttons/TextButtons.jsx";
import { Stack4 } from "../../components/layout/Stack.jsx";
import { BlueLink } from "../../components/links/Links.jsx";
import { FaintGrayText, MediumText } from "../../components/text/Text.jsx";
import { McpsStoreDetailWarningToggleButton } from "../../components/buttons/McpsStoreDetailWarningToggleButton.jsx";
import { Row2 } from "../../components/layout/Row.jsx";
import { McpsStoreDetailWarningDocsLink } from "../../components/links/McpsStoreDetailWarningDocsLink.jsx";
import { McpsStoreDetailWarningSupportLink } from "../../components/links/McpsStoreDetailWarningSupportLink.jsx";
import { McpsStoreDetailWarningAuthorLink } from "../../components/links/McpsStoreDetailWarningAuthorLink.jsx";
import { McpsStoreDetailUrlLink } from "../../components/links/McpsStoreDetailUrlLink.jsx";
import { McpsStoreDetailShowAllToolsButton } from "../../components/buttons/McpsStoreDetailShowAllToolsButton.jsx";
export function renderMcpsStoreDetailBreadcrumbButton({
  headerLeading,
  k: callback,
  onDetailChange,
  O: O10,
  w: value,
  F: F10,
  y: value2,
  S: S10,
  C: C10,
  name,
  oauthCallbackURL,
  f: callback2,
  l: value3,
  _,
}) {
  return (
    <div className="flex flex-col h-full min-h-0">
      <div
        className={JoinClassNames(
          "flex items-center gap-2 text-base shrink-0 pb-4",
          headerLeading ? "pt-4" : "",
        )}
      >
        <SubtleTextButton
          data-element-id="mcps-store-detail-breadcrumb-button"
          onClick={() => {
            callback(null);
            onDetailChange?.(false);
            O10(false);
          }}
        >
          <Trans id="-45XiS" />
        </SubtleTextButton>
        <span className="text-slate-600 dark:text-slate-400">/</span>
        <p className="text-slate-900 font-semibold dark:text-white">
          {value.name}
        </p>
      </div>
      <div className="flex-1 overflow-y-auto min-h-0 custom-scrollbar mb-8">
        <div className="flex items-start justify-between gap-4 mb-6 flex-wrap">
          <div className="flex items-start gap-3 flex-1">
            {getPluginIconUrl(value) ? (
              <img
                src={getPluginIconUrl(value)}
                alt={value.name}
                className="w-12 h-12 rounded-lg object-contain flex-shrink-0"
                onError={(event) => {
                  event.target.style.display = "none";
                }}
              />
            ) : null}
            <div className="flex-1">
              <h3 className="text-xl font-semibold mb-1">{value.name}</h3>
              <p className="text-gray-600 dark:text-gray-400">
                {value.oneLiner}
              </p>
            </div>
          </div>
          <ThemedButton
            data-element-id="mcps-store-detail-install-button"
            onClick={() => F10(value)}
            disabled={value2}
            theme="slate"
            className="flex-shrink-0"
          >
            {value2 ? (
              <LoadingSpinner className="w-4 h-4 shrink-0" />
            ) : (
              <PlusIcon className="w-4 h-4 shrink-0" />
            )}
            <Trans id="TKQ7K-" />
          </ThemedButton>
        </div>
        <hr className="my-6" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-sm">
          <Stack4>
            <div>
              <h4 className="font-semibold mb-2">
                <Trans id="Nu4oKW" />
              </h4>
              <p className="text-gray-700 dark:text-gray-300">
                {value.description}
              </p>
            </div>
            {value.author ||
            value.documentation ||
            value.support ||
            value.privacyPolicy ? (
              <div>
                <h4 className="font-semibold mb-1">
                  <Trans id="NCIYDF" />
                </h4>
                <div className="text-gray-700 dark:text-gray-300 flex flex-wrap items-center gap-2">
                  {value.author ? (
                    <ReactJsxRuntime.Fragment>
                      {value.author.url ? (
                        <BlueLink
                          data-element-id="mcps-store-detail-author-link"
                          href={value.author.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {value.author.name}
                        </BlueLink>
                      ) : (
                        <span>{value.author.name}</span>
                      )}
                    </ReactJsxRuntime.Fragment>
                  ) : null}
                  {(value.documentation ||
                    value.support ||
                    value.privacyPolicy) &&
                  value.author ? (
                    <FaintGrayText>•</FaintGrayText>
                  ) : null}
                  {value.documentation ? (
                    <ReactJsxRuntime.Fragment>
                      <BlueLink
                        data-element-id="mcps-store-detail-docs-link"
                        href={value.documentation}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Trans id="TvY_XA" />
                      </BlueLink>
                      {(value.support || value.privacyPolicy) && (
                        <FaintGrayText>•</FaintGrayText>
                      )}
                    </ReactJsxRuntime.Fragment>
                  ) : null}
                  {value.support ? (
                    <ReactJsxRuntime.Fragment>
                      <BlueLink
                        data-element-id="mcps-store-detail-support-link"
                        href={
                          (value.support.startsWith("mailto:"), value.support)
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Trans id="XYLcNv" />
                      </BlueLink>
                      {value.privacyPolicy && <FaintGrayText>•</FaintGrayText>}
                    </ReactJsxRuntime.Fragment>
                  ) : null}
                  {value.privacyPolicy ? (
                    <BlueLink
                      data-element-id="mcps-store-detail-privacy-link"
                      href={value.privacyPolicy}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Trans id="LcET2C" />
                    </BlueLink>
                  ) : null}
                </div>
              </div>
            ) : null}
            <p className="px-3 py-2 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 rounded-md text-amber-800 dark:text-amber-300 text-sm font-medium">
              <Trans id="EJnRVT" />
            </p>
            {value.approvedClientsOnly ? (
              <div className="px-3 py-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-md">
                <McpsStoreDetailWarningToggleButton onClick={() => S10(!C10)}>
                  {C10 ? (
                    <ChevronDownIcon className="w-4 h-4 text-red-600 dark:text-red-400 flex-shrink-0" />
                  ) : (
                    <ChevronRightIcon className="w-4 h-4 text-red-600 dark:text-red-400 flex-shrink-0" />
                  )}
                  <span className="text-red-800 dark:text-red-300 text-sm font-medium">
                    <Trans
                      id="2ie2kg"
                      values={{
                        connectorName: name,
                      }}
                    />
                  </span>
                </McpsStoreDetailWarningToggleButton>
                {C10 ? (
                  <div className="mt-3 pt-3 border-t border-red-200 dark:border-red-600">
                    <p className="text-red-800 dark:text-red-300 text-sm font-medium mb-3">
                      <Trans
                        id="CYx1PA"
                        values={{
                          connectorName: name,
                        }}
                      />
                    </p>
                    {oauthCallbackURL ? (
                      <div className="mb-3">
                        <p className="text-red-800 dark:text-red-300 text-sm font-medium mb-1">
                          <Trans id="xYbbJs" />
                        </p>
                        <Row2>
                          <code className="flex-1 px-2 py-1 bg-white dark:bg-gray-800 border border-red-200 dark:border-red-600 rounded text-xs text-red-900 dark:text-red-100 break-all">
                            {oauthCallbackURL}
                          </code>
                          <CopyContentButton content={oauthCallbackURL} />
                        </Row2>
                      </div>
                    ) : null}
                    {value.documentation ||
                    value.support ||
                    value.author?.url ? (
                      <div className="text-red-800 dark:text-red-300 text-sm">
                        <MediumText>
                          <Trans
                            id="4NtIm6"
                            values={{
                              connectorName: name,
                            }}
                          />{" "}
                        </MediumText>
                        <div className="flex flex-wrap items-center gap-2 mt-1">
                          {value.documentation ? (
                            <ReactJsxRuntime.Fragment>
                              <McpsStoreDetailWarningDocsLink
                                href={value.documentation}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <Trans id="TvY_XA" />
                              </McpsStoreDetailWarningDocsLink>
                              {(value.support || value.author?.url) && (
                                <span className="text-red-400 dark:text-red-500">
                                  •
                                </span>
                              )}
                            </ReactJsxRuntime.Fragment>
                          ) : null}
                          {value.support ? (
                            <ReactJsxRuntime.Fragment>
                              <McpsStoreDetailWarningSupportLink
                                href={
                                  (value.support.startsWith("mailto:"),
                                  value.support)
                                }
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <Trans id="XYLcNv" />
                              </McpsStoreDetailWarningSupportLink>
                              {value.author?.url && (
                                <span className="text-red-400 dark:text-red-500">
                                  •
                                </span>
                              )}
                            </ReactJsxRuntime.Fragment>
                          ) : null}
                          {value.author?.url ? (
                            <McpsStoreDetailWarningAuthorLink
                              href={value.author.url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {value.author.name ||
                                callback2({
                                  id: "VbeIOx",
                                })}
                            </McpsStoreDetailWarningAuthorLink>
                          ) : null}
                        </div>
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </div>
            ) : null}
          </Stack4>
          <Stack4>
            {value.url ? (
              <div>
                <h4 className="font-semibold mb-1">
                  <Trans id="drkIWs" />
                </h4>
                <div className="text-gray-700 dark:text-gray-300">
                  <McpsStoreDetailUrlLink
                    href={value.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {value.url}
                  </McpsStoreDetailUrlLink>
                </div>
              </div>
            ) : null}
            {value.toolNames && value.toolNames.length > 0 ? (
              <div>
                <h4 className="font-semibold mb-2">
                  <Trans
                    id="zBszy4"
                    values={{
                      toolCount: value3,
                    }}
                  />
                </h4>
                <div className="flex flex-wrap gap-2">
                  {(_ ? value.toolNames : value.toolNames.slice(0, 20)).map(
                    (item) => (
                      <span
                        className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-sm"
                        key={item}
                      >
                        {item}
                      </span>
                    ),
                  )}
                  {value.toolNames.length > 20 && !_ && (
                    <McpsStoreDetailShowAllToolsButton
                      onClick={() => O10(true)}
                    >
                      <Trans
                        id="EuqigI"
                        values={{
                          hiddenToolCount: value3 - 20,
                        }}
                      />
                    </McpsStoreDetailShowAllToolsButton>
                  )}
                </div>
              </div>
            ) : null}
          </Stack4>
        </div>
      </div>
    </div>
  );
}
