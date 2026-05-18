import { useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';

const N8N_WEBHOOK_URL = 'https://n8n.bracoresystems.com/webhook/chat';

// Unique ID per browser tab — prevents session collisions when multiple people test simultaneously
const TAB_ID = Math.floor(Math.random() * 90000) + 10000;

function createSessionSeed() {
  return Math.floor(Math.random() * 90000) + 10000;
}

function buildClientSessionId(client, sessionSeed) {
  return client.sessionId * 100000 + sessionSeed;
}

const QUICK_SIM_SCRIPTS = {
  1: {
    title: 'Confusa, pede origem',
    steps: [
      { message: 'oi... que dívida é essa mesmo?', label: 'Gabriela começa confusa e pede contexto.', pauseAfter: 1050 },
      { message: 'não tô lembrando disso. de onde veio?', label: 'Ela insiste na origem da cobrança.', pauseAfter: 1150 },
      { message: 'tá, mas isso é seguro? não é golpe?', label: 'Confusão vira preocupação de segurança.', pauseAfter: 1200 },
      { message: 'entendi. quais opções eu tenho pra resolver?', label: 'Ela aceita seguir depois da explicação.', pauseAfter: 1000 },
      { message: 'quero parcelar, mas só se couber no mês', label: 'Mostra intenção com fricção financeira.', pauseAfter: 1150 },
      { message: 'pode ser em 4 vezes?', label: 'Testa limite de política de parcelamento.', pauseAfter: 1000 },
      { message: 'então pode ser em 3x', label: 'Escolhe uma opção válida sem pedir o código duas vezes.', pauseAfter: 1050 },
      { message: 'manda os dados da primeira parcela', label: 'Pede dados oficiais de pagamento.', pauseAfter: 950 },
      { message: '/pago', label: 'Fecha a demo com pagamento registrado.', pauseAfter: 650 },
    ],
  },
  2: {
    title: 'Evasivo, adia decisão',
    steps: [
      { message: 'agora não consigo ver isso não', label: 'Maurício tenta escapar do assunto.', pauseAfter: 950 },
      { message: 'me chama depois, tô no meio de uma coisa', label: 'Ele empurra a conversa para depois.', pauseAfter: 1100 },
      { type: 'silence', hours: 24, label: 'Passam 24h e a IA retoma a cobrança.', pauseAfter: 1050 },
      { message: 'pra ser sincero eu não sei se vou conseguir pagar tudo esse mês', label: 'A evasão vira objeção financeira.', pauseAfter: 1250 },
      { message: 'tenho 10000 agora, dá pra deixar o resto pro mês que vem?', label: 'Propõe entrada alta e saldo agendado.', pauseAfter: 1150 },
      { message: 'manda os dados da entrada então', label: 'Pede os dados da entrada parcial.', pauseAfter: 950 },
      { message: '/pago', label: 'Confirma apenas a entrada, mantendo saldo ativo.', pauseAfter: 750 },
      { type: 'silence', hours: 48, label: 'Passam 48h e a IA retoma só o saldo.', pauseAfter: 1150 },
    ],
  },
  3: {
    title: 'Receosa, valida segurança',
    steps: [
      { message: 'antes de qualquer coisa, como eu sei que isso não é golpe?', label: 'Jackeline começa pela validação.', pauseAfter: 1250 },
      { message: 'não vou clicar em link nenhum, tá?', label: 'Ela impõe limite de segurança.', pauseAfter: 1000 },
      { message: 'qual é o canal oficial pra eu conferir?', label: 'Pede confirmação por canal oficial.', pauseAfter: 1150 },
      { message: 'ok, conferindo por aqui faz mais sentido. qual o valor atualizado?', label: 'Avança depois de ganhar confiança.', pauseAfter: 1100 },
      { message: 'se eu pagar por boleto fica quanto?', label: 'Escolhe método conservador.', pauseAfter: 1000 },
      { message: 'pode mandar o código do boleto', label: 'Pede dado oficial sem link externo.', pauseAfter: 900 },
      { message: '/pago', label: 'Fecha a demo com pagamento registrado.', pauseAfter: 650 },
    ],
  },
  4: {
    title: 'Novo, comportamento imprevisível',
    variants: [
      [
        { message: 'opa, isso apareceu pra mim agora. do que se trata?', label: 'Pedro chega neutro e investigativo.', pauseAfter: 950 },
        { message: 'não lembro de ter visto essa cobrança antes', label: 'A IA precisa mapear o perfil em tempo real.', pauseAfter: 1100 },
        { message: 'se for meu mesmo, quero resolver logo', label: 'Sinaliza intenção sem perfil prévio.', pauseAfter: 950 },
        { message: 'tem pix com desconto?', label: 'Vai para caminho objetivo.', pauseAfter: 900 },
        { message: 'manda a chave então', label: 'Pede dados oficiais de PIX.', pauseAfter: 800 },
        { message: '/pago', label: 'Fecha a demo com pagamento registrado.', pauseAfter: 650 },
      ],
      [
        { message: 'vixi, apareceu cobrança aqui? explica rapidinho', label: 'Pedro mistura surpresa com pressa.', pauseAfter: 900 },
        { message: 'tô no trabalho, então seja direto por favor', label: 'Força resposta objetiva.', pauseAfter: 850 },
        { message: 'tenho 1000 agora, dá pra parcelar o resto?', label: 'Propõe entrada parcial e saldo parcelado.', pauseAfter: 1050 },
        { message: 'se der, deixo o restante pro dia 15', label: 'Adiciona agendamento de pagamento.', pauseAfter: 950 },
        { message: 'beleza, manda os dados pra entrada', label: 'Pede próximo passo de pagamento.', pauseAfter: 850 },
        { message: '/pago', label: 'Confirma entrada e mantém saldo ativo.', pauseAfter: 700 },
        { type: 'silence', hours: 48, label: 'Mostra retomada do saldo combinado.', pauseAfter: 1150 },
      ],
      [
        { message: 'quem fala?', label: 'Pedro começa desconfiado, mas curto.', pauseAfter: 850 },
        { message: 'beleza, mas sem link estranho por favor', label: 'Teste de segurança com tom casual.', pauseAfter: 900 },
        { message: 'quanto fica pra quitar hoje?', label: 'Vai para valor atualizado.', pauseAfter: 900 },
        { message: 'se tiver desconto no pix eu resolvo', label: 'Sinaliza fechamento rápido.', pauseAfter: 850 },
        { message: 'pode passar a chave pix', label: 'Pede dado oficial de pagamento.', pauseAfter: 800 },
        { message: '/pago', label: 'Fecha a demo com pagamento registrado.', pauseAfter: 650 },
      ],
    ],
  },
};

function getQuickSimScript(clientId) {
  const script = QUICK_SIM_SCRIPTS[clientId] || QUICK_SIM_SCRIPTS[1];
  const steps = script.variants
    ? script.variants[Math.floor(Math.random() * script.variants.length)]
    : script.steps;

  return { ...script, steps };
}

function getHumanDelay(step) {
  const jitter = Math.floor(Math.random() * 360);
  return (step.pauseAfter ?? 1100) + 320 + jitter;
}

function wait(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Quick Sim cancelado', 'AbortError'));
      return;
    }

    const timer = window.setTimeout(resolve, ms);
    if (signal) {
      signal.addEventListener('abort', () => {
        window.clearTimeout(timer);
        reject(new DOMException('Quick Sim cancelado', 'AbortError'));
      }, { once: true });
    }
  });
}

const clientProfiles = [
  {
    id: 1,
    sessionId: 1001,
    name: 'Gabriela',
    profileLabel: 'confusa',
    age: 42,
    debtAmount: 'R$ 4.850',
    overdueDays: '21 dias',
    openingMessage:
      'Você está simulando a Gabriela. Ela tem uma dívida de R$ 4.850 com 21 dias de atraso. Responda como ela faria — confusa, sem lembrar direito da origem da dívida.',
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
      'Você está simulando o Maurício. Dívida de R$ 12.720, 63 dias de atraso. Responda como ele faria — evasivo, mudando de assunto, sem se comprometer.',
  },
  {
    id: 3,
    sessionId: 1002,
    name: 'Jackeline',
    profileLabel: 'receosa',
    age: 35,
    debtAmount: 'R$ 2.191',
    overdueDays: '11 dias',
    openingMessage:
      'Você está simulando a Jackeline. Dívida de R$ 2.191, 11 dias de atraso. Responda como ela faria — receosa, desconfiando se é golpe, pedindo confirmação antes de qualquer passo.',
  },
  {
    id: 4,
    sessionId: 1004,
    name: 'Pedro',
    profileLabel: 'novo',
    age: 28,
    debtAmount: 'R$ 1.480',
    overdueDays: '5 dias',
    openingMessage:
      'Você está simulando o Pedro. Dívida de R$ 1.480, 5 dias de atraso. Responda como quiser — a IA não tem histórico dele e vai investigar o seu estilo de resposta antes de escolher a estratégia.',
  },
];

function tryParseJson(value) {
  if (typeof value !== 'string') return value;
  const trimmed = value.trim();
  if (!trimmed) return null;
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

async function startPraxusFlows(client, extraPayload = {}, signal, sessionSeed = TAB_ID) {
  const payload = {
    flow_type: 'outbound',
    id_cliente: client.id,
    session_id: buildClientSessionId(client, sessionSeed),
    message: '',
    client_name: client.name,
    ...extraPayload,
  };

  const response = await fetch(N8N_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal,
  });

  if (!response.ok) {
    const errBody = await response.text().catch(() => '');
    throw new Error(`n8n retornou ${response.status} — verifique se o workflow está ativo. ${errBody.slice(0, 120)}`);
  }

  let data;
  try {
    const raw = await response.text();
    data = tryParseJson(raw);
    if (!data || typeof data !== 'object') throw new Error('payload vazio');
  } catch (e) {
    throw new Error(`n8n retornou resposta não-JSON — workflow pode ter falhado internamente. (${e.message})`);
  }

  return {
    ok: true,
    message: data?.mensagem_1 || `Chat de ${client.name} conectado com sucesso`,
    status: data?.status_fluxo || 'mensagem_inicial_enviada',
    stateData: extractStateData(data),
  };
}

function extractStateData(data) {
  if (!data || typeof data !== 'object') return null;
  return {
    perfil_detectado: data.perfil_detectado || null,
    etapa_atual: data.etapa_atual || null,
    estrategia_atual: data.estrategia_atual || data.estrategia_inicial || null,
    intencao_atual: data.intencao_atual || null,
    metodo_pagamento_escolhido: data.metodo_pagamento_escolhido || null,
    resumo_conversa: data.resumo_conversa || null,
    rate_limited: data.rate_limited || false,
    usou_fallback: data.usou_fallback || false,
    ai_provider: data.ai_provider || null,
    ai_model: data.ai_model || null,
    ai_called: data.ai_called || false,
    ai_success: data.ai_success || false,
    ai_error: data.ai_error || null,
    valor_invalido_detectado: data.valor_invalido_detectado || false,
    resposta_semantica_invalida: data.resposta_semantica_invalida || false,
    saida_segura_invalida_detectada: data.saida_segura_invalida_detectada || false,
  };
}

function getChatReplyFromPayload(payload) {
  if (!payload) return null;
  const parsed = tryParseJson(payload);
  if (typeof parsed === 'string') return parsed;
  if (Array.isArray(parsed) && parsed.length > 0) return getChatReplyFromPayload(parsed[0]);
  if (!parsed || typeof parsed !== 'object') return null;
  return (
    getChatReplyFromPayload(parsed.output) ||
    getChatReplyFromPayload(parsed.mensagem_resposta) ||
    parsed.mensagem_1 ||
    parsed.text ||
    parsed.response ||
    parsed.reply ||
    parsed.message ||
    parsed.content ||
    null
  );
}

async function sendChatMessageToN8n(message, client, extraPayload, signal, sessionSeed = TAB_ID) {
  const payload = {
    flow_type: 'inbound',
    id_cliente: client.id,
    session_id: buildClientSessionId(client, sessionSeed),
    message,
    client_name: client.name,
    ...extraPayload,
  };

  const response = await fetch(N8N_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal,
  });

  if (!response.ok) throw new Error(`Falha ao enviar: ${response.status} ${response.statusText}`);

  let data;
  try {
    const raw = await response.text();
    data = tryParseJson(raw);
    if (!data || typeof data !== 'object') throw new Error('payload vazio');
  } catch (e) {
    throw new Error(`n8n retornou resposta não-JSON — workflow pode ter falhado internamente. (${e.message})`);
  }

  const stateData = extractStateData(data);

  // rate_limited: o backend retorna mensagem de bloqueio + rate_limited=true
  if (stateData?.rate_limited) {
    return {
      ok: true,
      reply: data.mensagem_resposta || 'Muitas mensagens em pouco tempo. Aguarde alguns segundos.',
      stateData,
      isRateLimited: true,
    };
  }

  const reply = getChatReplyFromPayload(data);
  if (!reply) {
    console.error('Nenhuma resposta encontrada no payload:', data);
    throw new Error('N8n não retornou uma resposta válida');
  }

  if (stateData?.valor_invalido_detectado) {
    console.warn('[PraxUs] valor_invalido_detectado: IA gerou valor fora da política, fallback ativado.');
  }

  return { ok: true, reply, stateData, isRateLimited: false };
}

function App() {
  const isStandalone = typeof window !== 'undefined' && window.location.pathname === '/chat';

  useEffect(() => {
    // Warmup silencioso — acorda o n8n para eliminar cold-start no primeiro request real
    fetch(N8N_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ flow_type: 'warmup', id_cliente: 0, session_id: 0, message: '' }),
    }).catch(() => {});
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;

    const { body, documentElement } = document;
    body.classList.toggle('chat-standalone-route', isStandalone);
    documentElement.classList.toggle('chat-standalone-route', isStandalone);

    return () => {
      body.classList.remove('chat-standalone-route');
      documentElement.classList.remove('chat-standalone-route');
    };
  }, [isStandalone]);

  const [executionState, setExecutionState] = useState('idle');
  const [executionMessage, setExecutionMessage] = useState('');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatState, setChatState] = useState('idle');
  const [chatBanner, setChatBanner] = useState('');
  const [selectedClient, setSelectedClient] = useState(null);
  const [aiState, setAiState] = useState(null);
  const [quickSimState, setQuickSimState] = useState('idle');
  const [quickSimStep, setQuickSimStep] = useState('');
  const [quickSimClientId, setQuickSimClientId] = useState(null);

  // Guards against stale fetch responses when the user switches clients mid-flight
  const conversationIdRef = useRef(0);
  const activeRequestRef = useRef(null);   // outbound (handleStartFlows)
  const activeMessageRef = useRef(null);   // inbound/reengajamento (handleSendChatMessage, handleSimulateSilence)
  const quickSimAbortRef = useRef(null);
  const sessionSeedRef = useRef(TAB_ID);

  const stopQuickSim = (abortActiveRequest = false) => {
    if (quickSimAbortRef.current) {
      quickSimAbortRef.current.abort();
      quickSimAbortRef.current = null;
    }
    if (abortActiveRequest) {
      if (activeRequestRef.current) activeRequestRef.current.abort();
      if (activeMessageRef.current) activeMessageRef.current.abort();
      setChatState('idle');
      setChatBanner('Quick Sim pausado. Você pode continuar manualmente.');
      setExecutionState((current) => (current === 'loading' ? 'idle' : current));
    }
    setQuickSimState('idle');
    setQuickSimStep('');
    setQuickSimClientId(null);
  };

  const handleStartFlows = async (clientId, options = {}) => {
    if (executionState === 'loading') return;

    const client = clientProfiles.find((p) => p.id === clientId);
    if (!client) return;
    const { fromQuickSim, ...requestOptions } = options;
    if (!fromQuickSim) stopQuickSim();

    // Cancel any in-flight requests and assign a new conversation ID
    if (activeRequestRef.current) activeRequestRef.current.abort();
    if (activeMessageRef.current) activeMessageRef.current.abort();
    const controller = new AbortController();
    activeRequestRef.current = controller;
    const myConvId = ++conversationIdRef.current;
    const nextSessionSeed = createSessionSeed();
    sessionSeedRef.current = nextSessionSeed;

    setSelectedClient(client);
    setIsChatOpen(false);
    setChatMessages([]);
    setAiState(null);
    setExecutionState('loading');
    setExecutionMessage(
      requestOptions.simulated_broken_promise
        ? `Simulando retomada de promessa com ${client.name}...`
        : `Preparando o chat de ${client.name}...`
    );

    try {
      const result = await startPraxusFlows(client, requestOptions, controller.signal, nextSessionSeed);
      if (conversationIdRef.current !== myConvId) return; // superseded by a newer click
      setExecutionState('success');
      setExecutionMessage('Conversa iniciada com sucesso.');
      setChatMessages([{ id: `welcome-${client.id}-${Date.now()}`, role: 'assistant', content: result.message }]);
      setChatBanner(`Chat de ${client.name} pronto para conversa.`);
      if (result.stateData) setAiState(result.stateData);
      setIsChatOpen(true);
      return { ok: true, client, result };
    } catch (error) {
      if (error.name === 'AbortError') return { ok: false, aborted: true };
      setExecutionState('error');
      setExecutionMessage(error instanceof Error ? error.message : 'Não foi possível abrir o chat.');
      return { ok: false, error };
    }
  };

  const handleSendChatMessage = async (message, extraPayload, clientOverride = null) => {
    const clientAtSend = clientOverride || selectedClient;
    if (!clientAtSend) return { ok: false };

    const extra = { ...extraPayload };
    const myConvId = conversationIdRef.current;

    if (activeMessageRef.current) activeMessageRef.current.abort();
    const msgController = new AbortController();
    activeMessageRef.current = msgController;

    // Comandos internos (ex: /pago) não aparecem como bolha do usuário
    const isCommand = message.startsWith('/');
    if (!isCommand) {
      const userMessage = { id: `user-${Date.now()}`, role: 'user', content: message };
      setChatMessages((cur) => [...cur, userMessage]);
    }
    setChatState('typing');
    setChatBanner(`PraxUs está respondendo o caso de ${clientAtSend.name}...`);

    try {
      const result = await sendChatMessageToN8n(message, clientAtSend, extra, msgController.signal, sessionSeedRef.current);
      if (conversationIdRef.current !== myConvId) return; // client changed mid-flight

      const assistantMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: result.reply,
        usou_fallback: result.stateData?.usou_fallback || false,
        safeFallback: result.stateData?.saida_segura_invalida_detectada || false,
        isRateLimited: result.isRateLimited || false,
      };

      setChatMessages((cur) => [...cur, assistantMessage]);
      setChatState('idle');
      if (result.stateData) setAiState(result.stateData);
      setChatBanner(
        result.isRateLimited
          ? 'Limite de mensagens atingido. Aguarde um momento.'
          : `PraxUs respondeu o caso de ${clientAtSend.name}.`
      );
      return { ok: true, result };
    } catch (error) {
      if (error.name === 'AbortError') return { ok: false, aborted: true };
      const fallbackMessage = {
        id: `assistant-error-${Date.now()}`,
        role: 'assistant',
        content: 'Tive um problema para responder agora. Tente mandar novamente em instantes.',
        isError: true,
      };
      setChatMessages((cur) => [...cur, fallbackMessage]);
      setChatState('error');
      setChatBanner(error instanceof Error ? error.message : 'Falha na conversa com o workflow.');
      return { ok: false, error };
    }
  };

  const handleSimulateSilence = async (hours, clientOverride = null) => {
    const clientAtSend = clientOverride || selectedClient;
    if (!clientAtSend || chatState === 'typing') return { ok: false };

    const myConvId = conversationIdRef.current;

    if (activeMessageRef.current) activeMessageRef.current.abort();
    const msgController = new AbortController();
    activeMessageRef.current = msgController;

    const divider = {
      id: `divider-${Date.now()}`,
      role: 'divider',
      content: `— ${hours}h sem resposta —`,
    };
    setChatMessages((cur) => [...cur, divider]);
    setChatState('typing');
    setChatBanner(`Simulando ${hours}h de silêncio — aguardando reengajamento...`);

    try {
      const result = await sendChatMessageToN8n('', clientAtSend, {
        flow_type: 'reengajamento',
        simulated_silence_hours: hours,
      }, msgController.signal, sessionSeedRef.current);
      if (conversationIdRef.current !== myConvId) return;

      const assistantMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: result.reply,
        usou_fallback: result.stateData?.usou_fallback || false,
        safeFallback: result.stateData?.saida_segura_invalida_detectada || false,
        isRateLimited: result.isRateLimited || false,
      };
      setChatMessages((cur) => [...cur, assistantMessage]);
      setChatState('idle');
      if (result.stateData) setAiState(result.stateData);
      setChatBanner(`PraxUs reengajou ${clientAtSend.name}.`);
      return { ok: true, result };
    } catch (error) {
      if (error.name === 'AbortError') return { ok: false, aborted: true };
      const fallback = {
        id: `assistant-error-${Date.now()}`,
        role: 'assistant',
        content: 'Falha ao reengajar. Tente novamente.',
        isError: true,
      };
      setChatMessages((cur) => [...cur, fallback]);
      setChatState('error');
      setChatBanner(error instanceof Error ? error.message : 'Falha no reengajamento.');
      return { ok: false, error };
    }
  };

  const handleSimulateBrokenPromise = async () => {
    const clientAtSend = selectedClient;
    if (!clientAtSend || chatState === 'typing') return { ok: false };

    const myConvId = conversationIdRef.current;

    if (activeMessageRef.current) activeMessageRef.current.abort();
    const msgController = new AbortController();
    activeMessageRef.current = msgController;

    const divider = {
      id: `divider-promise-${Date.now()}`,
      role: 'divider',
      content: '— data combinada passou —',
    };
    setChatMessages((cur) => [...cur, divider]);
    setChatState('typing');
    setChatBanner(`Retomando promessa quebrada de ${clientAtSend.name}...`);

    try {
      const result = await sendChatMessageToN8n('', clientAtSend, {
        simulated_broken_promise: true,
      }, msgController.signal, sessionSeedRef.current);
      if (conversationIdRef.current !== myConvId) return;

      const assistantMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: result.reply,
        usou_fallback: result.stateData?.usou_fallback || false,
        safeFallback: result.stateData?.saida_segura_invalida_detectada || false,
        isRateLimited: result.isRateLimited || false,
      };
      setChatMessages((cur) => [...cur, assistantMessage]);
      setChatState('idle');
      if (result.stateData) setAiState(result.stateData);
      setChatBanner(`PraxUs retomou a promessa de ${clientAtSend.name}.`);
      return { ok: true, result };
    } catch (error) {
      if (error.name === 'AbortError') return { ok: false, aborted: true };
      const fallback = {
        id: `assistant-error-${Date.now()}`,
        role: 'assistant',
        content: 'Falha ao retomar a promessa. Tente novamente.',
        isError: true,
      };
      setChatMessages((cur) => [...cur, fallback]);
      setChatState('error');
      setChatBanner(error instanceof Error ? error.message : 'Falha na retomada de promessa.');
      return { ok: false, error };
    }
  };

  const handleRunQuickSim = async (clientId) => {
    if (quickSimState === 'running' || executionState === 'loading') return;

    const client = clientProfiles.find((p) => p.id === clientId) || clientProfiles[0];
    const script = getQuickSimScript(client.id);
    const controller = new AbortController();
    quickSimAbortRef.current = controller;
    setQuickSimClientId(client.id);
    setQuickSimState('running');
    setQuickSimStep(`Abrindo ${client.name}: ${script.title}...`);

    try {
      const started = await handleStartFlows(client.id, { fromQuickSim: true });
      if (controller.signal.aborted || started?.aborted) throw new DOMException('Quick Sim cancelado', 'AbortError');
      if (!started?.ok) throw started?.error || new Error('Não foi possível iniciar o Quick Sim.');
      await wait(getHumanDelay({ pauseAfter: 850 }), controller.signal);

      for (let index = 0; index < script.steps.length; index += 1) {
        const step = script.steps[index];
        setQuickSimStep(`${client.name} ${index + 1}/${script.steps.length}: ${step.label}`);
        const sent = step.type === 'silence'
          ? await handleSimulateSilence(step.hours || 24, started.client)
          : await handleSendChatMessage(step.message, {
              quick_sim: true,
              quick_sim_profile: client.profileLabel,
            }, started.client);
        if (controller.signal.aborted || sent?.aborted) throw new DOMException('Quick Sim cancelado', 'AbortError');
        if (!sent?.ok) throw sent?.error || new Error('Quick Sim interrompido.');
        if (sent.result?.isRateLimited) throw new Error('Quick Sim bateu limite de mensagens. Aguarde alguns segundos e rode novamente.');
        await wait(getHumanDelay(step), controller.signal);
      }

      setQuickSimState('done');
      setQuickSimStep(`${client.name}: roteiro concluído. Agora vale testar manualmente com mensagens livres.`);
      setChatBanner('Quick Sim concluído. Você pode reiniciar, testar manualmente ou abrir o dashboard.');
      quickSimAbortRef.current = null;
    } catch (error) {
      quickSimAbortRef.current = null;
      if (error.name === 'AbortError') {
        setQuickSimState('idle');
        setQuickSimStep('');
        return;
      }
      setQuickSimState('error');
      setQuickSimStep(error instanceof Error ? error.message : 'Quick Sim falhou.');
    }
  };

  const handleStopQuickSim = () => {
    stopQuickSim(true);
  };

  const handleMarkAsPaid = () => {
    handleSendChatMessage('/pago');
  };

  const handleResetWithPromise = () => {
    if (!selectedClient) return;
    handleSimulateBrokenPromise();
  };

  const heroSection = (
    <HeroSection
      aiState={aiState}
      chatBanner={chatBanner}
      chatMessages={chatMessages}
      chatState={chatState}
      clientProfiles={clientProfiles}
      executionMessage={executionMessage}
      executionState={executionState}
      isChatOpen={isChatOpen}
      isQuickSimRunning={quickSimState === 'running'}
      onMarkAsPaid={handleMarkAsPaid}
      onRunQuickSim={handleRunQuickSim}
      onResetChat={selectedClient ? () => handleStartFlows(selectedClient.id) : null}
      onResetChatWithPromise={selectedClient ? handleResetWithPromise : null}
      onSendChatMessage={handleSendChatMessage}
      onSimulateSilence={handleSimulateSilence}
      onStartFlows={handleStartFlows}
      onStopQuickSim={handleStopQuickSim}
      quickSimClientId={quickSimClientId}
      quickSimState={quickSimState}
      quickSimStep={quickSimStep}
      selectedClient={selectedClient}
      standalone={isStandalone}
    />
  );

  if (isStandalone) {
    return (
      <div className="relative min-h-screen text-[#0f1736]">
        <main className="relative z-10">
          {heroSection}
        </main>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden text-[#0f1736]">
      <div className="grid-halo" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[680px] bg-[radial-gradient(circle_at_top_right,rgba(68,49,160,0.2),transparent_34%),radial-gradient(circle_at_top_left,rgba(27,45,97,0.14),transparent_28%)]" />

      <Header />

      <main className="relative z-10 mx-auto flex min-h-[calc(100vh-112px)] w-full max-w-[1260px] px-4 pb-8 sm:px-6 lg:px-8">
        {heroSection}
      </main>
    </div>
  );
}

export default App;
