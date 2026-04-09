import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';

const N8N_WEBHOOK_URL = '';

async function startPraxusFlows() {
  const payload = {
    source: 'praxus-ai-landing',
    triggeredAt: new Date().toISOString(),
    flow: 'adaptive-collection-demo',
  };

  if (!N8N_WEBHOOK_URL) {
    await new Promise((resolve) => {
      window.setTimeout(resolve, 1600);
    });

    return {
      ok: true,
      mode: 'demo',
      message: 'Execução iniciada',
    };
  }

  // Insira aqui a URL do webhook do n8n quando quiser ligar a ação ao fluxo real.
  const response = await fetch(N8N_WEBHOOK_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error('Falha ao iniciar os fluxos.');
  }

  return {
    ok: true,
    mode: 'webhook',
    message: 'Fluxos iniciados com sucesso',
  };
}

function App() {
  const [executionState, setExecutionState] = useState('idle');
  const [executionMessage, setExecutionMessage] = useState('');

  const handleStartFlows = async () => {
    if (executionState === 'loading') {
      return;
    }

    setExecutionState('loading');
    setExecutionMessage('Preparando estratégia, canais e sequência de cobrança...');

    try {
      const result = await startPraxusFlows();
      setExecutionState('success');
      setExecutionMessage(result.message);
    } catch (error) {
      setExecutionState('error');
      setExecutionMessage(error instanceof Error ? error.message : 'Não foi possível iniciar a execução.');
    }
  };

  return (
    <div className="relative overflow-hidden text-[#0f1736]">
      <div className="grid-halo" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[680px] bg-[radial-gradient(circle_at_top_right,rgba(68,49,160,0.2),transparent_34%),radial-gradient(circle_at_top_left,rgba(27,45,97,0.14),transparent_28%)]" />

      <Header />

      <main className="relative z-10 mx-auto flex min-h-[calc(100vh-112px)] w-full max-w-[1260px] px-4 pb-8 sm:px-6 lg:px-8">
        <HeroSection
          executionMessage={executionMessage}
          executionState={executionState}
          onStartFlows={handleStartFlows}
        />
      </main>
    </div>
  );
}

export default App;
