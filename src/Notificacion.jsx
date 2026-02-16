function Notificaciones() {

  const notificaciones = [
    "Tienes un nuevo mensaje",
    "Tu pedido fue enviado",
    "Actualización disponible"
  ];

  const mostrarNotificaciones = true;

  return (
    <div>
      <h2>Notificaciones</h2>

      {
        mostrarNotificaciones && (
          notificaciones.length > 0
            ? (
              <ul>
                {notificaciones.map((noti, index) => (
                  <li key={index}>{noti}</li>
                ))}
              </ul>
            )
            : <p>No hay notificaciones</p>
        )
      }

      {
        !mostrarNotificaciones && <p>No hay notificaciones</p>
      }

    </div>
  );
}

export default Notificaciones;