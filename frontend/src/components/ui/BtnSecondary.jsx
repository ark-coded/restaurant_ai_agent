export default function BtnSecondary({ children, className = '', disabled = false, ...rest }) {
  return (
    <button
      className={`btn-secondary ${className}`}
      disabled={disabled}
      {...rest}
    >
      {children}
    </button>
  )
}