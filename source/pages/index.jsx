import "../application/startup/runStartupMigrations.js";
import { ChatWorkspace } from "../features/workspace/ChatWorkspace.jsx";
import { PublicChatGate } from "../features/chat/sharing/PublicChatGate.jsx";
import { SuspendedOrganization } from "../features/organization/SuspendedOrganization.jsx";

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
