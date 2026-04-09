import { Button } from './Button';
import { SectionHeading } from './SectionHeading';

function ExecutionStatus({ state, message }) {
  if (state === 'idle') {
    return (
      <p className="text-sm leading-7 text-[#5e6886]">
        Acione uma execução de demonstração para simular a inteligência de segmentação, recomendação e disparo de fluxo.
      </p>
    );
  }

  if (state === 'loading') {
    return (
      <div className="flex items-center gap-3 rounded-[22px] border border-[#e4e9f7] bg-[#f8faff] px-4 py-4">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#cdd6f4] border-t-[#4431a0]" />
        <p className="text-sm font-medium text-[#3f4c76]">{message}</p>
      </div>
    );
  }

  const isSuccess = state === 'success';

  return (
    <div
      className={`rounded-[22px] border px-4 py-4 ${
        isSuccess ? 'border-[#d7e7e2] bg-[#f6fcfa]' : 'border-[#eed8df] bg-[#fff8fa]'
      }`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`mt-0.5 flex h-8 w-8 items-center justify-center rounded-full ${
            isSuccess ? 'bg-[#e5f6f0] text-[#246b52]' : 'bg-[#fdecef] text-[#ad3350]'
          }`}
        >
          {isSuccess ? (
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24">
              <path
                d="M5 12.7L9 17l10-10"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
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
          <p className="font-semibold text-[#101938]">{message}</p>
          <p className="mt-1 text-sm text-[#60708a]">
            {isSuccess
              ? 'A função já está preparada para trocar o modo de demonstração pelo POST real no webhook do n8n.'
              : 'Revise a URL do webhook quando integrar a execução real.'}
          </p>
        </div>
      </div>
    </div>
  );
}

export function ExecutionSection({ executionMessage, executionState, onStartFlows }) {
  return (
    <section className="section-shell rounded-[36px] px-5 py-10 sm:px-8 sm:py-12 lg:px-12" id="execucao">
      <SectionHeading
        align="center"
        description="Um ponto de ação dentro da própria página para conectar a demonstração agora e, depois, plugar o webhook do n8n."
        eyebrow="Execução"
        title="Iniciar demonstração e disparar os fluxos inteligentes."
      />

      <div className="mx-auto mt-10 max-w-[860px]">
        <div className="gradient-stroke relative overflow-hidden rounded-[34px] bg-[linear-gradient(140deg,#15224e,#1b2d61_42%,#4431a0_130%)] p-[1px] shadow-[0_28px_70px_rgba(16,25,56,0.2)]">
          <div className="relative overflow-hidden rounded-[33px] bg-[radial-gradient(circle_at_top_right,rgba(139,126,255,0.32),transparent_24%),linear-gradient(180deg,rgba(12,19,47,0.96),rgba(20,33,74,0.98))] px-6 py-8 sm:px-9 sm:py-10">
            <div className="pointer-events-none absolute -right-12 top-0 h-44 w-44 rounded-full bg-white/8 blur-3xl" />
            <div className="pointer-events-none absolute bottom-0 left-0 h-36 w-36 rounded-full bg-[#8b7eff]/18 blur-3xl" />

            <div className="relative z-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
                  Executar fluxo
                </span>
                <h3 className="font-display mt-5 text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl">
                  Transforme carteira em ação.
                </h3>
                <p className="mt-4 max-w-[380px] text-base leading-7 text-white/72">
                  Este disparo inicia a lógica de demonstração da PraxUs AI e já deixa o botão preparado para o webhook real do n8n.
                </p>
              </div>

              <div className="rounded-[30px] border border-white/10 bg-white/8 p-5 backdrop-blur-sm">
                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    ['Segmentar carteira', 'IA agrupa contexto e risco.'],
                    ['Definir estratégia', 'Canal, tom e timing sugeridos.'],
                    ['Executar fluxo', 'Disparo multicanal coordenado.'],
                  ].map(([title, text]) => (
                    <div key={title} className="rounded-[22px] bg-white/8 p-4">
                      <p className="text-sm font-semibold text-white">{title}</p>
                      <p className="mt-2 text-sm leading-6 text-white/64">{text}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-col gap-4">
                  <Button
                    className="w-full bg-white text-[#1b2d61] shadow-[0_18px_40px_rgba(16,25,56,0.22)] hover:bg-[#f8f9ff]"
                    onClick={onStartFlows}
                  >
                    {executionState === 'loading' ? 'Iniciando...' : 'Iniciar fluxos'}
                  </Button>
                  <ExecutionStatus message={executionMessage} state={executionState} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
