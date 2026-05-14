import { ChatPopup } from './ChatPopup';

function ExecutionStatus({ state, message }) {
  if (state === 'idle') return null;

  if (state === 'loading') {
    return (
      <div className="flex items-center gap-3 rounded-[20px] border border-[#e4e9f7] bg-white/92 px-4 py-3">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#cdd6f4] border-t-[#4431a0]" />
        <p className="text-sm font-medium text-[#31406b]">{message}</p>
      </div>
    );
  }

  const success = state === 'success';

  return (
    <div className={`rounded-[20px] border px-4 py-3 ${success ? 'border-[#d9e8e4] bg-[#f7fcfa]' : 'border-[#f0d9e0] bg-[#fff8fa]'}`}>
      <div className="flex items-start gap-3">
        <div className={`mt-0.5 flex h-8 w-8 items-center justify-center rounded-full ${success ? 'bg-[#e7f4ef] text-[#27664f]' : 'bg-[#fdecef] text-[#ad3350]'}`}>
          {success ? (
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24">
              <path d="M5 12.7L9 17l10-10" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          ) : (
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24">
              <path
                d="M12 8v4m0 4h.01M10.29 3.86l-7 12.12A2 2 0 0 0 5 19h14a2 2 0 0 0 1.71-3.02l-7-12.12a2 2 0 0 0-3.42 0Z"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
              />
            </svg>
          )}
        </div>
        <div>
          <p className="text-sm font-semibold text-[#101938]">{message}</p>
          <p className="mt-1 text-xs leading-5 text-[#67738f]">
            {success
              ? 'O chat já está liberado para teste e pronto para seguir com a conversa de cobrança.'
              : 'Verifique se o workflow está importado e ativo no n8n.'}
          </p>
        </div>
      </div>
    </div>
  );
}

function QuickSimControls({ activeClientId, clientProfiles, disabled, onRun, onStop, state, step }) {
  const isRunning = state === 'running';
  const isDone = state === 'done';
  const isError = state === 'error';
  const statusText = step || 'Opcional: rode uma conversa curta, depois deixe os jurados testarem livremente.';

  return (
    <div className="text-center">
      <div className={`inline-flex max-w-full flex-col items-center gap-2 rounded-[18px] border px-3 py-2 sm:flex-row ${
        isError
          ? 'border-[#f0d9e0] bg-[#fff8fa]'
          : isDone
          ? 'border-[#d9e8e4] bg-[#f7fcfa]'
          : 'border-[#e4e9f7] bg-white/58'
      }`}>
        <p className="font-inter text-[10px] font-semibold uppercase tracking-[0.14em] text-[#93a0c0]">
          Quick Sim opcional
        </p>
        <div className="flex flex-wrap justify-center gap-1.5">
          {clientProfiles.map((client) => {
            const isActive = activeClientId === client.id;

            return (
              <button
                className={`rounded-full border px-2.5 py-1 font-inter text-[11px] font-semibold transition ${
                  isActive
                    ? 'border-[#bfcaf2] bg-[#ede9ff] text-[#4431a0]'
                    : 'border-[#e4e9f7] bg-white text-[#5d6885] hover:border-[#c9d2ef] hover:text-[#1b2750]'
                } disabled:cursor-not-allowed disabled:opacity-55`}
                disabled={disabled || isRunning}
                key={client.id}
                onClick={() => onRun(client.id)}
                title={`Rodar simulação guiada de ${client.name}`}
                type="button"
              >
                {client.name}
              </button>
            );
          })}
        </div>
        {isRunning ? (
          <button
            className="rounded-full border border-[#f0d9e0] bg-white px-2.5 py-1 font-inter text-[11px] font-semibold text-[#ad3350] transition hover:bg-[#fdecef]"
            onClick={onStop}
            type="button"
          >
            Parar
          </button>
        ) : null}
      </div>
      {(step || isError || isDone) ? (
        <p className={`mx-auto mt-1.5 max-w-[620px] font-inter text-[11px] leading-5 ${
          isError ? 'text-[#ad3350]' : isDone ? 'text-[#27664f]' : 'text-[#6f7b99]'
        }`}>
          {statusText}
        </p>
      ) : null}
    </div>
  );
}

export function HeroSection({
  aiState,
  chatBanner,
  chatMessages,
  chatState,
  clientProfiles,
  executionMessage,
  executionState,
  isChatOpen,
  isQuickSimRunning,
  onMarkAsPaid,
  onRunQuickSim,
  onResetChat,
  onResetChatWithPromise,
  onSendChatMessage,
  onSimulateSilence,
  onStartFlows,
  onStopQuickSim,
  quickSimClientId,
  quickSimState,
  quickSimStep,
  selectedClient,
  standalone = false,
}) {
  if (standalone) {
    return (
      <section className="min-h-screen w-full bg-[radial-gradient(circle_at_top_right,rgba(68,49,160,0.1),transparent_36%),linear-gradient(180deg,#f8faff,#f3f6ff)] px-4 pb-8 pt-6 sm:px-6 lg:px-8" id="top">
        <div className="mx-auto flex max-w-[1260px] flex-col gap-6">

          {/* Cabeçalho */}
          <div className="text-center">
            <a className="inline-flex items-center gap-2.5" href="/">
              <img alt="PraxUs AI" className="h-8 w-8 rounded-xl object-contain" src="/praxus-logo.png" />
              <p className="font-display text-[1.1rem] font-semibold tracking-[-0.04em] text-[#101938]">
                PraxUs <span className="text-[#4431a0]">AI</span>
              </p>
            </a>
            <h1 className="mt-4 font-display text-[1.7rem] font-semibold tracking-[-0.04em] text-[#101938] sm:text-[2rem]">
              Demonstração de cobrança com IA
            </h1>
            <p className="mx-auto mt-2 max-w-[560px] text-sm leading-7 text-[#5d6885] sm:text-base">
              Escolha um perfil de devedor abaixo para iniciar uma simulação real. A IA adapta o canal, o tom e a estratégia automaticamente.
            </p>
          </div>

          {/* Seleção de perfil */}
          <div className="rounded-[28px] border border-[#e4e9f7] bg-white/92 p-5 shadow-[0_8px_32px_rgba(16,25,56,0.07)] sm:p-6">
            <p className="mb-4 text-center font-inter text-xs font-semibold uppercase tracking-[0.18em] text-[#4431a0]">
              Iniciar fluxo como:
            </p>
            <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
              {clientProfiles.map((client) => {
                const isSelected = selectedClient?.id === client.id;
                return (
                  <button
                    className={`min-w-0 cursor-pointer rounded-[20px] border px-4 py-4 text-left transition duration-300 hover:-translate-y-0.5 hover:scale-[1.01] ${
                      isSelected
                        ? 'border-[#bfcaf2] bg-[linear-gradient(180deg,#f6f4ff,#eef2ff)] shadow-[0_16px_32px_rgba(68,49,160,0.16)]'
                        : 'border-[#e4e9f7] bg-white shadow-[0_4px_16px_rgba(15,23,54,0.05)] hover:border-[#cfd8f0] hover:shadow-[0_12px_28px_rgba(15,23,54,0.1)]'
                    }`}
                    key={client.id}
                    onClick={() => onStartFlows(client.id)}
                    type="button"
                  >
                    <p className="font-display text-base font-semibold tracking-[-0.02em] text-[#101938]">
                      {client.name}
                    </p>
                    <p className="mt-0.5 font-inter text-xs italic text-[#7080a0]">
                      {client.profileLabel}
                    </p>
                    <p className="mt-2 font-inter text-xs leading-5 text-[#5d6885]">
                      {client.debtAmount} · {client.overdueDays} de atraso
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-4">
              <ExecutionStatus message={executionMessage} state={executionState} />
            </div>
          </div>

          {/* Área do chat */}
          {isChatOpen ? (
            <div className="rounded-[28px] border border-[#e4e9f7] bg-white shadow-[0_8px_32px_rgba(16,25,56,0.07)]">
              <ChatPopup
                aiState={aiState}
                clientName={selectedClient?.name}
                clientContext={selectedClient?.openingMessage}
                expanded
                isAutomationRunning={isQuickSimRunning}
                isOpen={isChatOpen}
                isTyping={chatState === 'typing'}
                messages={chatMessages}
                onMarkAsPaid={onMarkAsPaid}
                onReset={onResetChat}
                onResetWithPromise={onResetChatWithPromise}
                onSendMessage={onSendChatMessage}
                onSimulateSilence={onSimulateSilence}
                showAiStatePanel={false}
                showClientContext={false}
                statusMessage={chatBanner}
              />
            </div>
          ) : (
            <div className="flex min-h-[320px] items-center justify-center rounded-[28px] border border-[#e4e9f7] bg-[radial-gradient(circle_at_top,rgba(68,49,160,0.06),transparent_52%)] p-8 text-center">
              <div className="max-w-[480px]">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[linear-gradient(135deg,#352483,#4431a0)]">
                  <svg className="h-7 w-7 text-white" fill="none" viewBox="0 0 24 24">
                    <path d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
                  </svg>
                </div>
                <p className="font-display text-xl font-semibold text-[#101938]">
                  Escolha um perfil acima para começar
                </p>
                <p className="mx-auto mt-2 max-w-[360px] text-sm leading-7 text-[#5d6885]">
                  A conversa abrirá aqui assim que você selecionar um devedor. Cada perfil usa um tom e estratégia diferentes.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className={`section-shell gradient-stroke my-4 flex w-full min-w-0 items-center px-4 py-6 sm:px-8 sm:py-9 lg:px-12 lg:py-10 ${standalone ? 'rounded-[34px] sm:rounded-[44px]' : 'rounded-[28px] sm:rounded-[38px]'}`} id="top">
      <div className="pointer-events-none absolute left-0 top-0 h-52 w-52 rounded-full bg-[#4431a0]/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-56 w-56 rounded-full bg-[#1b2d61]/10 blur-3xl" />

      <div className="relative z-10 flex w-full flex-col gap-8">
        <div className={`mx-auto flex min-w-0 flex-col items-center text-center ${standalone ? 'max-w-[1060px]' : 'max-w-[920px]'}`}>
          <h1 className={`animated-hero-line font-display mt-2 font-semibold leading-[1.1] tracking-[-0.01em] sm:tracking-[-0.02em] ${standalone ? 'max-w-[760px] text-[3rem] sm:text-[4.6rem] lg:text-[5rem]' : 'max-w-[340px] text-[2.8rem] sm:max-w-[620px] sm:text-6xl lg:text-[4.1rem]'}`}>
            Quanto custa cobrar sem estratégia e antecipação?
          </h1>

          <p className={`mt-5 text-base leading-7 text-[#58627f] sm:text-xl sm:leading-8 ${standalone ? 'max-w-[920px]' : 'max-w-[760px] lg:max-w-[840px]'}`}>
            Previsão, compreensão e execução no mesmo fluxo para equipes que precisam cobrar com mais humanização, assertividade e escala.
          </p>
        </div>

        <div className={`mx-auto w-full min-w-0 ${standalone ? 'max-w-[1280px]' : 'max-w-[980px]'}`}>
          <div className={`gradient-stroke relative bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(245,248,255,0.92))] shadow-[0_24px_56px_rgba(16,25,56,0.11)] ${standalone ? 'rounded-[30px] p-5 sm:rounded-[34px] sm:p-6' : 'rounded-[24px] p-4 sm:rounded-[30px] sm:p-5'}`} id="execucao">
            <div className={`mx-auto flex min-w-0 flex-col items-center text-center ${standalone ? 'max-w-[1080px]' : 'max-w-[760px]'}`}>
              <span className="inline-flex rounded-full bg-[#ede9ff] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#4431a0]">
                EXECUTAR FLUXO
              </span>
              <h2 className="font-display mt-4 text-3xl font-semibold tracking-[-0.05em] text-[#101938] sm:text-[2.2rem]">
                Transforme carteira em ação.
              </h2>
              <p className="mt-3 max-w-[740px] text-sm leading-7 text-[#5d6885] sm:text-base lg:max-w-[760px]">
                Teste aqui o nosso chat para cobrança como se você estivéssemos em um app de mensagens, como WhatsApp ou Telegram, e simule a conversa da IA com quatro clientes com diferentes tipos de perfil.
              </p>

              <div className={`mt-6 w-full min-w-0 text-left ${standalone ? 'max-w-[920px]' : 'max-w-[720px]'}`}>
                <p className="text-center font-inter text-sm font-medium uppercase tracking-[0.18em] text-[#4431a0]">
                  Iniciar fluxo como:
                </p>
                {/* grid-cols-2 em mobile, 4 colunas em lg — comporta os 4 perfis sem quebra */}
                <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
                  {clientProfiles.map((client) => {
                    const isSelected = selectedClient?.id === client.id;

                    return (
                      <button
                        className={`min-w-0 cursor-pointer rounded-[24px] border px-4 py-4 text-left transition duration-300 hover:-translate-y-1 hover:scale-[1.02] ${
                          isSelected
                            ? 'border-[#bfcaf2] bg-[linear-gradient(180deg,#f6f4ff,#eef2ff)] shadow-[0_20px_36px_rgba(68,49,160,0.16)]'
                            : 'border-[#e4e9f7] bg-white/92 shadow-[0_14px_24px_rgba(15,23,54,0.05)] hover:border-[#cfd8f0] hover:bg-white hover:shadow-[0_22px_38px_rgba(15,23,54,0.12)]'
                        }`}
                        key={client.id}
                        onClick={() => onStartFlows(client.id)}
                        type="button"
                      >
                        <p className="font-display text-[1.05rem] font-semibold tracking-[-0.02em] text-[#101938] overflow-visible break-words">
                          {client.name}{' '}
                          <span className="font-inter text-[0.85rem] font-medium italic text-[#5d6885]">
                            ({client.profileLabel})
                          </span>
                        </p>
                        <p className="mt-2 font-inter text-xs leading-5 text-[#5d6885]">
                          {client.debtAmount}
                          <br />
                          {client.overdueDays} de atraso
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className={`mt-3 w-full ${standalone ? 'max-w-[920px]' : 'max-w-[720px]'}`}>
                <QuickSimControls
                  activeClientId={quickSimClientId}
                  clientProfiles={clientProfiles}
                  disabled={executionState === 'loading'}
                  onRun={onRunQuickSim}
                  onStop={onStopQuickSim}
                  state={quickSimState}
                  step={quickSimStep}
                />
              </div>

              <div className={`mt-5 w-full ${standalone ? 'max-w-[760px]' : 'max-w-[560px]'}`}>
                <ExecutionStatus message={executionMessage} state={executionState} />
              </div>

              {isChatOpen ? (
                <div className={`mt-4 w-full text-left ${standalone ? 'max-w-[1080px]' : 'max-w-[760px]'}`}>
                  <ChatPopup
                    aiState={aiState}
                    clientName={selectedClient?.name}
                    clientContext={selectedClient?.openingMessage}
                    isOpen={isChatOpen}
                    isTyping={chatState === 'typing'}
                    messages={chatMessages}
                    onMarkAsPaid={onMarkAsPaid}
                    onReset={onResetChat}
                    onResetWithPromise={onResetChatWithPromise}
                    onSendMessage={onSendChatMessage}
                    onSimulateSilence={onSimulateSilence}
                    isAutomationRunning={isQuickSimRunning}
                    statusMessage={chatBanner}
                    expanded={standalone}
                  />
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 px-1 text-xs font-medium text-[#6c7694] sm:flex-row sm:items-center sm:justify-between">
          <p>PraxUs AI. Cobrança adaptativa, preditiva e automatizada para operações de alta exigência.</p>
          <a
            className="dashboard-link-cta dashboard-link-button inline-flex items-center gap-2 font-inter text-sm font-medium text-white"
            href="https://praxus-ai-dashboard.vercel.app"
            rel="noreferrer"
            target="_blank"
          >
            <span>Ir para o dashboard</span>
            <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
              <path d="M5 12h12M13 6l6 6-6 6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
