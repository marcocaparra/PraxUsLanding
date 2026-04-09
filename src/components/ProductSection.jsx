import { SectionHeading } from './SectionHeading';

const summaryStats = [
  ['Carteira total', '12.480 clientes'],
  ['Recuperação estimada', 'R$ 2,4 mi'],
  ['Risco alto', '684 contas'],
  ['Ações recomendadas', '1.208'],
];

const segments = [
  ['Alta propensão', '3.240', 'Canal principal: WhatsApp'],
  ['Negociação ativa', '1.180', 'Canal principal: operação humana'],
  ['Silenciosos', '2.860', 'Canal principal: e-mail + fallback'],
  ['Risco de churn', '612', 'Canal principal: abordagem consultiva'],
];

export function ProductSection() {
  return (
    <section className="section-shell rounded-[36px] px-5 py-10 sm:px-8 sm:py-12 lg:px-12" id="produto">
      <div className="grid gap-10 xl:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            description="Uma visão de operação desenhada para sugerir prioridade, estratégia e execução com linguagem de produto real."
            eyebrow="Produto"
            title="Um cockpit de cobrança adaptativa para times internos."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {summaryStats.map(([label, value]) => (
              <div
                key={label}
                className="rounded-[24px] border border-[#e1e7f5] bg-white/84 p-5 shadow-[0_14px_28px_rgba(16,25,56,0.05)]"
              >
                <p className="text-sm font-medium text-[#6a7391]">{label}</p>
                <p className="font-display mt-3 text-3xl font-semibold tracking-[-0.05em] text-[#101938]">{value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="gradient-stroke relative overflow-hidden rounded-[32px] border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.97),rgba(243,246,255,0.88))] p-4 shadow-[0_30px_72px_rgba(16,25,56,0.11)] sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[24px] border border-[#e2e7f6] bg-white/92 px-4 py-3">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#77809d]">PraxUs operator view</p>
              <p className="font-display mt-1 text-xl font-semibold tracking-[-0.04em] text-[#101938]">Carteira, segmentos e execução sugerida</p>
            </div>
            <div className="flex gap-2">
              {['Hoje', '7 dias', '30 dias'].map((label, index) => (
                <span
                  key={label}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                    index === 0 ? 'bg-[#4431a0] text-white' : 'bg-[#eff3ff] text-[#526181]'
                  }`}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4 grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-[28px] border border-[#e1e7f6] bg-[#f9fbff] p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#7a84a1]">Visão da carteira</p>
                  <p className="font-display mt-2 text-2xl font-semibold tracking-[-0.04em] text-[#101938]">Distribuição por segmento</p>
                </div>
                <span className="rounded-full bg-[#edf1ff] px-3 py-1.5 text-xs font-semibold text-[#4431a0]">Atualizado agora</span>
              </div>

              <div className="mt-5 space-y-4">
                {segments.map(([name, value, channel]) => (
                  <div key={name} className="rounded-[24px] border border-[#e1e7f5] bg-white px-4 py-4">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-[#101938]">{name}</p>
                        <p className="mt-1 text-sm text-[#66718f]">{channel}</p>
                      </div>
                      <p className="font-display text-2xl font-semibold tracking-[-0.04em] text-[#4431a0]">{value}</p>
                    </div>
                    <div className="mt-4 h-2 rounded-full bg-[#edf2ff]">
                      <div
                        className="h-2 rounded-full bg-[linear-gradient(90deg,#1b2d61,#4431a0)]"
                        style={{
                          width: `${Math.min((Number(value.replace('.', '')) / 3240) * 100, 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-[28px] border border-[#e2e7f6] bg-[linear-gradient(180deg,#1b2d61,#203877)] p-5 text-white shadow-[0_24px_54px_rgba(15,23,54,0.24)]">
                <p className="text-xs uppercase tracking-[0.16em] text-white/55">Ações recomendadas</p>
                <div className="mt-5 space-y-3">
                  {[
                    ['Clientes com maior chance de resposta', '312'],
                    ['Clientes com maior chance de pagamento', '248'],
                    ['Clientes com risco de escalonamento', '49'],
                  ].map(([label, count]) => (
                    <div key={label} className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3">
                      <span className="max-w-[220px] text-sm leading-6 text-white/82">{label}</span>
                      <span className="font-display text-xl font-semibold tracking-[-0.04em]">{count}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[28px] border border-[#e1e7f5] bg-white/90 p-5 shadow-[0_18px_40px_rgba(16,25,56,0.07)]">
                <p className="text-xs uppercase tracking-[0.16em] text-[#78819f]">Timeline sugerida</p>
                <div className="mt-5 space-y-3">
                  {[
                    ['08:15', 'Disparar WhatsApp para alta propensão'],
                    ['09:10', 'Enviar e-mail consultivo para negociação ativa'],
                    ['10:00', 'Escalar operação humana para contas críticas'],
                    ['11:30', 'Reforço automático para clientes sem resposta'],
                  ].map(([time, task]) => (
                    <div key={time} className="flex gap-3 rounded-2xl bg-[#f8faff] px-4 py-3">
                      <div className="rounded-xl bg-[#ede9ff] px-3 py-2 text-sm font-bold text-[#4431a0]">{time}</div>
                      <p className="text-sm leading-6 text-[#42507a]">{task}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
