import * as NextRouter from "next/router";
import * as React from "react";
import {
  DATA_URL_PATTERN,
  TEXT_MIME_PATTERN,
  PERCENT_ENCODED_SPLIT_PATTERN,
  PERCENT_ENCODED_BYTE_PATTERN,
} from "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function InitialContextErrorDialogView({
  findCharacterByID,
  userCharactersLoaded,
  onInitialSystemMessageLoaded,
  onNewChatRequested,
}) {
  let n = (0, NextRouter.useRouter)(),
    [i, r] = React.useState(false),
    l = React.useRef(null),
    { query } = n;
  React.useEffect(() => {
    let { initialContextURL, agent, chatTitle } = query;
    if (!initialContextURL) {
      l.current = null;
      return;
    }
    if (l.current === initialContextURL || !userCharactersLoaded) return;
    l.current = initialContextURL;
    let u = ((e) => {
      let t =
        "string" == typeof e ? e.trimStart().match(DATA_URL_PATTERN) : null;
      if (!t) return null;
      let [, s, a] = t,
        [n, ...i] = s.split(";").map((e) => e.trim());
      if (!("" === n || TEXT_MIME_PATTERN.test(n))) return null;
      let r = i.at(-1)?.toLowerCase() === "base64";
      try {
        var l;
        let e,
          t,
          s = ((e) => {
            let textEncoder = new TextEncoder(),
              s = [];
            for (let a of e.split(PERCENT_ENCODED_SPLIT_PATTERN))
              if (PERCENT_ENCODED_BYTE_PATTERN.test(a))
                s.push(parseInt(a.slice(1), 16));
              else for (let e of textEncoder.encode(a)) s.push(e);
            return Uint8Array.from(s);
          })(a),
          n = r
            ? ((l = new TextDecoder().decode(s)),
              (e = atob(l.replaceAll(" ", "+"))),
              Uint8Array.from(e, (e) => e.charCodeAt(0)))
            : s;
        return new TextDecoder(
          ((t = i.find((e) => /^charset=/i.test(e))),
          t?.slice(8).replace(/^"(.*)"$/, "$1") || "utf-8"),
        ).decode(n);
      } catch {
        return null;
      }
    })(initialContextURL);
    if (null === u) {
      console.error(
        "Unsupported initialContextURL, only text data URLs are supported",
      );
      r(true);
    } else {
      onInitialSystemMessageLoaded(u);
      let t = agent && findCharacterByID(agent);
      onNewChatRequested({
        clonedChat: {
          chatTitle,
          messages: [],
          preview: i18n._({
            id: "hIQkLb",
          }),
          createdAt: new Date(),
          updatedAt: new Date(),
          syncedAt: null,
          character: t,
        },
        character: t,
      });
    }
    n.replace(
      {
        pathname: "/",
      },
      void 0,
      {
        shallow: true,
      },
    );
  }, [
    query,
    n,
    findCharacterByID,
    onInitialSystemMessageLoaded,
    userCharactersLoaded,
  ]);
  return (
    <ReactJsxRuntime.Fragment>
      <AppDialog
        data-element-id="initial-context-error-dialog"
        open={i}
        setOpen={r}
        showCloseButton={false}
        wide={true}
      >
        <h2 className="text-center text-xl font-bold flex items-center justify-center space-x-2">
          <span>
            <Trans id="O7Pt9v" />
          </span>
        </h2>
        <div className="my-2 text-center text-sm">
          <Trans id="W4JNTJ" />
        </div>
        <div className="mt-6 text-center gap-2 flex items-center justify-center">
          <button
            data-element-id="initial-context-error-close-button"
            onClick={() => r(false)}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 space-x-1 disabled:bg-gray-500"
          >
            <span>
              <Trans id="76gPWk" />
            </span>
          </button>
        </div>
      </AppDialog>
    </ReactJsxRuntime.Fragment>
  );
}
