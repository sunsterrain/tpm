import * as React from "react";
import "../MessageContent.jsx";
import { IsHttpUrl } from "../state/IsHttpUrl.jsx";
import { Trans } from "@lingui/react";
import { ResponseCitationsToggleButton } from "../components/layout/ResponseCitationsToggleButton.jsx";
import { ResponseCitationsList } from "../components/layout/ResponseCitationsList.jsx";
import { ResponseCitationsLink } from "../components/links/ResponseCitationsLink.jsx";
export function ResponseCitationsToggleButtonView({ citations }) {
  let [isOpen, setIsOpen] = React.useState(false);
  return (
    <details
      open={isOpen}
      className="text-slate-900 dark:text-white mb-1 text-sm"
    >
      <ResponseCitationsToggleButton
        onClick={(event) => {
          event.preventDefault();
          setIsOpen((previousIsOpen) => !previousIsOpen);
        }}
      >
        <span>
          <Trans id="u7yVRn" />
        </span>
        <span
          className={`transition-transform transform ${isOpen ? "rotate-0" : "-rotate-90"}`}
        >
          ▼
        </span>
      </ResponseCitationsToggleButton>
      <ResponseCitationsList>
        {citations.map((citation, index) => (
          <div className="flex items-center space-x-2" key={index}>
            <div className="text-gray-700 dark:text-gray-300">{index + 1}:</div>
            <ResponseCitationsLink
              data-element-key={citation.url}
              href={IsHttpUrl(citation.url) ? citation.url : void 0}
              target="_blank"
              rel="noopener noreferrer"
            >
              {citation.title}
            </ResponseCitationsLink>
          </div>
        ))}
      </ResponseCitationsList>
    </details>
  );
}
