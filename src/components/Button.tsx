function Button({ variant = "primary", label, customCss = "" }: {
  variant?: "primary" | "outline";
  label: string;
  customCss?: string;
}) {
  const base = "text-base font-medium whitespace-nowrap rounded-2xl px-6 py-3 cursor-pointer transition-all duration-300 border-2";
  
  const variants = {
    primary: `
      bg-accent-500 text-white! border-accent-500
      shadow-[0_4px_12px_rgba(109,33,60,0.3)]
      hover:bg-accent-600 hover:border-accent-600 hover:shadow-[0_6px_20px_rgba(109,33,60,0.4)] hover:-translate-y-0.5
      active:scale-[0.98]
    `,
    outline: `
      text-accent-500 border-accent-500 bg-white
      hover:bg-accent-500 hover:text-white hover:shadow-[0_4px_12px_rgba(109,33,60,0.2)]
      active:scale-[0.98]
    `,
  };

  return (
    <button className={`${base} ${variants[variant]} ${customCss}`}>
      {label}
    </button>
  );
}

export default Button;
