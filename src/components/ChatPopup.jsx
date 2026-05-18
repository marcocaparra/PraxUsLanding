import { useEffect, useRef, useState } from 'react';

const ETAPA_LABELS = {
  abertura: 'Abertura',
  validacao: 'Validação',
  explicacao_origem: 'Origem da dívida',
  esclarecimento_1: 'Esclarecimento',
  esclarecimento_2: 'Esclarecimento II',
  proposta_pagamento: 'Proposta de pagamento',
  detalhe_pagamento: 'Detalhe do pagamento',
  negociacao_desconto: 'Negociação',
  agendamento_pagamento: 'Agendamento',
  contorno_objecao_financeira: 'Contorno financeiro',
  validacao_pagamento: 'Validação de comprovante',
  risco_fraude: 'Proteção antifraude',
  opt_out: 'Contato pausado',
  pedido_atendente: 'Atendente humano',
  pedido_canal: 'Canal solicitado',
  consulta_terceiro: 'Consulta externa',
  baixa_friccao_1: 'Baixa fricção',
  baixa_friccao_2: 'Baixa fricção II',
  investigacao_neutra: 'Investigação',
  finalizado: 'Finalizado',
  reengajamento: 'Reengajamento',
  contesta_divida: 'Contesta dívida',
  proposta_parcial: 'Proposta parcial',
  de_escalada: 'De-escalada',
  encerramento_definitivo: 'Encerrado',
  follow_up_promessa: 'Acompanhamento',
};

const PERFIL_LABELS = {
  confusa: 'Confusa',
  confuso: 'Confuso',
  evasivo: 'Evasivo',
  receosa: 'Receosa',
  receoso: 'Receoso',
  perdido: 'Perdido',
  novo: 'Novo',
};

const METODO_LABELS = {
  pix: 'PIX',
  boleto: 'Boleto',
  parcelamento: 'Parcelamento',
};

const INTENCAO_CONFIG = {
  alta:  { label: 'Alta',  color: 'bg-[#e7f4ef] text-[#27664f]' },
  media: { label: 'Média', color: 'bg-[#fff8e1] text-[#7c5c00]' },
  baixa: { label: 'Baixa', color: 'bg-[#fdecef] text-[#ad3350]' },
};

// Probabilidade de resolução calculada a partir de etapa + intenção (sem chamada de backend)
const ETAPA_BASE_PCT = {
  abertura: 20,
  investigacao_neutra: 22,
  validacao: 30,
  explicacao_origem: 32,
  esclarecimento_1: 35,
  esclarecimento_2: 40,
  baixa_friccao_1: 14,
  baixa_friccao_2: 9,
  contorno_objecao_financeira: 48,
  validacao_pagamento: 82,
  risco_fraude: 6,
  opt_out: 3,
  pedido_atendente: 18,
  pedido_canal: 24,
  consulta_terceiro: 12,
  negociacao_desconto: 56,
  agendamento_pagamento: 62,
  proposta_pagamento: 67,
  detalhe_pagamento: 80,
  reengajamento: 22,
  contesta_divida: 15,
  proposta_parcial: 72,
  de_escalada: 8,
  encerramento_definitivo: 5,
  follow_up_promessa: 35,
  finalizado: 100,
};
const INTENCAO_BONUS = { alta: 14, media: 0, baixa: -10 };

function calcProbability(aiState) {
  if (!aiState || !aiState.etapa_atual) return null;
  if (aiState.etapa_atual === 'finalizado') return 100;
  if (['opt_out', 'encerramento_definitivo', 'risco_fraude'].includes(aiState.etapa_atual)) return 5;
  if (['de_escalada', 'contesta_divida', 'consulta_terceiro'].includes(aiState.etapa_atual)) return 12;
  if (['baixa_friccao_1', 'baixa_friccao_2', 'anti_abuso_evasao'].includes(aiState.etapa_atual)) return aiState.intencao_atual === 'alta' ? 24 : 14;
  if (aiState.etapa_atual === 'modo_sensivel') return 8;
  if (aiState.etapa_atual === 'acordo_parcial') return 72;
  if (aiState.etapa_atual === 'acordo_parcelado') return 86;
  const base = ETAPA_BASE_PCT[aiState.etapa_atual] ?? 20;
  const bonus = INTENCAO_BONUS[aiState.intencao_atual] ?? 0;
  return Math.min(99, Math.max(5, base + bonus));
}

function probabilityStyle(pct) {
  if (pct >= 100) return { bar: 'bg-[#27664f]', text: 'text-[#27664f]', bg: 'bg-[#e7f4ef]' };
  if (pct >= 65)  return { bar: 'bg-[#4431a0]', text: 'text-[#4431a0]', bg: 'bg-[#ede9ff]' };
  if (pct >= 38)  return { bar: 'bg-[#9a7c00]', text: 'text-[#7c5c00]', bg: 'bg-[#fff8e1]' };
  return                 { bar: 'bg-[#5d6885]', text: 'text-[#3d4a6b]', bg: 'bg-[#f0f2f9]' };
}

function ProbabilityMeter({ pct }) {
  if (pct === null) return null;
  const style = probabilityStyle(pct);
  const label = pct >= 100 ? 'Resolvido' : pct >= 65 ? 'Alta chance' : pct >= 38 ? 'Em negociação' : 'Abrindo canal';

  return (
    <div className={`rounded-[14px] px-4 py-3 ${style.bg}`}>
      <div className="flex items-center justify-between">
        <p className="font-inter text-[10px] font-semibold uppercase tracking-[0.18em] text-[#93a0c0]">
          Probabilidade de resolução
        </p>
        <span className={`font-display text-xl font-bold tabular-nums ${style.text}`}>
          {pct}%
        </span>
      </div>
      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-black/8">
        <div
          className={`h-full rounded-full transition-all duration-700 ${style.bar}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className={`mt-1 font-inter text-[11px] font-semibold ${style.text}`}>{label}</p>
    </div>
  );
}

function AiStatePanel({ aiState }) {
  if (!aiState) return null;

  const intencao = INTENCAO_CONFIG[aiState.intencao_atual];
  const probability = calcProbability(aiState);

  const rows = [
    { label: 'Perfil detectado', value: PERFIL_LABELS[aiState.perfil_detectado] || aiState.perfil_detectado || '—' },
    { label: 'Etapa atual', value: ETAPA_LABELS[aiState.etapa_atual] || aiState.etapa_atual || '—' },
    { label: 'Estratégia', value: aiState.estrategia_atual || '—' },
    { label: 'Método escolhido', value: METODO_LABELS[aiState.metodo_pagamento_escolhido] || aiState.metodo_pagamento_escolhido || '—' },
  ];

  return (
    <div className="mt-3 rounded-[18px] border border-[#e4e9f7] bg-[linear-gradient(180deg,rgba(255,255,255,0.97),rgba(244,247,255,0.94))] px-4 py-3 shadow-[0_8px_20px_rgba(16,25,56,0.06)]">
      <p className="mb-2 font-inter text-[10px] font-semibold uppercase tracking-[0.18em] text-[#4431a0]">
        DEMO — Estado interno da IA
      </p>
      <ProbabilityMeter pct={probability} />
      <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5">
        {rows.map(({ label, value }) => (
          <div key={label}>
            <p className="font-inter text-[10px] font-medium uppercase tracking-[0.1em] text-[#93a0c0]">{label}</p>
            <p className="font-inter text-xs font-semibold text-[#1b2750]">{value}</p>
          </div>
        ))}
      </div>
      {intencao ? (
        <div className="mt-2 flex items-center gap-2 border-t border-[#edf0fa] pt-2">
          <p className="font-inter text-[10px] font-medium uppercase tracking-[0.1em] text-[#93a0c0]">Intenção de pagamento</p>
          <span className={`rounded-full px-2 py-0.5 font-inter text-[10px] font-semibold ${intencao.color}`}>
            {intencao.label}
          </span>
        </div>
      ) : null}
      {aiState.resumo_conversa ? (
        <div className="mt-2 border-t border-[#edf0fa] pt-2">
          <p className="font-inter text-[10px] font-medium uppercase tracking-[0.1em] text-[#93a0c0]">Resumo</p>
          <p className="font-inter text-xs leading-5 text-[#5d6885]">{aiState.resumo_conversa}</p>
        </div>
      ) : null}
    </div>
  );
}

const ClockIcon = () => (
  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.8" />
    <path d="M12 6v6l4 2" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
  </svg>
);

function detectPaymentData(message) {
  if (!message || message.role !== 'assistant' || !message.content) return false;
  const text = message.content;
  const lower = text.toLowerCase();
  const hasBoletoCode = /\d{5}\.\d{5,6}/.test(text);
  const hasPixKey = /chave pix:\s*[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/i.test(text);
  const hasExplicitCode = lower.includes('código da 1ª parcela') || lower.includes('codigo da 1ª parcela') || lower.includes('cole o código') || lower.includes('cole o codigo');
  return hasBoletoCode || hasPixKey || hasExplicitCode;
}

function DemoControls({ canMarkPaid, onSimulateSilence, onMarkAsPaid, disabled }) {
  return (
    <div className="flex flex-wrap items-center gap-2 border-t border-[#e4e9f7] bg-white/70 px-4 py-2">
      <p className="font-inter text-[10px] font-semibold uppercase tracking-[0.14em] text-[#93a0c0]">Demo</p>
      <button
        className="flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#e4e9f7] bg-white px-3 py-1 font-inter text-xs font-medium text-[#5d6885] transition-all duration-150 hover:border-[#c0caeb] hover:text-[#1b2750]"
        disabled={disabled}
        onClick={() => onSimulateSilence(24)}
        title="Passa 24h na conversa — a IA retoma lembrando a cobrança"
        type="button"
      >
        <ClockIcon />
        Passar 24h
      </button>
      <button
        className="flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#e4e9f7] bg-white px-3 py-1 font-inter text-xs font-medium text-[#5d6885] transition-all duration-150 hover:border-[#c0caeb] hover:text-[#1b2750]"
        disabled={disabled}
        onClick={() => onSimulateSilence(50)}
        title="Passa 50h na conversa — a IA retoma com mais contexto"
        type="button"
      >
        <ClockIcon />
        Passar 50h
      </button>
      <button
        className={`flex min-h-[36px] items-center gap-1.5 rounded-full border px-3 py-1 font-inter text-xs font-medium transition ${
          canMarkPaid
            ? 'border-[#d9e8e4] bg-[#f7fcfa] text-[#27664f] hover:bg-[#e7f4ef]'
            : 'border-[#e4e9f7] bg-white text-[#b0bad4] cursor-not-allowed'
        }`}
        disabled={disabled || !canMarkPaid}
        onClick={onMarkAsPaid}
        title={canMarkPaid ? 'Envia /pago — registra o pagamento dos dados enviados' : 'Disponível apenas após a IA enviar chave PIX ou código de pagamento'}
        type="button"
      >
        <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24">
          <path d="M5 12.7L9 17l10-10" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </svg>
        Marcar como pago
      </button>
    </div>
  );
}

function MessageBubble({ message }) {
  if (message.role === 'divider') {
    return (
      <div className="flex items-center gap-2 py-1">
        <div className="h-px flex-1 bg-[#e4e9f7]" />
        <span className="font-inter text-[10px] font-semibold uppercase tracking-[0.14em] text-[#93a0c0]">
          {message.content}
        </span>
        <div className="h-px flex-1 bg-[#e4e9f7]" />
      </div>
    );
  }

  const isAssistant = message.role === 'assistant';
  const isRateLimited = message.isRateLimited;
  const isError = message.isError;

  let bubbleClass = '';
  if (isAssistant && isRateLimited) {
    bubbleClass = 'rounded-[18px] rounded-tl-[4px] bg-[linear-gradient(180deg,#fff8e1,#fff3cd)] text-[#7c5c00] border border-[#ffe082]';
  } else if (isAssistant && isError) {
    bubbleClass = 'rounded-[18px] rounded-tl-[4px] bg-[linear-gradient(180deg,#fff8fa,#fdecef)] text-[#ad3350] border border-[#f9c0cc]';
  } else if (isAssistant) {
    bubbleClass = 'rounded-[18px] rounded-tl-[4px] bg-white text-[#1b2750]';
  } else {
    bubbleClass = 'rounded-[18px] rounded-tr-[4px] bg-[linear-gradient(135deg,#4c35b5,#4431a0)] text-white';
  }

  return (
    <div className={`flex ${isAssistant ? 'justify-start' : 'justify-end'}`}>
      <div className={`max-w-[84%] px-4 py-3 shadow-[0_10px_24px_rgba(16,25,56,0.08)] ${bubbleClass}`}>
        <p style={{
          fontFamily: isAssistant ? "'Sora', sans-serif" : "'Manrope', sans-serif",
          fontWeight: 700,
          fontSize: '11px',
          color: isAssistant ? (isRateLimited ? '#a07800' : '#4431a0') : 'rgba(255,255,255,0.7)',
          lineHeight: 1.3,
        }}>
          {isAssistant ? (isRateLimited ? 'Limite de mensagens' : 'PraxUs AI') : 'Você'}
        </p>
        <p className="mt-1 text-sm leading-6" style={{ fontFamily: "'Manrope', sans-serif" }}>{message.content}</p>
        {message.safeFallback ? (
          <div className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-[#fdecef] px-2 py-0.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ad3350]" />
            <span className="font-inter text-[10px] font-semibold text-[#ad3350]">saída bloqueada</span>
          </div>
        ) : message.usou_fallback ? (
          <div className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-[#fff3e0] px-2 py-0.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#f57c00]" />
            <span className="font-inter text-[10px] font-semibold text-[#e65100]">modo seguro</span>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function ChatPopup({
  aiState,
  clientName,
  clientContext,
  expanded = false,
  fullHeight = false,
  isOpen,
  isAutomationRunning = false,
  isTyping,
  messages,
  onMarkAsPaid,
  onReset,
  onResetWithPromise,
  onSendMessage,
  onSimulateSilence,
  showAiStatePanel = true,
  showClientContext = true,
  statusMessage,
}) {
  const [draft, setDraft] = useState('');
  const [showResetMenu, setShowResetMenu] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);
  const resetMenuRef = useRef(null);
  const timeoutRef = useRef(null);
  const lastAssistantMessage = [...messages].reverse().find((message) => message.role === 'assistant');
  const canMarkPaid = detectPaymentData(lastAssistantMessage);

  useEffect(() => {
    if (!isOpen) return;
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [isOpen, messages, isTyping]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => { inputRef.current?.focus(); }, 220);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  // Fecha o menu de reiniciar ao clicar fora
  useEffect(() => {
    if (!showResetMenu) return;
    function handleClickOutside(e) {
      if (resetMenuRef.current && !resetMenuRef.current.contains(e.target)) {
        setShowResetMenu(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showResetMenu]);

  // Timeout de 30s quando a IA está respondendo
  useEffect(() => {
    if (isTyping) {
      setTimedOut(false);
      timeoutRef.current = window.setTimeout(() => setTimedOut(true), 30000);
    } else {
      setTimedOut(false);
      window.clearTimeout(timeoutRef.current);
    }
    return () => window.clearTimeout(timeoutRef.current);
  }, [isTyping]);

  if (!isOpen) return null;

  const handleSubmit = async (event) => {
    event.preventDefault();
    const value = draft.trim();
    if (!value || isAutomationRunning || (isTyping && !timedOut)) return;
    setDraft('');
    await onSendMessage(value);
  };

  return (
    <div className={`flex min-h-0 flex-col gap-3 ${fullHeight ? 'h-full' : ''}`}>
      <section className={`flex min-h-0 w-full flex-col overflow-hidden rounded-[28px] border border-white/60 bg-[linear-gradient(180deg,rgba(255,255,255,0.97),rgba(244,247,255,0.94))] shadow-[0_24px_56px_rgba(15,23,54,0.14)] backdrop-blur-xl ${fullHeight ? 'h-full' : expanded ? 'h-[620px] lg:h-[700px]' : 'h-[min(520px,80svh)]'}`}>
        <header className="flex items-center justify-between bg-[linear-gradient(135deg,#1b2d61,#4431a0)] px-5 py-4 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10">
              <img alt="PraxUs AI" className="h-6 w-6 object-contain brightness-0 invert" src="/favicon-praxus.png" />
            </div>
            <div>
              <p className="font-inter text-xs font-medium uppercase tracking-[0.12em] text-white/70">Chat de cobrança</p>
              <p className="font-inter text-base font-medium text-white">{clientName ? `Chat de ${clientName}` : 'PraxUs AI'}</p>
            </div>
          </div>
          {onReset ? (
            <div className="relative" ref={resetMenuRef}>
              <button
                className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 font-inter text-xs font-medium text-white/80 transition duration-150 hover:bg-white/20"
                onClick={() => setShowResetMenu((v) => !v)}
                title="Opções de reinício"
                type="button"
              >
                <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24">
                  <path d="M1 4v6h6M23 20v-6h-6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4-4.64 4.36A9 9 0 0 1 3.51 15" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
                Reiniciar
              </button>
              {showResetMenu && (
                <div
                  className="absolute right-0 top-full z-50 mt-2 w-60 overflow-hidden rounded-[14px] border border-[#e4e9f7] bg-white shadow-[0_8px_24px_rgba(16,25,56,0.14)]"
                  style={{ animation: 'wap-scale-in 0.22s cubic-bezier(0.22,1,0.36,1) both' }}
                >
                  <button
                    className="w-full px-4 py-3 text-left font-inter text-xs font-semibold text-[#1b2750] transition-colors duration-150 hover:bg-[#f4f7ff]"
                    onClick={() => { setShowResetMenu(false); onReset(); }}
                    type="button"
                  >
                    Nova conversa
                  </button>
                  {onResetWithPromise && (
                    <button
                      className="w-full border-t border-[#e4e9f7] px-4 py-3 text-left font-inter text-xs font-semibold text-[#1b2750] transition-colors duration-150 hover:bg-[#f4f7ff]"
                      onClick={() => { setShowResetMenu(false); onResetWithPromise(); }}
                      type="button"
                    >
                      Retomar promessa quebrada
                      <span className="mt-0.5 block font-inter text-[10px] font-normal text-[#93a0c0]">
                        Inicia como se uma data combinada já tivesse passado
                      </span>
                    </button>
                  )}
                </div>
              )}
            </div>
          ) : null}
        </header>


        <div className="border-b border-[#e4e9f7] bg-white/70 px-5 py-3">
          <p className="font-inter text-xs font-medium uppercase tracking-[0.12em] text-[#6f7b99]">{statusMessage}</p>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4" ref={scrollRef}>
          <div className="flex flex-col gap-3">
            {showClientContext && clientContext ? (
              <div className="rounded-[16px] border border-[#e4e9f7] bg-[#f4f7ff] px-4 py-3">
                <p className="font-inter text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4431a0]">Contexto da demo</p>
                <p className="mt-1 font-inter text-xs leading-5 text-[#5d6885]">{clientContext}</p>
              </div>
            ) : null}
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
            {isTyping && !timedOut ? (
              <div className="flex justify-start">
                <div className="rounded-[18px] rounded-tl-[4px] bg-white px-4 py-3 text-[#67738f] shadow-[0_10px_24px_rgba(16,25,56,0.08)]">
                  <p className="text-[11px] font-bold text-[#4431a0]" style={{ fontFamily: "'Sora', sans-serif" }}>PraxUs AI</p>
                  <div className="mt-1 flex items-center gap-1.5">
                    <span className="typing-dot h-2 w-2 rounded-full bg-[#4431a0]" />
                    <span className="typing-dot h-2 w-2 rounded-full bg-[#4431a0]" />
                    <span className="typing-dot h-2 w-2 rounded-full bg-[#4431a0]" />
                  </div>
                </div>
              </div>
            ) : null}
            {isTyping && timedOut ? (
              <div className="flex justify-start">
                <div className="rounded-[18px] rounded-tl-[4px] border border-[#f9c0cc] bg-[linear-gradient(180deg,#fff8fa,#fdecef)] px-4 py-3 shadow-[0_10px_24px_rgba(16,25,56,0.08)]">
                  <p className="text-[11px] font-bold text-[#ad3350]" style={{ fontFamily: "'Sora', sans-serif" }}>PraxUs AI</p>
                  <p className="mt-1 text-sm text-[#ad3350]" style={{ fontFamily: "'Manrope', sans-serif" }}>Houve um problema de conexão. Tente enviar novamente.</p>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <DemoControls
          canMarkPaid={canMarkPaid}
          disabled={isTyping || isAutomationRunning}
          onMarkAsPaid={onMarkAsPaid}
          onSimulateSilence={onSimulateSilence}
        />

        <form className="border-t border-[#e4e9f7] bg-white/88 p-4" onSubmit={handleSubmit}>
          <div className="flex items-center gap-3">
            <input
              className="font-inter h-12 flex-1 rounded-full border border-[#dbe2f5] bg-[#f8faff] px-4 text-sm text-[#17224c] outline-none transition placeholder:text-[#93a0c0] focus:border-[#b7c3ea] focus:bg-white"
              disabled={isAutomationRunning || (isTyping && !timedOut)}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={isAutomationRunning ? 'Quick Sim em andamento...' : 'Digite sua mensagem...'}
              ref={inputRef}
              value={draft}
            />
            <button
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[linear-gradient(135deg,#1b2d61,#4431a0)] text-white shadow-[0_14px_28px_rgba(27,45,97,0.24)] transition hover:brightness-[1.04] disabled:cursor-not-allowed disabled:opacity-60"
              disabled={isAutomationRunning || (isTyping && !timedOut) || !draft.trim()}
              type="submit"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24">
                <path d="M5 12h12M13 6l6 6-6 6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
              </svg>
            </button>
          </div>
        </form>
      </section>

      {showAiStatePanel ? <AiStatePanel aiState={aiState} /> : null}
    </div>
  );
}
