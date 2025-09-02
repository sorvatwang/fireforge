
export function Button({ children, className = "", ...props }) {
  return (
    <button
      className={`px-4 py-2 rounded-xl shadow-md transition ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
