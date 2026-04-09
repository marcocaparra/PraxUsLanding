import { Button } from './Button';

function ExecutionStatus({ state, message }) {
  if (state === 'idle') {
    return (
      <p className="text-sm leading-6 text-[#66718f]">
        Inicie uma demonstração para simular segmentação, recomendação de canal e disparo inteligente de cobrança.
      </p>
    );
  }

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
              ? 'A ação já está pronta para trocar o modo de demonstração pelo POST real no webhook do n8n.'
              : 'Revise a URL do webhook quando for ligar a demo à execução real.'}
          </p>
        </div>
      </div>
    </div>
  );
}

export function HeroSection({ executionMessage, executionState, onStartFlows }) {
  return (
    <section className="section-shell gradient-stroke my-4 flex w-full items-center rounded-[38px] px-5 py-7 sm:px-8 sm:py-9 lg:px-12 lg:py-10" id="top">
      <div className="pointer-events-none absolute left-0 top-0 h-52 w-52 rounded-full bg-[#4431a0]/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-56 w-56 rounded-full bg-[#1b2d61]/10 blur-3xl" />

      <div className="relative z-10 flex w-full flex-col gap-8">
        <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
          <h1 className="animated-hero-line font-display mt-2 max-w-[620px] text-5xl font-semibold leading-[0.96] tracking-[-0.07em] sm:text-6xl lg:text-[4.1rem]">
            Cobrar errado é recuperar centavos a troco de milhões.
          </h1>

          <p className="mt-5 max-w-[510px] text-lg leading-8 text-[#58627f] sm:text-xl">
            Predição, segmentação e execução em um só fluxo para equipes que precisam cobrar com mais precisão, contexto e escala.
          </p>

        </div>

        <div className="mx-auto w-full max-w-[980px]">
          <div className="gradient-stroke relative rounded-[30px] bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(245,248,255,0.92))] p-5 shadow-[0_24px_56px_rgba(16,25,56,0.11)]" id="execucao">
            <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
              <span className="inline-flex rounded-full bg-[#ede9ff] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#4431a0]">
                EXECUTAR FLUXO
              </span>
              <h2 className="font-display mt-4 text-3xl font-semibold tracking-[-0.05em] text-[#101938] sm:text-[2.2rem]">
                Transforme carteira em ação.
              </h2>
              <p className="mt-3 max-w-[560px] text-sm leading-7 text-[#5d6885] sm:text-base">
                Dispare a demonstração dos fluxos inteligentes da plataforma e deixe o botão pronto para o webhook do n8n.
              </p>

              <div className="mt-6 flex w-full max-w-[420px] justify-center">
                <Button
                  className="w-full bg-[linear-gradient(145deg,#162655,#1b2d61_55%,#4431a0)] !text-[#ffffff] shadow-[0_18px_40px_rgba(16,25,56,0.2)] hover:brightness-[1.03]"
                  onClick={onStartFlows}
                >
                  {executionState === 'loading' ? 'Iniciando...' : 'Iniciar fluxos'}
                </Button>
              </div>

              <div className="mt-4 w-full max-w-[560px]">
                <ExecutionStatus message={executionMessage} state={executionState} />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 px-1 text-xs font-medium text-[#6c7694] sm:flex-row sm:items-center sm:justify-between">
          <p>PraxUs AI. Cobrança adaptativa, preditiva e automatizada para operações de alta exigência.</p>
          <p>Landing single-screen pronta para demo.</p>
        </div>
      </div>
    </section>
  );
}
