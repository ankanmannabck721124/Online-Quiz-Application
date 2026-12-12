export default function Button({ children, onClick, variant = 'primary', className = '' }) {
  return (
    <button
      className={`button button-${variant} ${className}`.trim()}
      type="button"
      onClick={onClick}
    >
      {children}
    </button>
  );
}