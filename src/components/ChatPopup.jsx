import { useEffect, useRef, useState } from 'react';

function MessageBubble({ message }) {
  const isAssistant = message.role === 'assistant';

  return (
    <div className={`flex ${isAssistant ? 'justify-start' : 'justify-end'}`}>
      <div
        className={`max-w-[84%] rounded-[22px] px-4 py-3 shadow-[0_10px_24px_rgba(16,25,56,0.08)] ${
          isAssistant
            ? 'rounded-bl-[8px] bg-[linear-gradient(180deg,#ffffff,#f4f7ff)] text-[#1b2750]'
            : 'rounded-br-[8px] bg-[linear-gradient(145deg,#1b2d61,#4431a0)] text-white'
        }`}
      >
        <p className={`font-inter text-[11px] ${isAssistant ? 'text-[#6d7897]' : 'text-white/70'}`}>
          {isAssistant ? 'PraxUs AI' : 'Você'}
        </p>
        <p className="mt-1 text-sm leading-6">{message.content}</p>
      </div>
    </div>
  );
}

export function ChatPopup({ clientName, isOpen, isTyping, messages, onSendMessage, statusMessage }) {
  const [draft, setDraft] = useState('');
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [isOpen, messages, isTyping]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 220);

    return () => window.clearTimeout(timer);
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    const value = draft.trim();

    if (!value || isTyping) {
      return;
    }

    setDraft('');
    await onSendMessage(value);
  };

  return (
    <section className="mt-2 flex h-[520px] w-full flex-col overflow-hidden rounded-[28px] border border-white/60 bg-[linear-gradient(180deg,rgba(255,255,255,0.97),rgba(244,247,255,0.94))] shadow-[0_24px_56px_rgba(15,23,54,0.14)] backdrop-blur-xl">
      <header className="flex items-center justify-between bg-[linear-gradient(135deg,#1b2d61,#4431a0)] px-5 py-4 text-white">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10">
            <img alt="PraxUs AI" className="h-6 w-6 object-contain brightness-0 invert" src="/favicon-praxus.png" />
          </div>
          <div>
            <p className="font-inter text-xs font-medium uppercase tracking-[0.12em] text-white/70">Chat de cobrança</p>
            <p className="font-inter text-base font-medium text-white">{clientName ? `Chat de ${clientName}` : 'PraxUs AI'}</p>
          </div>
        </div>
      </header>

      <div className="border-b border-[#e4e9f7] bg-white/70 px-5 py-3">
        <p className="font-inter text-xs font-medium uppercase tracking-[0.12em] text-[#6f7b99]">{statusMessage}</p>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4" ref={scrollRef}>
        <div className="flex flex-col gap-3">
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
          {isTyping ? (
            <div className="flex justify-start">
              <div className="rounded-[22px] rounded-bl-[8px] bg-white px-4 py-3 text-[#67738f] shadow-[0_10px_24px_rgba(16,25,56,0.08)]">
                <p className="font-inter text-[11px] text-[#6d7897]">PraxUs AI</p>
                <div className="mt-1 flex items-center gap-1.5">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#4431a0] [animation-delay:-0.2s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#4431a0] [animation-delay:-0.1s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#4431a0]" />
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <form className="border-t border-[#e4e9f7] bg-white/88 p-4" onSubmit={handleSubmit}>
        <div className="flex items-center gap-3">
          <input
            className="font-inter h-12 flex-1 rounded-full border border-[#dbe2f5] bg-[#f8faff] px-4 text-sm text-[#17224c] outline-none transition placeholder:text-[#93a0c0] focus:border-[#b7c3ea] focus:bg-white"
            disabled={isTyping}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Digite sua mensagem..."
            ref={inputRef}
            value={draft}
          />
          <button
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[linear-gradient(135deg,#1b2d61,#4431a0)] text-white shadow-[0_14px_28px_rgba(27,45,97,0.24)] transition hover:brightness-[1.04] disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isTyping || !draft.trim()}
            type="submit"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24">
              <path d="M5 12h12M13 6l6 6-6 6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
            </svg>
          </button>
        </div>
      </form>
    </section>
  );
}
