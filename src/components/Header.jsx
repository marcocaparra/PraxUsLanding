import { Button } from './Button';

export function Header() {
  return (
    <header className="relative z-20 mx-auto w-full max-w-[1260px] px-4 pt-5 sm:px-6 lg:px-8">
      <div className="glass-panel gradient-stroke flex items-center justify-between rounded-[28px] px-4 py-3 sm:px-6">
        <a className="flex items-center gap-3" href="#top" aria-label="PraxUs AI">
          <img
            alt="PraxUs AI"
            className="h-11 w-11 rounded-2xl object-contain"
            src="/praxus-logo.png"
          />
          <div className="flex min-h-11 items-center">
            <p className="font-inter flex items-center gap-1 text-[1.42rem] font-medium leading-none tracking-[-0.04em] text-[#101938]">
              <span className="text-[#101938]">PraxUs</span>
              <span className="animated-ai-gradient inline-block">
                AI
              </span>
            </p>
          </div>
        </a>

        <span className="font-inter hidden text-sm font-medium uppercase tracking-[0.14em] text-[#7080a3] md:inline-flex">
          IA PARA COBRANÇA EFICIENTE
        </span>

        <Button
          className="animated-nav-cta font-inter px-5 py-3 text-sm font-medium uppercase tracking-[0.08em] !text-[#ffffff] sm:px-6"
          href="#execucao"
        >
          COMEÇAR AGORA
        </Button>
      </div>
    </header>
  );
}
