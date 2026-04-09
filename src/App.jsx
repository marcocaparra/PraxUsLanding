import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';

const N8N_FLOW_WEBHOOK_URL = 'https://n8n.bracoresystems.com/webhook/chat';
const N8N_CHAT_WEBHOOK_URL = 'https://n8n.bracoresystems.com/webhook/chat';

const clientProfiles = [
  {
    id: 1,
    sessionId: 1001,
    name: 'Gabriela',
    profileLabel: 'confusa',
    age: 42,
    debtAmount: 'R$ 4.800',
    overdueDays: '21 dias',
    openingMessage:
      'Você está simulando a Gabriela. Ela tem uma dívida de R$ 4.800 com 21 dias de atraso. Posso começar essa conversa como se estivéssemos em um aplicativo de mensagem.',
  },
  {
    id: 2,
    sessionId: 1003,
    name: 'Maurício',
    profileLabel: 'evasivo',
    age: 51,
    debtAmount: 'R$ 12.720',
    overdueDays: '63 dias',
    openingMessage:
      'Você está simulando o Maurício. Ele tem uma dívida de R$ 12.720 com 63 dias de atraso. Posso seguir essa conversa como se estivéssemos em um canal como WhatsApp ou Telegram.',
  },
  {
    id: 3,
    sessionId: 1002,
    name: 'Jackeline',
    profileLabel: 'receosa',
    age: 35,
    debtAmount: 'R$ 2.190',
    overdueDays: '11 dias',
    openingMessage:
      'Você está simulando a Jackeline. Ela tem uma dívida de R$ 2.190 com 11 dias de atraso. Posso conduzir essa conversa como se fosse uma cobrança por aplicativo de mensagem.',
  },
];

function tryParseJson(value) {
  if (typeof value !== 'string') {
    return value;
  }

  const trimmed = value.trim();
  if (!trimmed) {
    return null;
  }

  const withoutMarkdown = trimmed
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  try {
    return JSON.parse(withoutMarkdown);
  } catch (e) {
    console.error('JSON parse error:', e, 'Original:', trimmed.substring(0, 100));
    return value;
  }
}

async function startPraxusFlows(client) {
  const payload = {
    flow_type: 'outbound',
    id_cliente: client.id,
    session_id: client.sessionId,
    message: '',
    client_name: client.name,
    perfil_inicial_demo: client.profileLabel,
  };

  if (!N8N_FLOW_WEBHOOK_URL) {
    await new Promise((resolve) => {
      window.setTimeout(resolve, 900);
    });

    return {
      ok: true,
      mode: 'demo',
      message: `Chat de ${client.name} pronto para teste`,
    };
  }

  const response = await fetch(N8N_FLOW_WEBHOOK_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Falha ao iniciar os fluxos: ${response.status} ${response.statusText}`);
  }

  let responseData;
  try {
    responseData = await response.json();
  } catch (parseError) {
    console.error('Erro ao fazer parse da resposta do n8n:', parseError);
    throw new Error('Resposta inválida do n8n ao iniciar fluxo');
  }

  const data = tryParseJson(responseData);

  return {
    ok: true,
    mode: 'webhook',
    message: data?.mensagem_1 || `Chat de ${client.name} conectado com sucesso`,
    status: data?.status_fluxo || 'mensagem_inicial_enviada',
  };
}

function getChatReplyFromPayload(payload) {
  if (!payload) {
    return null;
  }

  const parsedPayload = tryParseJson(payload);

  if (typeof parsedPayload === 'string') {
    return parsedPayload;
  }

  if (Array.isArray(parsedPayload) && parsedPayload.length > 0) {
    return getChatReplyFromPayload(parsedPayload[0]);
  }

  if (!parsedPayload || typeof parsedPayload !== 'object') {
    return null;
  }

  return (
    getChatReplyFromPayload(parsedPayload.output) ||
    getChatReplyFromPayload(parsedPayload.mensagem_resposta) ||
    parsedPayload.mensagem_1 ||
    parsedPayload.text ||
    parsedPayload.response ||
    parsedPayload.reply ||
    parsedPayload.message ||
    parsedPayload.content ||
    null
  );
}

async function sendChatMessageToN8n(message, client) {
  if (!N8N_CHAT_WEBHOOK_URL) {
    await new Promise((resolve) => {
      window.setTimeout(resolve, 950);
    });

    return {
      ok: true,
      reply:
        message.toLowerCase().includes('fluxo')
          ? `Posso seguir com a simulação de cobrança do ${client.name}, priorizando canal, abordagem e próxima ação recomendada.`
          : `Perfeito. Posso continuar a conversa do ${client.name} daqui e transformar isso em uma próxima ação de cobrança.`,
    };
  }

  const response = await fetch(N8N_CHAT_WEBHOOK_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      flow_type: 'inbound',
      id_cliente: client.id,
      session_id: client.sessionId,
      message,
      client_name: client.name,
      perfil_inicial_demo: client.profileLabel,
    }),
  });

  if (!response.ok) {
    throw new Error(`Falha ao enviar a mensagem para o n8n: ${response.status} ${response.statusText}`);
  }

  let responseData;
  try {
    responseData = await response.json();
  } catch (parseError) {
    console.error('Erro ao fazer parse da resposta do n8n:', parseError);
    throw new Error('Resposta inválida do n8n (JSON inválido)');
  }

  const data = tryParseJson(responseData);
  const reply = getChatReplyFromPayload(data);

  if (!reply) {
    console.error('Nenhuma resposta encontrada no payload:', data);
    throw new Error('N8n não retornou uma resposta válida');
  }

  return {
    ok: true,
    reply,
  };
}

function App() {
  const [executionState, setExecutionState] = useState('idle');
  const [executionMessage, setExecutionMessage] = useState('');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatState, setChatState] = useState('idle');
  const [chatBanner, setChatBanner] = useState('');
  const [selectedClient, setSelectedClient] = useState(null);

  const handleStartFlows = async (clientId) => {
    if (executionState === 'loading') {
      return;
    }

    const client = clientProfiles.find((profile) => profile.id === clientId);

    if (!client) {
      return;
    }

    setSelectedClient(client);
    setIsChatOpen(false);
    setChatMessages([]);
    setExecutionState('loading');
    setExecutionMessage(`Preparando o chat de ${client.name}...`);

    try {
      const result = await startPraxusFlows(client);
      setExecutionState('success');
      setExecutionMessage('Conversa iniciada com sucesso.');
      setChatMessages([
        {
          id: `welcome-${client.id}-${Date.now()}`,
          role: 'assistant',
          content: result.message,
        },
      ]);
      setChatBanner(`Chat de ${client.name} pronto para conversa.`);
      setIsChatOpen(true);
    } catch (error) {
      setExecutionState('error');
      setExecutionMessage(error instanceof Error ? error.message : 'Não foi possível abrir o chat.');
    }
  };

  const handleSendChatMessage = async (message) => {
    if (!selectedClient) {
      return;
    }

    const userMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: message,
    };

    setChatMessages((current) => [...current, userMessage]);
    setChatState('typing');
    setChatBanner(`PraxUs está respondendo o caso de ${selectedClient.name}...`);

    try {
      const result = await sendChatMessageToN8n(message, selectedClient);
      const assistantMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: result.reply,
      };

      setChatMessages((current) => [...current, assistantMessage]);
      setChatState('idle');
      setChatBanner(`PraxUs respondeu o caso de ${selectedClient.name}.`);
    } catch (error) {
      const fallbackMessage = {
        id: `assistant-error-${Date.now()}`,
        role: 'assistant',
        content: 'Tive um problema para responder agora. Tente mandar novamente em instantes.',
      };

      setChatMessages((current) => [...current, fallbackMessage]);
      setChatState('error');
      setChatBanner(error instanceof Error ? error.message : 'Falha na conversa com o workflow.');
    }
  };

  return (
    <div className="relative overflow-hidden text-[#0f1736]">
      <div className="grid-halo" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[680px] bg-[radial-gradient(circle_at_top_right,rgba(68,49,160,0.2),transparent_34%),radial-gradient(circle_at_top_left,rgba(27,45,97,0.14),transparent_28%)]" />

      <Header />

      <main className="relative z-10 mx-auto flex min-h-[calc(100vh-112px)] w-full max-w-[1260px] px-4 pb-8 sm:px-6 lg:px-8">
        <HeroSection
          chatBanner={chatBanner}
          chatMessages={chatMessages}
          chatState={chatState}
          clientProfiles={clientProfiles}
          executionMessage={executionMessage}
          executionState={executionState}
          isChatOpen={isChatOpen}
          onSendChatMessage={handleSendChatMessage}
          onStartFlows={handleStartFlows}
          selectedClient={selectedClient}
        />
      </main>
    </div>
  );
}

export default App;
