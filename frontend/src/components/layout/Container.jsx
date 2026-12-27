// Keeps content centred. 
export default function Container({ className = "", children }) {
  return (
    <div className={`mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 2xl:px-16 ${className}`}>
      {children}
    </div>
  );
}