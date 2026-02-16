import SaludoUsuario1 from "./SaludoUsuario1";

function SaludoUsuario2() {
  return (
    <div>
      <h2>Saludos</h2>

      <SaludoUsuario1 mensaje="Hola" nombre="Carlos" />
      <SaludoUsuario1 mensaje="Bienvenido" nombre="Ana" />
      <SaludoUsuario1 mensaje="Buenas tardes" nombre="Luis" />

    </div>
  );
}

export default SaludoUsuario2;
