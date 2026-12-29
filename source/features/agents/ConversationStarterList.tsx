import { NoneText } from "./ui/NoneText.tsx";

import { BorderedCard } from "./ui/BorderedCard.tsx";
import type { Agent } from "../../shared/types";

/** The questions offered at the start of a chat with the agent. */
export function ConversationStarterList({ character }: { character: Agent }) {
  return (
    <div className="flex flex-col pb-5 gap-5">
      {character.conversationStarters?.length ? (
        <div className="space-y-4">
          {character.conversationStarters.map((conversationStarter, index) => (
            <BorderedCard key={conversationStarter.id}>
              <div>
                <p className="mt-1">{conversationStarter.text}</p>
              </div>
            </BorderedCard>
          ))}
        </div>
      ) : (
        <NoneText as="div" />
      )}
    </div>
  );
}
