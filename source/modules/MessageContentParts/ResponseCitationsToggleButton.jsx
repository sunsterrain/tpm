import { useState } from "react";
import "../MessageContent.jsx";
import { IsHttpUrl } from "../state/IsHttpUrl.jsx";
import { Trans } from "@lingui/react";

import { Row } from "../components/ui/Row.jsx";
import { GrayBodyBlock } from "../components/common/GrayBodyBlock.jsx";

import {
  ResponseCitationsLink,
  ResponseCitationsList,
  ResponseCitationsToggle,
} from "./ResponseCitationsToggleButtonElements.jsx";
export function ResponseCitationsToggleButton({ citations }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <details
      open={isOpen}
      className="text-slate-900 dark:text-white mb-1 text-sm"
    >
      <ResponseCitationsToggle
        data-element-id="response-citations-toggle-button"
        onClick={(event) => {
          event.preventDefault();
          setIsOpen((previousIsOpen) => !previousIsOpen);
        }}
      >
        <span>
          <Trans id="u7yVRn" /* Sources: */ />
        </span>
        <span
          className={`transition-transform transform ${isOpen ? "rotate-0" : "-rotate-90"}`}
        >
          ▼
        </span>
      </ResponseCitationsToggle>
      <ResponseCitationsList data-element-id="response-citations-list">
        {citations.map((citation, index) => (
          <Row spaceX="2" key={index}>
            <GrayBodyBlock>{index + 1}:</GrayBodyBlock>
            <ResponseCitationsLink
              data-element-id="response-citations-link"
              data-element-key={citation.url}
              href={IsHttpUrl(citation.url) ? citation.url : undefined}
              target="_blank"
              rel="noopener noreferrer"
            >
              {citation.title}
            </ResponseCitationsLink>
          </Row>
        ))}
      </ResponseCitationsList>
    </details>
  );
}
