export function Button({ children, className = '', href, onClick, variant = 'primary', type = 'button' }) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4431a0]';

  const variantClasses = {
    primary:
      'bg-[linear-gradient(135deg,#352483_0%,#4431a0_56%,#6a58cd_100%)] !text-[#fcfcff] shadow-[0_16px_40px_rgba(68,49,160,0.28)] hover:-translate-y-0.5 hover:brightness-[1.03]',
    secondary:
      'border border-[#d8def1] bg-white/82 text-[#1b2d61] shadow-[0_12px_24px_rgba(15,23,54,0.06)] hover:-translate-y-0.5 hover:border-[#b9c3e5] hover:bg-white',
    ghost: 'text-[#1b2d61] hover:bg-white/70',
  };

  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`.trim();

  if (href) {
    return (
      <a className={classes} href={href}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} onClick={onClick} type={type}>
      {children}
    </button>
  );
}
