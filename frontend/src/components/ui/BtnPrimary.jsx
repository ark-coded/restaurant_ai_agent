export default function BtnPrimary({ children, className = '', disabled = false, ...rest }) {
  return (
    <button
      className={`btn-primary ${className}`}
      disabled={disabled}
      {...rest}
    >
      {children}
    </button>
  )
}