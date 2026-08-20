function Button({
  children,
  type = "button",
  variant = "primary",
  className = "",
  onClick,
}) {
  const buttonClass = `btn btn-${variant} ${className}`;

  return (
    <button
      type={type}
      className={buttonClass}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;