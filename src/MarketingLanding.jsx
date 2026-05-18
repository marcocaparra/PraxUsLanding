import { useEffect, useState } from 'react';

const DASHBOARD_URL = 'https://dashboard-praxusai.vercel.app';
const CHAT_URL = 'https://praxus-ai-chat.vercel.app/';

// ── Scroll animation hook ────────────────────────────────────────────────────

function useScrollAnimations() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('in-view');
        });
      },
      { threshold: 0.08 }
    );
    document.querySelectorAll('.scroll-anim').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

// ── Sublinhado caneta em "Nós descobrimos qual é." ───────────────────────────


// ── Primitivos ───────────────────────────────────────────────────────────────

function CtaButton({ children, href, tone = 'primary', className = '' }) {
  const base =
    'inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold focus:outline-none text-white';
  const tones = {
    primary: 'btn-gradient',
    outline:
      'border-2 border-white/40 hover:bg-white/15 transition duration-200',
    soft:
      'border border-[#d0d8eb] bg-white/90 text-[#101938] shadow-sm hover:-translate-y-0.5 hover:border-[#9ca8c4] transition duration-200',
  };
  const external = href?.startsWith('http');
  return (
    <a
      className={`${base} ${tones[tone]} ${tone === 'soft' ? '!text-[#101938]' : ''} ${className}`}
      href={href}
      rel={external ? 'noreferrer' : undefined}
      target={external ? '_blank' : undefined}
    >
      {children}
      <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24">
        <path
          d="M5 12h12M13 6l6 6-6 6"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      </svg>
    </a>
  );
}

function Badge({ children, variant = 'light' }) {
  const styles = {
    light: 'border border-[#dde5f0] bg-white text-[#4431a0]',
    dark: 'border border-white/20 bg-white/12 text-white/85',
  };
  return (
    <span
      className={`inline-flex rounded-full px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${styles[variant]}`}
    >
      {children}
    </span>
  );
}

// ── Navegação ────────────────────────────────────────────────────────────────

function Navigation() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#eaeff5] bg-white/96 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-3 lg:px-8 lg:py-4">
        <a className="flex items-center gap-0" href="/" id="top">
          <img alt="PraxUs AI" className="h-8 w-8 rounded-xl object-contain lg:h-9 lg:w-9 flex-shrink-0" src="/praxus-logo.png" />
          <p className="font-display text-[1.1rem] font-semibold leading-none tracking-[-0.04em] text-[#101938] lg:text-[1.2rem]" style={{ marginLeft: '-4px' }}>
            PraxUs <span className="text-[#4431a0]">AI</span>
          </p>
        </a>

        <nav className="hidden items-center gap-0.5 md:flex">
          {[
            { label: 'Produto', href: '#produto' },
            { label: 'Como funciona', href: '#como-funciona' },
            { label: 'Integrações', href: '#integracoes' },
            { label: 'FAQ', href: '#faq' },
          ].map(({ label, href }) => (
            <a
              key={label}
              className="rounded-full px-4 py-2 text-sm font-medium text-[#4f6174] transition-all duration-200 hover:bg-[#ede9ff] hover:text-[#4431a0]"
              href={href}
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Mobile: texto curto; Desktop: completo */}
        <a
          className="btn-gradient inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold text-white sm:gap-2 sm:px-6 sm:py-3.5 sm:text-sm"
          href={DASHBOARD_URL}
          rel="noreferrer"
          target="_blank"
        >
          <span className="sm:hidden">Plataforma</span>
          <span className="hidden sm:inline">Acessar plataforma</span>
          <svg className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" fill="none" viewBox="0 0 24 24">
            <path d="M5 12h12M13 6l6 6-6 6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </a>
      </div>
    </header>
  );
}

// ── Mock de chat ─────────────────────────────────────────────────────────────

function HeroChatMock() {
  return (
    <div className="overflow-hidden rounded-[28px] border border-[#e4eaf4] bg-white shadow-[0_32px_72px_rgba(16,25,56,0.13)]">
      <div className="flex items-center gap-3 border-b border-[#f0f4f8] px-5 py-4">
        <img alt="PraxUs AI" className="h-9 w-9 rounded-xl object-contain" src="/praxus-logo.png" />
        <div>
          <p className="text-sm font-semibold text-[#101938]">PraxUs AI</p>
          <p className="text-xs text-[#8394a8]">Cobrança adaptativa</p>
        </div>
        <span className="ml-auto rounded-full bg-[#e8f5e9] px-2.5 py-1 text-[11px] font-semibold text-[#2e7d32]">
          ● Online
        </span>
      </div>

      <div className="space-y-3 px-5 py-5">
        {/* Mensagem 1 - IA */}
        <div className="max-w-[88%] rounded-[18px] rounded-tl-[6px] bg-[#f5f7fb] px-4 py-3">
          <p className="text-[11px] font-bold text-[#4431a0]" style={{ fontFamily: "'Sora', sans-serif" }}>PraxUs AI</p>
          <p className="mt-1 text-sm leading-6 text-[#101938]">
            Olá, Gabriela. Vou ser direto: consta um valor em aberto de R$ 4.850,00. Quer que eu apresente as opções disponíveis hoje?
          </p>
        </div>
        {/* Mensagem 2 - Usuário */}
        <div className="ml-auto max-w-[72%] rounded-[18px] rounded-tr-[6px] bg-[linear-gradient(135deg,#2a1a6e,#4431a0)] px-4 py-3 text-white">
          <p className="text-[11px] font-medium text-white/60">Gabriela</p>
          <p className="mt-1 text-sm leading-6">oi, quero pagar sim, tinha me esquecido</p>
        </div>
        {/* Mensagem 3 - IA */}
        <div className="max-w-[88%] rounded-[18px] rounded-tl-[6px] bg-[#f5f7fb] px-4 py-3">
          <p className="text-[11px] font-bold text-[#4431a0]" style={{ fontFamily: "'Sora', sans-serif" }}>PraxUs AI</p>
          <p className="mt-1 text-sm leading-6 text-[#101938]">
            Entendido! Consigo oferecer PIX à vista por R$ 4.365,00 ou parcelamento em 3x de R$ 1.697,83. Qual opção faz mais sentido pra você?
          </p>
        </div>
        {/* Digitando */}
        <div className="flex items-center gap-2 px-1">
          <img alt="PraxUs AI" className="h-6 w-6 rounded-lg object-contain" src="/praxus-logo.png" />
          <div className="flex items-center gap-1.5 rounded-full bg-[#f5f7fb] px-3 py-2">
            <span className="typing-dot h-1.5 w-1.5 rounded-full bg-[#8394a8]" />
            <span className="typing-dot h-1.5 w-1.5 rounded-full bg-[#8394a8]" />
            <span className="typing-dot h-1.5 w-1.5 rounded-full bg-[#8394a8]" />
          </div>
        </div>
      </div>

      {/* Análise da IA */}
      <div className="mx-5 mb-5 rounded-[16px] bg-[linear-gradient(135deg,#f0edff,#e9eeff)] p-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4431a0]">
          Análise em tempo real
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {['Perfil: confusa', 'Tom: acolhedor', 'Canal: chat', 'Propensão: média'].map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[#d8d0f5] bg-white px-2.5 py-0.5 text-xs font-medium text-[#101938]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="relative overflow-hidden bg-white px-6 pb-12 pt-10 md:pb-20 md:pt-16 lg:px-8">
      <div className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(68,49,160,0.04)_1px,transparent_1px)] [background-size:28px_28px]" />
      <div className="pointer-events-none absolute -right-40 -top-40 h-[580px] w-[580px] rounded-full bg-[radial-gradient(circle,rgba(68,49,160,0.1),transparent_65%)]" />

      <div className="relative mx-auto max-w-[1200px]">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="text-center lg:text-left">
            <h1 className="animated-hero-line font-display text-[1.75rem] font-semibold leading-[1.15] tracking-[-0.04em] sm:text-[3.4rem] lg:text-[4.2rem]" style={{ textWrap: 'pretty', fontSize: 'clamp(1.65rem, 7vw, 4.2rem)' }}>
              Cada devedor tem um jeito de pagar. Nós descobrimos qual é.
            </h1>
            <p className="mx-auto mt-5 max-w-[480px] text-base leading-7 text-[#5b6b7f] sm:text-lg sm:leading-8 lg:mx-0">
              Analise sua carteira, descubra o perfil de cada inadimplente e execute a abordagem certa. Sem achismo, sem esforço manual.
            </p>
            <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <CtaButton href={CHAT_URL} className="w-full justify-center sm:w-auto">Ver demonstração ao vivo</CtaButton>
              <a
                className="flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#4431a0] transition hover:text-[#3a2a8c]"
                href="#como-funciona"
              >
                Entender como funciona
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <path d="M12 5v14M5 12l7 7 7-7" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </a>
            </div>
          </div>

          <div className="scroll-anim">
            <HeroChatMock />
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Problema ─────────────────────────────────────────────────────────────────

function Problem() {
  const painPoints = [
    {
      title: 'Abordagem igual para perfis diferentes',
      text: 'Quem deve há 5 dias não é a mesma pessoa que deve há 90. Tratar os dois do mesmo jeito queima relacionamento e afasta o pagamento.',
    },
    {
      title: 'Sem saber por onde começar',
      text: 'Com centenas de contratos em aberto, como saber quem priorizar? Qual canal usar? Qual tom adotar? Sem uma lógica clara, a equipe chuta.',
    },
    {
      title: 'Gestor sem visão do que está acontecendo',
      text: 'Sem dados consolidados, as decisões são no feeling. E quando algo dá errado, ninguém sabe exatamente onde foi.',
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#0a0f24] px-6 py-12 md:py-20 lg:px-8">
      {/* Blobs — onda horária/anti-horária, timings diferentes do CTA Banner */}
      <div
        className="pointer-events-none absolute -left-24 top-[-60px] h-[420px] w-[420px] rounded-full bg-[#4431a0]/30 blur-3xl"
        style={{ animation: 'blob-wave-cw 14s ease-in-out infinite' }}
      />
      <div
        className="pointer-events-none absolute -right-16 bottom-[-40px] h-80 w-80 rounded-full bg-[#6854d0]/24 blur-3xl"
        style={{ animation: 'blob-wave-ccw 19s ease-in-out infinite' }}
      />
      <div
        className="pointer-events-none absolute left-1/3 top-1/2 h-64 w-64 rounded-full bg-[#8d7cff]/12 blur-2xl"
        style={{ animation: 'blob-wave-pulse 24s ease-in-out infinite', transform: 'translate(-50%,-50%)' }}
      />
      <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(rgba(255,255,255,0.055)_1px,transparent_1px)] [background-size:22px_22px]" />
      <div className="relative mx-auto max-w-[1100px]">
        <div className="scroll-anim text-center">
          <Badge variant="dark">O problema</Badge>
          <h2 className="mx-auto mt-6 max-w-[720px] font-display text-[1.9rem] font-semibold leading-[1.08] tracking-[-0.05em] text-white sm:text-[3.2rem]">
            Tratar todo devedor igual é receita pra não receber nada.
          </h2>
          <p className="mx-auto mt-5 max-w-[560px] text-lg leading-8 text-white/65">
            A maioria das operações usa o mesmo canal, o mesmo texto e o mesmo timing pra todo mundo. E depois fica se perguntando por que a recuperação é tão baixa.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {painPoints.map(({ title, text }, i) => (
            <div
              key={title}
              className={`scroll-anim d${i + 1} group rounded-[24px] border border-white/15 bg-white/8 p-7 transition hover:bg-white/12 hover:border-white/25`}
            >
              <div className="h-1 w-10 rounded-full bg-[#8d7cff] transition group-hover:w-14" />
              <h3 className="mt-5 text-xl font-semibold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/65">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Produto ───────────────────────────────────────────────────────────────────

function Product() {
  const features = [
    {
      eyebrow: 'Leitura',
      title: 'Leitura da carteira',
      text: 'A PraxUs avalia cada contrato em aberto e classifica os devedores por propensão de pagamento, risco e urgência. Você sabe onde concentrar esforço antes de fazer qualquer contato.',
    },
    {
      eyebrow: 'Estratégia',
      title: 'Estratégia por devedor',
      text: 'Para cada perfil, a plataforma define canal, tom e cadência de contato. Cada decisão tem uma lógica por trás.',
    },
    {
      eyebrow: 'Execução',
      title: 'Cobrança via chatbot',
      text: 'O chatbot conduz conversas reais: negocia, responde dúvidas e oferece condições. Sem precisar de um atendente pra cada contato.',
    },
    {
      eyebrow: 'Operação',
      title: 'Painel da operação',
      text: 'Acompanhe em tempo real o desempenho da carteira, o andamento das negociações e os indicadores principais. Tudo no mesmo lugar.',
    },
  ];

  return (
    <section className="bg-[#f7f9fb] px-6 py-12 md:py-20 lg:px-8" id="produto">
      <div className="mx-auto max-w-[1100px]">
        <div className="scroll-anim text-center">
          <Badge>Produto</Badge>
          <h2 className="mt-6 font-display text-[1.9rem] font-semibold leading-tight tracking-[-0.05em] text-[#101938] sm:text-[3rem]">
            Do diagnóstico da carteira à conversa com o devedor.
          </h2>
          <p className="mx-auto mt-4 max-w-[400px] text-lg leading-8 text-[#5b6b7f]">
            Tudo em uma plataforma só.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {features.map(({ eyebrow, title, text }, i) => (
            <div
              key={title}
              className={`scroll-anim d${(i % 2) + 1} group relative overflow-hidden rounded-[24px] border border-[#dce5ef] bg-white p-7 shadow-[0_4px_18px_rgba(16,25,56,0.05)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(68,49,160,0.1)]`}
            >
              {/* Hover glow */}
              <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100 [background:radial-gradient(circle_at_top_left,rgba(68,49,160,0.07),transparent_60%)]" />
              {/* Top accent bar — visível em padrão, expande no hover */}
              <div className="mb-5 h-0.5 w-8 rounded-full bg-[linear-gradient(90deg,#4431a0,#8d7cff)] transition-all duration-500 group-hover:w-14" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4431a0]">
                {eyebrow}
              </span>
              <h3 className="mt-3 font-display text-[1.35rem] font-semibold leading-snug tracking-[-0.03em] text-[#101938]">
                {title}
              </h3>
              <p className="mt-3 text-base leading-7 text-[#5b6b7f]">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Como funciona ─────────────────────────────────────────────────────────────

function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Importe sua carteira',
      text: 'A PraxUs lê cada contrato em aberto e analisa perfil, atraso, histórico e sinais de risco. Em minutos você tem um diagnóstico completo.',
    },
    {
      number: '02',
      title: 'Receba o plano de ação',
      text: 'A plataforma monta automaticamente a estratégia de abordagem para cada devedor: qual canal usar, qual tom adotar e o que oferecer.',
    },
    {
      number: '03',
      title: 'Execute e acompanhe',
      text: 'O chatbot conduz as conversas ou repassa o roteiro pronto para sua equipe. Você acompanha tudo pelo dashboard e ajusta em tempo real.',
    },
  ];

  return (
    <section className="bg-white px-6 py-12 md:py-20 lg:px-8" id="como-funciona">
      <div className="mx-auto max-w-[1100px]">
        <div className="scroll-anim text-center">
          <Badge>Como funciona</Badge>
          <h2 className="mt-6 font-display text-[1.9rem] font-semibold leading-tight tracking-[-0.05em] text-[#101938] sm:text-[3rem]">
            Três passos e sua cobrança começa a trabalhar com lógica.
          </h2>
          <p className="mx-auto mt-4 max-w-[460px] text-lg leading-8 text-[#5b6b7f]">
            Sem treinamento longo, sem integração obrigatória para começar.
          </p>
        </div>

        <div className="mt-14 space-y-4">
          {steps.map(({ number, title, text }, i) => (
            <div
              key={number}
              className={`scroll-anim d${i + 1} group flex items-start gap-8 rounded-[24px] border border-[#dce5ef] bg-white p-8 shadow-[0_4px_18px_rgba(16,25,56,0.05)] transition duration-300 hover:border-[#c8d5e8] hover:shadow-[0_8px_24px_rgba(68,49,160,0.07)]`}
            >
              <span className="shrink-0 font-display text-[3rem] font-semibold leading-none tracking-[-0.05em] text-[#e8edf5] transition group-hover:text-[#d5ceff]">
                {number}
              </span>
              <div>
                <h3 className="font-display text-[1.25rem] font-semibold text-[#101938]">{title}</h3>
                <p className="mt-2 text-base leading-7 text-[#5b6b7f]">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Integrações — pipeline estilo n8n ────────────────────────────────────

const INPUT_NODES = [
  { label: 'WhatsApp', sub: 'Canal principal', accent: '#22c55e', float: 'node-float-a', dur: '3.2s', delay: '0s' },
  { label: 'E-mail', sub: 'Acompanhamento', accent: '#3b82f6', float: 'node-float-b', dur: '2.8s', delay: '0.5s' },
  { label: 'CRM', sub: 'Dados do cliente', accent: '#8b5cf6', float: 'node-float-c', dur: '3.6s', delay: '1s' },
];

const OUTPUT_NODES = [
  { label: 'n8n', sub: 'Automação de fluxo', accent: '#ea4b71', float: 'node-float-b', dur: '3.0s', delay: '0.3s' },
  { label: 'Dashboard', sub: 'Visão executiva', accent: '#f59e0b', float: 'node-float-a', dur: '3.4s', delay: '0.8s' },
  { label: 'Operador humano', sub: 'Escalamento', accent: '#4431a0', float: 'node-float-c', dur: '2.6s', delay: '1.3s' },
];

// placeholder para manter compatibilidade
const NET_NODES = [];

function FlowNode({ label, sub, accent, float: floatAnim, dur, delay }) {
  return (
    <div
      className="relative overflow-hidden rounded-[16px] border border-[#e4eaf4] bg-white px-5 py-3.5 shadow-[0_4px_18px_rgba(16,25,56,0.07)]"
      style={{ animation: `${floatAnim} ${dur} ease-in-out infinite`, animationDelay: delay }}
    >
      <div
        className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full"
        style={{ background: accent }}
      />
      <p className="pl-1 text-sm font-semibold text-[#101938]">{label}</p>
      <p className="pl-1 mt-0.5 text-xs text-[#8394a8]">{sub}</p>
    </div>
  );
}

function AnimatedPipe({ delay = '0s' }) {
  return (
    <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-[#e8edf5]">
      <div
        className="absolute top-0 h-full w-[35%] rounded-full bg-[linear-gradient(90deg,transparent,#6854d0,transparent)]"
        style={{ animation: `pipe-travel 2s linear infinite`, animationDelay: delay }}
      />
    </div>
  );
}

function IntegrationFlow() {
  return (
    <div className="overflow-hidden rounded-[32px] border border-[#dce5ef] bg-[linear-gradient(180deg,#fafbff,#f4f6ff)] p-6 sm:p-8 lg:p-10">
      {/* Labels de direção — só desktop */}
      <div className="mb-4 hidden md:grid md:grid-cols-[1fr_auto_auto_auto_1fr] md:gap-3 lg:gap-5">
        <p className="text-center text-[10px] font-semibold uppercase tracking-widest text-[#8394a8]">Entrada</p>
        <div className="w-8 sm:w-12 lg:w-16" />
        <div />
        <div className="w-8 sm:w-12 lg:w-16" />
        <p className="text-center text-[10px] font-semibold uppercase tracking-widest text-[#8394a8]">Saída</p>
      </div>
      {/* Desktop: pipeline horizontal */}
      <div className="hidden md:grid md:grid-cols-[1fr_auto_auto_auto_1fr] items-center gap-3 lg:gap-5">

        {/* Inputs */}
        <div className="flex flex-col gap-3">
          {INPUT_NODES.map((node) => (
            <FlowNode key={node.label} {...node} />
          ))}
        </div>

        {/* Pipes de entrada */}
        <div className="flex w-8 flex-col gap-[22px] sm:w-12 lg:w-16">
          <AnimatedPipe delay="0s" />
          <AnimatedPipe delay="0.65s" />
          <AnimatedPipe delay="1.3s" />
        </div>

        {/* Hub central */}
        <div className="flex justify-center">
          <div
            className="rounded-[24px] border-2 border-[#c5b8f5] bg-white px-5 py-5 text-center"
            style={{ animation: 'hub-glow 2.5s ease-in-out infinite' }}
          >
            <img
              alt="PraxUs AI"
              className="mx-auto h-10 w-10 rounded-xl object-contain"
              src="/praxus-logo.png"
            />
            <p className="mt-2 font-display text-sm font-semibold text-[#101938]">PraxUs AI</p>
            <p className="mt-0.5 text-[10px] text-[#8394a8]">hub central</p>
            <div className="mt-3 flex items-center justify-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e]" style={{ animation: 'node-float-a 1.4s ease-in-out infinite' }} />
              <span className="h-1.5 w-1.5 rounded-full bg-[#4431a0]" style={{ animation: 'node-float-b 1.4s ease-in-out infinite', animationDelay: '0.46s' }} />
              <span className="h-1.5 w-1.5 rounded-full bg-[#ea4b71]" style={{ animation: 'node-float-c 1.4s ease-in-out infinite', animationDelay: '0.92s' }} />
            </div>
          </div>
        </div>

        {/* Pipes de saída */}
        <div className="flex w-8 flex-col gap-[22px] sm:w-12 lg:w-16">
          <AnimatedPipe delay="0.3s" />
          <AnimatedPipe delay="0.95s" />
          <AnimatedPipe delay="1.6s" />
        </div>

        {/* Outputs */}
        <div className="flex flex-col gap-3">
          {OUTPUT_NODES.map((node) => (
            <FlowNode key={node.label} {...node} />
          ))}
        </div>

      </div>

      {/* Mobile: layout vertical centralizado */}
      <div className="flex flex-col items-center gap-4 md:hidden">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-[#8394a8]">Entrada</p>
        <div className="flex w-full max-w-[280px] flex-col gap-2.5">
          {INPUT_NODES.map((node) => (
            <FlowNode key={node.label} {...node} />
          ))}
        </div>
        <div className="flex h-8 w-[2px] flex-col overflow-hidden rounded-full bg-[#e8edf5]">
          <div
            className="w-full rounded-full bg-[linear-gradient(180deg,transparent,#6854d0,transparent)]"
            style={{ height: '40%', animation: 'pipe-travel 2s linear infinite', animationDirection: 'normal' }}
          />
        </div>
        <div
          className="rounded-[20px] border-2 border-[#c5b8f5] bg-white px-5 py-4 text-center"
          style={{ animation: 'hub-glow 2.5s ease-in-out infinite' }}
        >
          <img alt="PraxUs AI" className="mx-auto h-8 w-8 rounded-xl object-contain" src="/praxus-logo.png" />
          <p className="mt-1.5 font-display text-sm font-semibold text-[#101938]">PraxUs AI</p>
        </div>
        <div className="flex h-8 w-[2px] flex-col overflow-hidden rounded-full bg-[#e8edf5]">
          <div
            className="w-full rounded-full bg-[linear-gradient(180deg,transparent,#6854d0,transparent)]"
            style={{ height: '40%', animation: 'pipe-travel 2s linear infinite', animationDelay: '0.5s' }}
          />
        </div>
        <div className="flex w-full max-w-[280px] flex-col gap-2.5">
          {OUTPUT_NODES.map((node) => (
            <FlowNode key={node.label} {...node} />
          ))}
        </div>
        <p className="text-[10px] font-semibold uppercase tracking-widest text-[#8394a8]">Saída</p>
      </div>
    </div>
  );
}

function Integrations() {
  return (
    <section className="bg-[#f7f9fb] px-6 py-12 md:py-20 lg:px-8" id="integracoes">
      <div className="mx-auto max-w-[1100px]">
        <div className="scroll-anim text-center">
          <Badge>Integrações</Badge>
          <h2 className="mt-6 font-display text-[1.9rem] font-semibold leading-tight tracking-[-0.05em] text-[#101938] sm:text-[3rem]">
            A IA só faz sentido quando conecta tudo.
          </h2>
          <p className="mx-auto mt-4 max-w-[480px] text-lg leading-8 text-[#5b6b7f]">
            Dados entram, decisões saem. CRM, canais digitais, n8n e operação humana em um único fluxo coordenado.
          </p>
        </div>

        <div className="scroll-anim mt-14">
          <IntegrationFlow />
        </div>
      </div>
    </section>
  );
}

// ── Três superfícies ──────────────────────────────────────────────────────────

function ThreeSurfaces() {
  const surfaces = [
    {
      label: 'Landing comercial',
      title: 'Uma home que apresenta o valor',
      text: 'A página inicial apresenta o problema, posiciona a PraxUs AI e conduz o visitante para a prova no chatbot.',
      link: { label: 'Você está aqui', href: null },
    },
    {
      label: 'Chatbot dedicado',
      title: 'Uma demonstração que prova',
      text: 'O chatbot em página própria, em tela cheia, pronto para evoluir como uma experiência completa de cobrança conversacional.',
      link: { label: 'Abrir chatbot', href: CHAT_URL, external: true },
    },
    {
      label: 'Dashboard executivo',
      title: 'Uma camada que acompanha tudo',
      text: 'A liderança acompanha scores, clusters, recomendações e próximos passos em uma visão executiva única.',
      link: { label: 'Acessar dashboard', href: DASHBOARD_URL, external: true },
    },
  ];

  return (
    <section className="bg-white px-6 py-12 md:py-20 lg:px-8">
      <div className="mx-auto max-w-[1100px]">
        <div className="scroll-anim text-center">
          <Badge>Suite PraxUs</Badge>
          <h2 className="mt-6 font-display text-[1.9rem] font-semibold leading-tight tracking-[-0.05em] text-[#101938] sm:text-[3rem]">
            Três superfícies, cada uma com um trabalho claro.
          </h2>
        </div>

        <div className="mt-14 space-y-4">
          {surfaces.map(({ label, title, text, link }, i) => (
            <div
              key={label}
              className={`scroll-anim d${i + 1} group flex flex-col gap-4 rounded-[24px] border border-[#dce5ef] bg-[#f7f9fb] p-7 transition hover:border-[#c0cfe4] hover:bg-[#f4f2ff] sm:flex-row sm:items-center sm:justify-between`}
            >
              <div className="flex-1">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4431a0]">
                  {label}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#101938]">{title}</h3>
                <p className="mt-2 max-w-[540px] text-base leading-7 text-[#5b6b7f]">{text}</p>
              </div>
              <div className="shrink-0">
                {link.href ? (
                  <a
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#4431a0] transition hover:text-[#3a2a8c]"
                    href={link.href}
                    rel={link.external ? 'noreferrer' : undefined}
                    target={link.external ? '_blank' : undefined}
                  >
                    {link.label}
                    <svg className="h-4 w-4 transition group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24">
                      <path d="M5 12h12M13 6l6 6-6 6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </a>
                ) : (
                  <span className="cursor-default text-sm font-semibold text-[#4431a0] opacity-60">
                    {link.label}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── CTA Banner ────────────────────────────────────────────────────────────────

function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-[#0a0f24] px-6 py-12 md:py-20 text-center lg:px-8">
      {/* Blobs — diagonal + onda reversa, timing diferente do Problema */}
      <div
        className="pointer-events-none absolute -right-16 top-[-40px] h-[420px] w-[420px] rounded-full bg-[#4431a0]/30 blur-3xl"
        style={{ animation: 'blob-wave-diag 11s ease-in-out infinite' }}
      />
      <div
        className="pointer-events-none absolute -left-20 bottom-[-50px] h-80 w-80 rounded-full bg-[#6854d0]/24 blur-3xl"
        style={{ animation: 'blob-wave-cw 16s ease-in-out infinite reverse' }}
      />
      <div
        className="pointer-events-none absolute right-1/4 top-1/3 h-60 w-60 rounded-full bg-[#8d7cff]/14 blur-2xl"
        style={{ animation: 'blob-wave-ccw 21s ease-in-out infinite' }}
      />
      <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(rgba(255,255,255,0.055)_1px,transparent_1px)] [background-size:22px_22px]" />

      <div className="relative mx-auto max-w-[760px]">
        <div className="scroll-anim">
          <Badge variant="dark">Próximo passo</Badge>
          <h2 className="mt-6 font-display text-[1.9rem] font-semibold leading-tight tracking-[-0.05em] text-white sm:text-[3.4rem]">
            Sua carteira está parada. Isso tem solução.
          </h2>
          <p className="mx-auto mt-5 max-w-[460px] text-lg leading-8 text-white/65">
            Veja como a PraxUs abordaria os devedores da sua carteira, com estratégia real e personalizada.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {/* Botão primário: branco sólido, máximo contraste no fundo escuro */}
            <a
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#1a0f52] shadow-[0_4px_20px_rgba(255,255,255,0.12)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(255,255,255,0.2)]"
              href={CHAT_URL}
              target="_blank"
              rel="noreferrer"
            >
              Simular uma cobrança agora
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24">
                <path d="M5 12h12M13 6l6 6-6 6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </a>
            {/* Botão secundário: fundo sutil branco com borda visível */}
            <a
              className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition duration-300 hover:bg-white/20 hover:border-white/70"
              href={DASHBOARD_URL}
              rel="noreferrer"
              target="_blank"
            >
              Acessar o dashboard
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24">
                <path d="M5 12h12M13 6l6 6-6 6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── FAQ ────────────────────────────────────────────────────────────────────────

function FaqItem({ question, answer, isOpen, onToggle }) {
  return (
    <button
      className="w-full border-b border-[#eaeef5] px-7 py-6 text-left transition last:border-b-0 hover:bg-[#f0f4ff]"
      onClick={onToggle}
      type="button"
    >
      <div className="flex items-start justify-between gap-4">
        <p className="text-lg font-semibold leading-8 text-[#101938]">{question}</p>
        <span className="mt-0.5 shrink-0 text-2xl font-light text-[#4431a0]">
          {isOpen ? '−' : '+'}
        </span>
      </div>
      {isOpen && (
        <p className="mt-3 max-w-[760px] text-base leading-8 text-[#5b6b7f]">{answer}</p>
      )}
    </button>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);

  const items = [
    {
      question: 'O que exatamente a PraxUs AI resolve?',
      answer:
        'Resolve o problema de cobrar sem estratégia. Em vez de tratar a carteira inteira da mesma forma, a plataforma analisa cada devedor e define a melhor forma de abordá-lo. Menos esforço, mais recuperação.',
    },
    {
      question: 'Como a plataforma personaliza a abordagem?',
      answer:
        'Ela cruza tempo de atraso, histórico de relacionamento e perfil de risco pra classificar cada devedor. A partir disso, define canal, tom e cadência de contato. Cada abordagem tem uma lógica.',
    },
    {
      question: 'Preciso integrar algum sistema pra começar?',
      answer:
        'Não. Pra testar via chatbot, é só importar a carteira. A integração com seus sistemas pode ser feita depois, no seu ritmo.',
    },
    {
      question: 'Pra que tipo de empresa a PraxUs AI é indicada?',
      answer:
        'Pra qualquer operação que precise gerir uma carteira de inadimplentes com mais eficiência. Fintechs, varejistas com crédito próprio, escritórios de recuperação de crédito. Se você tem devedores pra contatar, a PraxUs tem lógica pra isso.',
    },
  ];

  return (
    <section className="bg-[#f7f9fb] px-6 py-12 md:py-20 lg:px-8" id="faq">
      <div className="mx-auto max-w-[860px]">
        <div className="scroll-anim text-center">
          <Badge>FAQ</Badge>
          <h2 className="mt-6 font-display text-[1.9rem] font-semibold leading-tight tracking-[-0.05em] text-[#101938] sm:text-[3rem]">
            Perguntas frequentes
          </h2>
        </div>

        <div className="scroll-anim mt-14 overflow-hidden rounded-[24px] border border-[#dce5ef] bg-white">
          {items.map((item, index) => (
            <FaqItem
              key={item.question}
              question={item.question}
              answer={item.answer}
              isOpen={open === index}
              onToggle={() => setOpen(open === index ? -1 : index)}
            />
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-[#5b6b7f]">
          Ainda tem dúvidas?{' '}
          <a className="font-semibold text-[#4431a0] hover:underline underline-offset-2" href={CHAT_URL} target="_blank" rel="noreferrer">
            Simule uma cobrança
          </a>{' '}
          e veja ao vivo.
        </p>
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────

function Footer() {
  const columns = [
    {
      title: 'Produto',
      links: [
        { label: 'Landing', href: '/' },
        { label: 'Chatbot', href: CHAT_URL, external: true },
        { label: 'Dashboard', href: DASHBOARD_URL, external: true },
      ],
    },
    {
      title: 'Funcionalidades',
      links: [
        { label: 'Leitura preditiva', href: '#produto' },
        { label: 'Estratégia por perfil', href: '#produto' },
        { label: 'Execução conversacional', href: CHAT_URL, external: true },
      ],
    },
    {
      title: 'Recursos',
      links: [
        { label: 'Como funciona', href: '#como-funciona' },
        { label: 'Integrações', href: '#integracoes' },
        { label: 'FAQ', href: '#faq' },
      ],
    },
  ];

  return (
    <footer className="border-t border-[#eaeef5] bg-white px-6 py-14 lg:px-8">
      <div className="mx-auto max-w-[1100px]">
        <div className="grid gap-12 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <a className="flex items-center gap-2.5" href="/">
              <img alt="PraxUs AI" className="h-9 w-9 rounded-xl object-contain" src="/praxus-logo.png" />
              <p className="font-display text-[1.15rem] font-semibold tracking-[-0.04em] text-[#101938]">
                PraxUs <span className="text-[#4431a0]">AI</span>
              </p>
            </a>
            <p className="mt-4 max-w-[240px] text-sm leading-7 text-[#5b6b7f]">
              Cobrança adaptativa, preditiva e automatizada para operações de alta exigência.
            </p>
          </div>

          {columns.map(({ title, links }) => (
            <div key={title}>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8a9aad]">{title}</p>
              <div className="mt-4 space-y-3">
                {links.map(({ label, href, external }) => (
                  <a
                    key={label}
                    className="block py-1 text-sm text-[#4f6174] transition hover:text-[#4431a0]"
                    href={href}
                    rel={external ? 'noreferrer' : undefined}
                    target={external ? '_blank' : undefined}
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#eaeef5] pt-8 sm:flex-row">
          <p className="text-sm text-[#8a9aad]">© 2026 PraxUs AI. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}

// ── Export ────────────────────────────────────────────────────────────────────

export function MarketingLanding() {
  useScrollAnimations();

  return (
    <div className="bg-white text-[#101938]">
      <Navigation />
      <Hero />
      <Problem />
      <Product />
      <HowItWorks />
      <Integrations />
      <ThreeSurfaces />
      <CtaBanner />
      <Faq />
      <Footer />
    </div>
  );
}
