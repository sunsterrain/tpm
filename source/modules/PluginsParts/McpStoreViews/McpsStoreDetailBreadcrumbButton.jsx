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
export function renderMcpsStoreDetailBreadcrumbButton({
  headerLeading,
  k,
  onDetailChange,
  O,
  w,
  F,
  y,
  S,
  C,
  name,
  oauthCallbackURL,
  f,
  l,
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
        <button
          data-element-id="mcps-store-detail-breadcrumb-button"
          onClick={() => {
            k(null);
            onDetailChange?.(false);
            O(false);
          }}
          className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:underline"
        >
          <Trans id="-45XiS" />
        </button>
        <span className="text-slate-600 dark:text-slate-400">/</span>
        <p className="text-slate-900 font-semibold dark:text-white">{w.name}</p>
      </div>
      <div className="flex-1 overflow-y-auto min-h-0 custom-scrollbar mb-8">
        <div className="flex items-start justify-between gap-4 mb-6 flex-wrap">
          <div className="flex items-start gap-3 flex-1">
            {getPluginIconUrl(w) ? (
              <img
                src={getPluginIconUrl(w)}
                alt={w.name}
                className="w-12 h-12 rounded-lg object-contain flex-shrink-0"
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
            ) : null}
            <div className="flex-1">
              <h3 className="text-xl font-semibold mb-1">{w.name}</h3>
              <p className="text-gray-600 dark:text-gray-400">{w.oneLiner}</p>
            </div>
          </div>
          <ThemedButton
            data-element-id="mcps-store-detail-install-button"
            onClick={() => F(w)}
            disabled={y}
            theme="slate"
            className="flex-shrink-0"
          >
            {y ? (
              <LoadingSpinner className="w-4 h-4 shrink-0" />
            ) : (
              <PlusIcon className="w-4 h-4 shrink-0" />
            )}
            <Trans id="TKQ7K-" />
          </ThemedButton>
        </div>
        <hr className="my-6" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-sm">
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">
                <Trans id="Nu4oKW" />
              </h4>
              <p className="text-gray-700 dark:text-gray-300">
                {w.description}
              </p>
            </div>
            {w.author || w.documentation || w.support || w.privacyPolicy ? (
              <div>
                <h4 className="font-semibold mb-1">
                  <Trans id="NCIYDF" />
                </h4>
                <div className="text-gray-700 dark:text-gray-300 flex flex-wrap items-center gap-2">
                  {w.author ? (
                    <ReactJsxRuntime.Fragment>
                      {w.author.url ? (
                        <a
                          data-element-id="mcps-store-detail-author-link"
                          href={w.author.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-500 hover:underline"
                        >
                          {w.author.name}
                        </a>
                      ) : (
                        <span>{w.author.name}</span>
                      )}
                    </ReactJsxRuntime.Fragment>
                  ) : null}
                  {(w.documentation || w.support || w.privacyPolicy) &&
                  w.author ? (
                    <span className="text-gray-400 dark:text-gray-500">•</span>
                  ) : null}
                  {w.documentation ? (
                    <ReactJsxRuntime.Fragment>
                      <a
                        data-element-id="mcps-store-detail-docs-link"
                        href={w.documentation}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-500 hover:underline"
                      >
                        <Trans id="TvY_XA" />
                      </a>
                      {(w.support || w.privacyPolicy) && (
                        <span className="text-gray-400 dark:text-gray-500">
                          •
                        </span>
                      )}
                    </ReactJsxRuntime.Fragment>
                  ) : null}
                  {w.support ? (
                    <ReactJsxRuntime.Fragment>
                      <a
                        data-element-id="mcps-store-detail-support-link"
                        href={(w.support.startsWith("mailto:"), w.support)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-500 hover:underline"
                      >
                        <Trans id="XYLcNv" />
                      </a>
                      {w.privacyPolicy && (
                        <span className="text-gray-400 dark:text-gray-500">
                          •
                        </span>
                      )}
                    </ReactJsxRuntime.Fragment>
                  ) : null}
                  {w.privacyPolicy ? (
                    <a
                      data-element-id="mcps-store-detail-privacy-link"
                      href={w.privacyPolicy}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 hover:underline"
                    >
                      <Trans id="LcET2C" />
                    </a>
                  ) : null}
                </div>
              </div>
            ) : null}
            <p className="px-3 py-2 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 rounded-md text-amber-800 dark:text-amber-300 text-sm font-medium">
              <Trans id="EJnRVT" />
            </p>
            {w.approvedClientsOnly ? (
              <div className="px-3 py-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-md">
                <button
                  data-element-id="mcps-store-detail-warning-toggle-button"
                  onClick={() => S(!C)}
                  className="w-full flex items-center gap-2 text-start"
                >
                  {C ? (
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
                </button>
                {C ? (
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
                        <div className="flex items-center gap-2">
                          <code className="flex-1 px-2 py-1 bg-white dark:bg-gray-800 border border-red-200 dark:border-red-600 rounded text-xs text-red-900 dark:text-red-100 break-all">
                            {oauthCallbackURL}
                          </code>
                          <CopyContentButton content={oauthCallbackURL} />
                        </div>
                      </div>
                    ) : null}
                    {w.documentation || w.support || w.author?.url ? (
                      <div className="text-red-800 dark:text-red-300 text-sm">
                        <span className="font-medium">
                          <Trans
                            id="4NtIm6"
                            values={{
                              connectorName: name,
                            }}
                          />{" "}
                        </span>
                        <div className="flex flex-wrap items-center gap-2 mt-1">
                          {w.documentation ? (
                            <ReactJsxRuntime.Fragment>
                              <a
                                data-element-id="mcps-store-detail-warning-docs-link"
                                href={w.documentation}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-red-600 dark:text-red-400 hover:underline"
                              >
                                <Trans id="TvY_XA" />
                              </a>
                              {(w.support || w.author?.url) && (
                                <span className="text-red-400 dark:text-red-500">
                                  •
                                </span>
                              )}
                            </ReactJsxRuntime.Fragment>
                          ) : null}
                          {w.support ? (
                            <ReactJsxRuntime.Fragment>
                              <a
                                data-element-id="mcps-store-detail-warning-support-link"
                                href={
                                  (w.support.startsWith("mailto:"), w.support)
                                }
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-red-600 dark:text-red-400 hover:underline"
                              >
                                <Trans id="XYLcNv" />
                              </a>
                              {w.author?.url && (
                                <span className="text-red-400 dark:text-red-500">
                                  •
                                </span>
                              )}
                            </ReactJsxRuntime.Fragment>
                          ) : null}
                          {w.author?.url ? (
                            <a
                              data-element-id="mcps-store-detail-warning-author-link"
                              href={w.author.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-red-600 dark:text-red-400 hover:underline"
                            >
                              {w.author.name ||
                                f({
                                  id: "VbeIOx",
                                })}
                            </a>
                          ) : null}
                        </div>
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
          <div className="space-y-4">
            {w.url ? (
              <div>
                <h4 className="font-semibold mb-1">
                  <Trans id="drkIWs" />
                </h4>
                <div className="text-gray-700 dark:text-gray-300">
                  <a
                    data-element-id="mcps-store-detail-url-link"
                    href={w.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline break-all"
                  >
                    {w.url}
                  </a>
                </div>
              </div>
            ) : null}
            {w.toolNames && w.toolNames.length > 0 ? (
              <div>
                <h4 className="font-semibold mb-2">
                  <Trans
                    id="zBszy4"
                    values={{
                      toolCount: l,
                    }}
                  />
                </h4>
                <div className="flex flex-wrap gap-2">
                  {(_ ? w.toolNames : w.toolNames.slice(0, 20)).map((e) => (
                    <span
                      className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-sm"
                      key={e}
                    >
                      {e}
                    </span>
                  ))}
                  {w.toolNames.length > 20 && !_ && (
                    <button
                      data-element-id="mcps-store-detail-show-all-tools-button"
                      onClick={() => O(true)}
                      className="px-2 py-1 text-gray-500 dark:text-gray-400 text-sm hover:text-blue-500 dark:hover:text-blue-400 hover:underline cursor-pointer"
                    >
                      <Trans
                        id="EuqigI"
                        values={{
                          hiddenToolCount: l - 20,
                        }}
                      />
                    </button>
                  )}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
