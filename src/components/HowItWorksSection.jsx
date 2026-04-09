import { SectionHeading } from './SectionHeading';

const steps = [
  {
    title: 'Analisa o contexto do cliente',
    text: 'Cruza atraso, histórico, comportamento e sinais operacionais para entender momento, risco e propensão.',
  },
  {
    title: 'Define a melhor estratégia',
    text: 'Segmenta a carteira e recomenda canal, tom, janela de contato e próxima ação com base em score preditivo.',
  },
  {
    title: 'Executa a cobrança com IA',
    text: 'Dispara fluxos inteligentes e organiza a operação para agir com mais precisão, escala e consistência.',
  },
];

export function HowItWorksSection() {
  return (
    <section className="section-shell rounded-[34px] px-5 py-10 sm:px-8 sm:py-12 lg:px-12" id="como-funciona">
      <SectionHeading
        description="Uma camada de inteligência que transforma carteira, comportamento e contexto em ação coordenada."
        eyebrow="Como funciona"
        title="Da leitura do cliente à execução do fluxo, sem atrito."
      />

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {steps.map((step, index) => (
          <article
            key={step.title}
            className="gradient-stroke rounded-[28px] bg-white/80 p-6 shadow-[0_18px_34px_rgba(16,25,56,0.05)] transition duration-300 hover:-translate-y-1"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#1b2d61,#4431a0)] text-base font-bold text-white">
              0{index + 1}
            </div>
            <h3 className="font-display mt-6 text-2xl font-semibold tracking-[-0.04em] text-[#101938]">{step.title}</h3>
            <p className="mt-4 text-base leading-7 text-[#5a6483]">{step.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
