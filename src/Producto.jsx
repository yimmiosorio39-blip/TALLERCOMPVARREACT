function Producto() {

  const productos = [
    { id: 1, nombre: "Laptop", precio: 1200 },
    { id: 2, nombre: "Mouse", precio: 25 },
    { id: 3, nombre: "Teclado", precio: 45 }
  ];

  return (
    <div>
      <h2>Lista de Productos</h2>

      <div>
        {productos.map((producto) => (
          <div 
            key={producto.id}
            
          >
            <h3>{producto.nombre}</h3>
            <p>Precio: ${producto.precio}</p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Producto;
