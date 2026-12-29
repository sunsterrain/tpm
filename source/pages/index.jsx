import "../application/startup/runStartupMigrations.ts";
import { ChatWorkspace } from "../features/workspace/ChatWorkspace.tsx";
import { PublicChatGate } from "../features/chat/sharing/PublicChatGate.tsx";
import { SuspendedOrganization } from "../features/organization/SuspendedOrganization.tsx";

export default function HomePage(props) {
  const config = props.serverHostConfig;
  if (config?.orgSuspended) return <SuspendedOrganization />;
  if (!config?.publicChatSession) return <ChatWorkspace {...props} />;
  return (
    <PublicChatGate
      verifyURL={config.publicChatSession.verifyURL}
      allowMemberLogin={!!config.publicModeAllowLogin}
    >
      <ChatWorkspace {...props} />
    </PublicChatGate>
  );
}
