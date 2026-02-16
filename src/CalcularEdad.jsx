function CalcularEdad() {

  const calcularEdad = (añoNacimiento) => {
    const añoActual = new Date().getFullYear();
    return añoActual - añoNacimiento;
  };

  return (
    <div>
      <h2>Cálculo de Edad</h2>

      <p>Si nació en 1995, tiene aproximadamente {calcularEdad(1995)} años.</p>
      <p>Si nació en 2000, tiene aproximadamente {calcularEdad(2000)} años.</p>
      <p>Si nació en 2010, tiene aproximadamente {calcularEdad(2010)} años.</p>

    </div>
  );
}

export default CalcularEdad;