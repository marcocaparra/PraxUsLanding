function Metric({ label, value, tone = 'purple' }) {
  const tones = {
    purple: 'bg-[#f2eeff] text-[#4431a0]',
    blue: 'bg-[#e9efff] text-[#1b2d61]',
    slate: 'bg-[#eef2fb] text-[#51607f]',
  };

  return (
    <div className="rounded-[20px] border border-[#e5eaf8] bg-white/92 p-3.5 shadow-[0_14px_30px_rgba(16,25,56,0.06)]">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7a84a1]">{label}</p>
      <div className="mt-2.5 flex items-center justify-between gap-3">
        <p className="font-display text-[1.45rem] font-semibold tracking-[-0.04em] text-[#101938]">{value}</p>
        <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${tones[tone]}`}>live</span>
      </div>
    </div>
  );
}

const strategyRows = [
  ['Segmentação', 'Cluster prioritário com maior chance de resposta nas próximas 2h.'],
  ['Tom', 'Consultivo, assertivo e orientado a renegociação.'],
  ['Próxima ação', 'WhatsApp com fallback por e-mail para não respondentes.'],
];

const summaryRows = [
  ['Clientes por segmento', '6 clusters ativos'],
  ['Ações recomendadas', '1.208 em priorização'],
  ['Janela eficiente', '08:00 - 11:30'],
];

export function HeroMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[760px]">
      <div className="pointer-events-none absolute -right-10 top-4 h-36 w-36 rounded-full bg-[#4431a0]/18 blur-3xl" />
      <div className="pointer-events-none absolute -left-8 bottom-8 h-32 w-32 rounded-full bg-[#1b2d61]/14 blur-3xl" />

      <div className="gradient-stroke relative overflow-hidden rounded-[34px] border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(240,244,255,0.88))] p-4 shadow-[0_30px_72px_rgba(16,25,56,0.14)]">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[24px] border border-[#e4e9f7] bg-white/86 px-4 py-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7a84a1]">PraxUs operator view</p>
            <p className="font-display mt-1 text-xl font-semibold tracking-[-0.04em] text-[#101938]">Dashboard de cobrança adaptativa</p>
          </div>
          <span className="rounded-full bg-[#edf0ff] px-3 py-1.5 text-xs font-semibold text-[#4431a0]">Tempo real</span>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.18fr_0.82fr]">
          <div className="rounded-[28px] border border-[#e2e7f6] bg-white/90 p-4">
            <div className="grid gap-3 md:grid-cols-2">
              <Metric label="Score de resposta" value="87%" />
              <Metric label="Score de pagamento" tone="blue" value="73%" />
              <Metric label="Risco de escalonamento" tone="slate" value="12%" />
              <Metric label="Canal ideal" value="WhatsApp" />
            </div>

            <div className="mt-3.5 rounded-[24px] border border-[#e3e8f6] bg-[#f8faff] p-4">
              <div className="flex flex-wrap gap-2">
                {['Carteira enterprise', 'Atraso 15-30d', 'Alta propensão', 'Tom consultivo'].map((item) => (
                  <span key={item} className="rounded-full border border-[#dde4f5] bg-white px-3 py-1.5 text-xs font-semibold text-[#55627f]">
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-3.5 grid gap-3 md:grid-cols-[0.92fr_1.08fr]">
                <div className="rounded-[20px] border border-[#e4e9f7] bg-white px-4 py-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7a84a1]">Estratégia ativa</p>
                  <p className="mt-2 text-sm font-semibold leading-6 text-[#101938]">
                    Cobrança progressiva com tom consultivo e fallback multicanal.
                  </p>
                  <div className="mt-3 flex items-center justify-between text-xs">
                    <span className="rounded-full bg-[#ede9ff] px-2.5 py-1 font-semibold text-[#4431a0]">Prioridade alta</span>
                    <span className="font-medium text-[#6b7694]">08:00 - 11:30</span>
                  </div>
                </div>

                <div className="rounded-[20px] bg-[linear-gradient(180deg,rgba(68,49,160,0.14),rgba(68,49,160,0.04))] p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6b7394]">Evolução da carteira</p>
                    <p className="text-xs font-semibold text-[#4431a0]">+18%</p>
                  </div>
                  <div className="mt-3 flex items-end gap-2">
                    {[22, 34, 31, 46, 54, 66, 58, 74].map((height) => (
                      <div
                        key={height}
                        className="flex-1 rounded-t-[14px] bg-[linear-gradient(180deg,#6e5dd3,#4431a0)]"
                        style={{ height: `${height}px` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1">
            <div className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,#162655,#1b2d61_62%,#203877)] p-4 text-white shadow-[0_22px_50px_rgba(16,25,56,0.24)]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c8d0f2]">Estratégia recomendada</p>
                  <p className="font-display mt-2.5 text-lg font-semibold tracking-[-0.04em] text-white">
                    Sequência inteligente com foco em resposta e renegociação.
                  </p>
                </div>
                <span className="inline-flex h-3 w-3 rounded-full bg-[#8a7dff]" />
              </div>

              <div className="mt-4 grid gap-2.5">
                {strategyRows.map(([title, text]) => (
                  <div key={title} className="rounded-[18px] border border-white/10 bg-white/8 p-3">
                    <p className="text-sm font-semibold text-white">{title}</p>
                    <p className="mt-1.5 text-xs leading-5 text-[#dde3fb]">{text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[28px] border border-[#e2e7f6] bg-white/92 p-4 shadow-[0_16px_36px_rgba(16,25,56,0.08)]">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7b86a3]">Resumo do lote</p>
                  <p className="font-display mt-2 text-lg font-semibold tracking-[-0.04em] text-[#101938]">Recuperação estimada</p>
                </div>
                <p className="font-display text-2xl font-semibold tracking-[-0.04em] text-[#4431a0]">R$ 438k</p>
              </div>

              <div className="mt-4 grid gap-3">
                {summaryRows.map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-4 rounded-[18px] bg-[#f8faff] px-4 py-3">
                    <span className="text-sm text-[#62708d]">{label}</span>
                    <span className="text-right text-sm font-semibold text-[#101938]">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
