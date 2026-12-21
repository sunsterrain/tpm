import {
  ChatWorkspace,
  PublicChatGate,
  SuspendedOrganization,
} from "../modules/ChatPage";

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
