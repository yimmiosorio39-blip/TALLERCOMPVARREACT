function ProductopStock() {

  const productos = [
    { id: 1, nombre: "Laptop", precio: 1200, stock: 5 },
    { id: 2, nombre: "Mouse", precio: 25, stock: 0 },
    { id: 3, nombre: "Teclado", precio: 45, stock: 8 }
  ];

  return (
    <div>
      <h2>Lista de Productos</h2>

      {productos.map((producto) => (
        <div 
          key={producto.id}
          
        >
          <h3>{producto.nombre}</h3>
          <p>Precio: ${producto.precio}</p>

          <p>
            Estado:{" "}
            {producto.stock > 0 ? (
              <span>Disponible</span>
            ) : (
              <span >Agotado</span>
            )}
          </p>

        </div>
      ))}

    </div>
  );
}

export default ProductopStock;
