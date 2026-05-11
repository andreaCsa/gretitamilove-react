function Boton({ children, variant = "primary", type = "button", ...props }) {
  return (
    <button className={`boton boton--${variant}`} type={type} {...props}>
      {children}
    </button>
  )
}

export default Boton
