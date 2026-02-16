function Perfil({ nombre, edad, ciudad }) {
  return (
    <div >
      <h3>{nombre}</h3>
      <p>Edad: {edad}</p>
      <p>
        Ciudad: {ciudad && ciudad.trim() !== "" ? ciudad : "Ciudad no registrada"}
      </p>
    </div>
  );
}

export default Perfil;
