const variants = {
  primary: "bg-brand-600 text-white hover:bg-brand-700",
  secondary: "bg-white text-slate-900 hover:bg-brand-100",
  outline:
    "border-2 border-slate-200 bg-white text-slate-900 hover:border-brand-600 hover:text-brand-700",
  danger: "border-2 border-red-200 bg-white text-red-700 hover:bg-red-50",
};

const sizes = {
  sm: "px-3.5 py-1.5 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-base",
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
      className={`inline-flex items-center justify-center gap-2 rounded-full font-bold transition-colors focus:outline-none 
        focus-visible:ring-4 focus-visible:ring-brand-300 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} 
        ${sizes[size]} ${className}`}
      {...props}
    />
  );
}