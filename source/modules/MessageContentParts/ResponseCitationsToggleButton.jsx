import { useState } from "react";
import "../MessageContent.jsx";
import { IsHttpUrl } from "../state/IsHttpUrl.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { GrayBodyBlock } from "../components/common/GrayBodyBlock.jsx";
export function ResponseCitationsToggleButton({ citations }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <details
      open={isOpen}
      className="text-slate-900 dark:text-white mb-1 text-sm"
    >
      <summary
        data-element-id="response-citations-toggle-button"
        onClick={(event) => {
          event.preventDefault();
          setIsOpen((previousIsOpen) => !previousIsOpen);
        }}
        className="dark:hover:bg-white/20 dark:active:bg-white/25 hover:bg-slate-900/20 active:bg-slate-900/25 cursor-pointer inline-flex px-2 py-1 rounded-md border border-slate-400 dark:border-slate-600 transition-colors gap-2 items-center justify-center"
      >
        <span>
          <Trans id="u7yVRn" /* Sources: */ />
        </span>
        <span
          className={`transition-transform transform ${isOpen ? "rotate-0" : "-rotate-90"}`}
        >
          ▼
        </span>
      </summary>
      <Stack
        data-element-id="response-citations-list"
        mt="1"
        className="border-s-2 ps-4"
        pt="2"
        space="1"
      >
        {citations.map((citation, index) => (
          <Row spaceX="2" key={index}>
            <GrayBodyBlock>{index + 1}:</GrayBodyBlock>
            <a
              data-element-id="response-citations-link"
              data-element-key={citation.url}
              href={IsHttpUrl(citation.url) ? citation.url : undefined}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 dark:text-slate-400 text-sm hover:underline hover:!text-blue-500"
            >
              {citation.title}
            </a>
          </Row>
        ))}
      </Stack>
    </details>
  );
}
