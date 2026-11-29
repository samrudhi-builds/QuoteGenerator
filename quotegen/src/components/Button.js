export default function Button({ children, className = "", ...buttonProps }) {
  return (
    <button type="button" className={className} {...buttonProps}>
      {children}
    </button>
  );
}
