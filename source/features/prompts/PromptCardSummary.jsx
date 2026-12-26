import { Box } from "../../shared/ui/Box.jsx";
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

import { HexagonCircleIcon } from "../../shared/icons/HexagonCircleIcon.jsx";
import { PromptLibraryIcon } from "../../shared/icons/PromptLibraryIcon.jsx";
import { FavoritePromptButton, OwnPromptActions } from "./PromptCardActions.jsx";
import { UsePromptButton } from "./UsePromptButton.jsx";
import { countPromptParts } from "./promptList.ts";

/** Title of a prompt card with its counts; in the list layout also the actions. */
export function PromptCardSummary({
  promptListLayout,
  prompt,
  i18n,
  toggleFavorite,
  ownActions,
  applyPrompt,
}) {
  const { numVars, numAgents, numQueue } = countPromptParts(prompt.prompt);
  return (
    <SplitRow gap="4">
      <VariableRow
        justifySm={promptListLayout === "list" ? "start" : undefined}
        wSm={promptListLayout === "list" ? "auto" : undefined}
      >
        <PromptCardTitle>
          {prompt.titleMsg ? i18n._(prompt.titleMsg) : prompt.title}
        </PromptCardTitle>
        {numVars > 0 || numAgents > 0 || numQueue > 0 ? (
          <PromptPartCounts numVars={numVars} numAgents={numAgents} numQueue={numQueue} />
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
          <FavoritePromptButton prompt={prompt} toggleFavorite={toggleFavorite} />
          {prompt.isOrgPrompt ? null : <OwnPromptActions {...ownActions} />}
          <Box ms="2">
            <UsePromptButton prompt={prompt} applyPrompt={applyPrompt} />
          </Box>
        </PromptLibraryPromptRowActionsPanel>
      ) : null}
    </SplitRow>
  );
}

function PromptPartCounts({ numVars, numAgents, numQueue }) {
  return (
    <VariableSection>
      {numVars > 0 ? (
        <PromptPartCount icon={HexagonCircleIcon} count={numVars}>
          {numVars === 1 ? (
            <Trans id="48CuDM" /* variable */ />
          ) : (
            <Trans id="_AB7hm" /* variables */ />
          )}
        </PromptPartCount>
      ) : null}
      {numAgents > 0 ? (
        <PromptPartCount icon={ChatbotIcon} count={numAgents}>
          {numAgents === 1 ? <Trans id="fcYF58" /* agent */ /> : <Trans id="ftfADk" /* agents */ />}
        </PromptPartCount>
      ) : null}
      {numQueue > 0 ? (
        <PromptPartCount icon={PromptLibraryIcon} count={numQueue}>
          <Trans id="E3ezcL" /* queue */ />
        </PromptPartCount>
      ) : null}
    </VariableSection>
  );
}

function PromptPartCount({ icon: Icon, count, children }) {
  return (
    <Row textSize="xs" gapX="1">
      <Icon className="w-3 h-3" />
      {count} {children}
    </Row>
  );
}
