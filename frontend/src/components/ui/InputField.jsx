export default function InputField({ className = '', disabled = false, ...rest }) {
  return (
    <input
      className={`input-field ${className}`}
      disabled={disabled}
      {...rest}
    />
  )
}