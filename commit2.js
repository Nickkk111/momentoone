function ejecutarOperacionesCafeteria() {
  let ventasDelDia = 0;
  let opcion;

  do {
    console.log("\n=== CAJA CAFETERÍA ===");
    console.log("1. Registrar venta");
    console.log("2. Ver total del día");
    console.log("3. Salir");
    opcion = leerTexto("Elige una opción: ");

    switch (opcion) {
      case "1": {
        const precio = Number(leerTexto("Precio unitario ($): "));
        const cantidad = Number(leerTexto("Cantidad: "));
        if (precio > 0 && cantidad > 0) {
          ventasDelDia += precio * cantidad;
          console.log(`Venta registrada: $${precio * cantidad}`);
        } else {
          console.log("Datos inválidos.");
        }
        break;
      }
      case "2":
        console.log(`Total vendido hoy: $${ventasDelDia}`);
        break;
      case "3":
        console.log("Cerrando la caja. ¡Hasta mañana!");
        break;
      default:
        console.log("Opción no válida, intenta de nuevo.");
    }
  } while (opcion !== "3");
}