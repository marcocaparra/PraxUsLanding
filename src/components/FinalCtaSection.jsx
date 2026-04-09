import { Button } from './Button';

export function FinalCtaSection() {
  return (
    <section className="section-shell rounded-[34px] px-5 py-10 sm:px-8 sm:py-12 lg:px-12">
      <div className="gradient-stroke relative overflow-hidden rounded-[30px] bg-[linear-gradient(135deg,rgba(255,255,255,0.96),rgba(242,246,255,0.9))] px-6 py-8 sm:px-8 sm:py-10">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_center,rgba(68,49,160,0.16),transparent_52%)]" />
        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-[620px]">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#4431a0]">CTA final</p>
            <h2 className="font-display mt-4 text-3xl font-semibold tracking-[-0.05em] text-[#101938] sm:text-4xl">
              Do dado à cobrança, com inteligência.
            </h2>
            <p className="mt-4 text-base leading-7 text-[#5a6483]">
              Uma landing pronta para demo agora e fácil de conectar depois ao fluxo real da operação.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button className="px-7 py-4 text-base" href="#execucao">
              Começar agora
            </Button>
            <Button className="px-7 py-4 text-base" href="#produto" variant="secondary">
              Ver produto
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
