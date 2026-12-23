const variants = {
  primary: 'bg-rose text-white hover:bg-mauve shadow-[0_10px_24px_rgba(112,84,91,0.16)]',
  secondary: 'border border-rose/40 bg-transparent text-warm hover:bg-blush/40',
  ghost: 'bg-transparent text-mauve hover:bg-blush/30',
};

export default function Button({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  disabled = false,
  className = '',
  ...props
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`min-h-11 cursor-pointer rounded-full px-6 py-3 font-body text-base font-semibold transition duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mauve focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant] || variants.primary} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
