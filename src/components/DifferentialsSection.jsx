import { SectionHeading } from './SectionHeading';

const features = [
  {
    title: 'Preditivo',
    description: 'Pontua resposta, pagamento e escalonamento antes do contato.',
  },
  {
    title: 'Adaptativo',
    description: 'Ajusta a estratégia conforme carteira, canal e comportamento.',
  },
  {
    title: 'Conversacional',
    description: 'Orienta linguagem, intensidade e timing para cada perfil.',
  },
  {
    title: 'Automação com IA',
    description: 'Executa fluxos coordenados com governança e leitura operacional.',
  },
];

export function DifferentialsSection() {
  return (
    <section className="section-shell rounded-[34px] px-5 py-10 sm:px-8 sm:py-12 lg:px-12">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          description="Quatro pilares para sair do disparo genérico e operar cobrança com inteligência de decisão."
          eyebrow="Diferenciais"
          title="Predição, adaptação e execução em um só fluxo."
        />

        <div className="flex flex-wrap gap-3 lg:max-w-[430px] lg:justify-end">
          {['Propensão em tempo real', 'Cluster dinâmico', 'Próxima ação sugerida'].map((item) => (
            <span
              key={item}
              className="rounded-full border border-[#dbe1f2] bg-white px-4 py-2 text-sm font-semibold text-[#4a5678] shadow-[0_8px_20px_rgba(16,25,56,0.04)]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="rounded-[26px] border border-[#e1e6f5] bg-[linear-gradient(180deg,rgba(255,255,255,0.94),rgba(246,248,255,0.8))] p-5 shadow-[0_14px_30px_rgba(16,25,56,0.05)]"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-semibold tracking-[-0.04em] text-[#101938]">{feature.title}</h3>
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f1eeff] text-[#4431a0]">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <path
                    d="M5 12.7L9 17l10-10"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                  />
                </svg>
              </div>
            </div>
            <p className="mt-4 text-sm leading-7 text-[#5a6483]">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
