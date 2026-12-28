const variants = {
  primary: "bg-brand-600 text-white hover:bg-brand-700",
  secondary: "border border-slate-200 bg-white text-slate-800 hover:bg-slate-100",
  outline:
    "border border-slate-200 bg-white text-slate-800 hover:border-brand-600 hover:text-brand-700",
  danger: "border border-red-200 bg-white text-red-700 hover:bg-red-50",
};

const sizes = {
  sm: "px-3.5 py-1.5 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-base",
  nav: "h-10 w-24 px-0 py-0 text-sm",
};

// <Button>Save</Button>
// <Button as={Link} to="/login">Login</Button>   (looks like a button, works as a link)
export default function Button({
  as: Component = "button",
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) {
  return (
    <Component
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-bold transition-colors focus:outline-none
        focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]}
        ${sizes[size]} ${className}`}
      {...props}
    />
  );
}
