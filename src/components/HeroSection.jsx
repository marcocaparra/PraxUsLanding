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
}) {
  return (
    <section className="section-shell gradient-stroke my-4 flex w-full min-w-0 items-center rounded-[28px] px-4 py-6 sm:rounded-[38px] sm:px-8 sm:py-9 lg:px-12 lg:py-10" id="top">
      <div className="pointer-events-none absolute left-0 top-0 h-52 w-52 rounded-full bg-[#4431a0]/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-56 w-56 rounded-full bg-[#1b2d61]/10 blur-3xl" />

      <div className="relative z-10 flex w-full flex-col gap-8">
        <div className="mx-auto flex max-w-[920px] min-w-0 flex-col items-center text-center">
          <h1 className="animated-hero-line font-display mt-2 max-w-[340px] text-[2.8rem] font-semibold leading-[1.1] tracking-[-0.01em] sm:max-w-[620px] sm:text-6xl sm:tracking-[-0.02em] lg:text-[4.1rem]">
            Quanto custa cobrar sem estratégia e antecipação?
          </h1>

          <p className="mt-5 max-w-[760px] text-base leading-7 text-[#58627f] sm:text-xl sm:leading-8 lg:max-w-[840px]">
            Previsão, compreensão e execução no mesmo fluxo para equipes que precisam cobrar com mais humanização, assertividade e escala.
          </p>
        </div>

        <div className="mx-auto w-full max-w-[980px] min-w-0">
          <div className="gradient-stroke relative rounded-[24px] bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(245,248,255,0.92))] p-4 shadow-[0_24px_56px_rgba(16,25,56,0.11)] sm:rounded-[30px] sm:p-5" id="execucao">
            <div className="mx-auto flex max-w-[760px] min-w-0 flex-col items-center text-center">
              <span className="inline-flex rounded-full bg-[#ede9ff] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#4431a0]">
                EXECUTAR FLUXO
              </span>
              <h2 className="font-display mt-4 text-3xl font-semibold tracking-[-0.05em] text-[#101938] sm:text-[2.2rem]">
                Transforme carteira em ação.
              </h2>
              <p className="mt-3 max-w-[740px] text-sm leading-7 text-[#5d6885] sm:text-base lg:max-w-[760px]">
                Teste aqui o nosso chat para cobrança como se você estivéssemos em um app de mensagens, como WhatsApp ou Telegram, e simule a conversa da IA com quatro clientes com diferentes tipos de perfil.
              </p>

              <div className="mt-6 w-full max-w-[720px] min-w-0 text-left">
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

              <div className="mt-3 w-full max-w-[720px]">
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

              <div className="mt-5 w-full max-w-[560px]">
                <ExecutionStatus message={executionMessage} state={executionState} />
              </div>

              {isChatOpen ? (
                <div className="mt-4 w-full max-w-[760px] text-left">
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
