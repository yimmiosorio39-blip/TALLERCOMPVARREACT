function Panel() {

  const logueado = true;
  const rol = "admin";

  const mensaje = !logueado
    ? "Inicie sesión"
    : rol === "admin"
    ? "Panel Admin"
    : "Panel Usuario";

  return (
    <div>
      <h3>Acceso</h3>
      <p>{mensaje}</p>
    </div>
  );
}

export default Panel;