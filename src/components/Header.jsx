export function Header() {
  return (
    <header className="relative z-20 mx-auto w-full max-w-[1260px] px-4 pt-5 sm:px-6 lg:px-8">
      <div className="glass-panel gradient-stroke flex items-center justify-center rounded-[24px] px-4 py-3 sm:px-6 md:justify-between">
        <a className="flex items-center gap-2 sm:gap-3 md:shrink-0" href="#top" aria-label="PraxUs AI">
          <img
            alt="PraxUs AI"
            className="h-10 w-10 rounded-2xl object-contain sm:h-11 sm:w-11"
            src="/praxus-logo.png"
          />
          <div className="flex min-h-11 items-center">
            <p className="font-inter flex items-center gap-1 text-[1.22rem] font-medium leading-none tracking-[-0.04em] text-[#101938] sm:text-[1.42rem]">
              <span className="text-[#101938]">PraxUs</span>
              <span className="animated-ai-gradient inline-block">
                AI
              </span>
            </p>
          </div>
        </a>

        <span className="font-inter hidden text-sm font-medium uppercase tracking-[0.14em] text-[#7080a3] md:inline-flex">
          A COBRANÇA QUE APRENDE E ENTENDE
        </span>

        <a
          className="animated-nav-cta hidden rounded-full px-5 py-3 font-inter text-sm font-medium uppercase tracking-[0.08em] !text-[#ffffff] shadow-[0_16px_40px_rgba(68,49,160,0.28)] transition duration-300 ease-out hover:-translate-y-0.5 hover:brightness-[1.03] md:inline-flex md:px-6"
          href="#execucao"
        >
          COMEÇAR AGORA
        </a>
      </div>
    </header>
  );
}
