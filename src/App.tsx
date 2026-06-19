import {VaniraCallBox} from '@vanira/sdk';
import {useNavigate} from 'react-router-dom';

const agentId = import.meta.env.VITE_VANIRA_AGENT_ID as string;
const apiKey = import.meta.env.VITE_VANIRA_PK_KEY as string;

export default function App() {
  const navigate = useNavigate();

  if (!agentId || !apiKey) {
    return (
      <main style={{padding: 24, fontFamily: 'system-ui'}}>
        <h1>Vanira starter</h1>
        <p>
          Copy <code>.env.example</code> to <code>.env</code> and set your agent ID + publishable
          key.
        </p>
      </main>
    );
  }

  return (
    <main style={{minHeight: '100vh', padding: 24, fontFamily: 'system-ui'}}>
      <h1>My voice app</h1>
      <p>Tap the voice pill to talk to your agent.</p>
      <VaniraCallBox
        backendUrl='https://api.vanira.io'
        agentId={agentId}
        apiKey={apiKey}
        onNavigate={path => navigate(path)}
      />
    </main>
  );
}
