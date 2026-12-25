import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import {
  VariableRow,
  PromptCardTitle,
  VariableSection,
  PromptLibraryPromptRowActionsPanel,
} from "./PromptLibraryElements.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Trans } from "@lingui/react";
import { ChatbotIcon } from "../../shared/icons/ChatbotIcon.jsx";
import { i18n as CoreI18n } from "@lingui/core";
import { StarFilledIcon } from "../../shared/icons/StarFilledIcon.jsx";
import { StarOutlineIcon } from "../../shared/icons/StarOutlineIcon.jsx";

export function PromptCardSummary({
  promptListLayout,
  prompt,
  i18n,
  numVars,
  numAgents,
  numQueue,
  HexagonIcon,
  LibraryIcon,
  renderButton,
  toggleFavorite,
  getButton,
  renderEditPromptButton,
  renderConfirmationButton,
  renderPromptActions,
}) {
  return (
    <SplitRow gap="4">
      <VariableRow className={promptListLayout === "list" ? "sm:w-auto sm:justify-start" : ""}>
        <PromptCardTitle>
          {prompt.titleMsg ? i18n._(prompt.titleMsg) : prompt.title}
        </PromptCardTitle>
        {numVars > 0 || numAgents > 0 || numQueue > 0 ? (
          <VariableSection>
            {numVars > 0 ? (
              <Row textSize="xs" gapX="1">
                <HexagonIcon className="w-3 h-3" />
                {numVars}{" "}
                {numVars === 1 ? (
                  <Trans id="48CuDM" /* variable */ />
                ) : (
                  <Trans id="_AB7hm" /* variables */ />
                )}
              </Row>
            ) : null}
            {numAgents > 0 ? (
              <Row textSize="xs" gapX="1">
                <ChatbotIcon className="w-3 h-3" />
                {numAgents}{" "}
                {numAgents === 1 ? (
                  <Trans id="fcYF58" /* agent */ />
                ) : (
                  <Trans id="ftfADk" /* agents */ />
                )}
              </Row>
            ) : null}
            {numQueue > 0 ? (
              <Row textSize="xs" gapX="1">
                <LibraryIcon className="w-3 h-3" />
                {numQueue} <Trans id="E3ezcL" /* queue */ />
              </Row>
            ) : null}
          </VariableSection>
        ) : null}
      </VariableRow>
      {promptListLayout === "list" ? (
        <PromptLibraryPromptRowActionsPanel
          data-element-id="prompt-library-prompt-row-actions-panel"
          data-element-key={prompt.id}
          onClick={(event) => {
            event.stopPropagation();
          }}
        >
          {renderButton({
            elementId: "prompt-library-favorite-button",
            tooltipContent: prompt?.favoritedAt
              ? CoreI18n._({
                  id: "oGlwk-" /* Unfavorite */,
                })
              : CoreI18n._({
                  id: "6Ki4Pv" /* Favorite */,
                }),
            iconClassName: prompt?.favoritedAt
              ? "!text-yellow-500 dark:group-hover:!text-yellow-500"
              : "",
            icon: prompt.favoritedAt ? StarFilledIcon : StarOutlineIcon,
            onClick: () => toggleFavorite(prompt),
          })}
          {prompt.isOrgPrompt ? null : (
            <>
              {getButton({
                prompt,
              })}
              {renderEditPromptButton({
                prompt,
              })}
              {renderConfirmationButton({
                prompt,
              })}
            </>
          )}
          <div className="ms-2">
            {renderPromptActions({
              prompt,
            })}
          </div>
        </PromptLibraryPromptRowActionsPanel>
      ) : null}
    </SplitRow>
  );
}
