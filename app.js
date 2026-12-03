// ===== Credenciales de la caja (dominio: cafetería) =====
const USUARIO_CAJA_CAFE = "cajero_cafe_tunombre";
const CLAVE_CAJA_CAFE = "Espresso#Caja2026";
const MAX_INTENTOS_CAJA = 3;
const TASA_IMPOCONSUMO = 0.08;

const CARTA_CAFETERIA = {
  1: { nombre: "Tinto", precio: 3000 },
  2: { nombre: "Capuchino", precio: 7500 },
  3: { nombre: "Croissant", precio: 6000 },
};

// Entrada de datos: prompt del navegador o prompt-sync en Node
const pedirDato = typeof prompt === "function" ? prompt : require("prompt-sync")({ sigint: true });
const leerTexto = (mensaje) => String(pedirDato(mensaje) ?? "").trim();

// ===== Funciones flecha con parámetros y return =====
const calcularSubtotalPedido = (precio, cantidad) => precio * cantidad;
const calcularTotalConImpoconsumo = (subtotal, tasa) => subtotal + subtotal * tasa;
const calcularCambioCliente = (pago, total) => pago - total;
const calcularPromedioVenta = (totalDia, numeroVentas) =>
  numeroVentas > 0 ? totalDia / numeroVentas : 0;

// ===== Control de acceso =====
function validarAccesoCajaCafe() {
  let intentos = 0;
  let accesoConcedido = false;

  while (intentos < MAX_INTENTOS_CAJA && !accesoConcedido) {
    const usuario = leerTexto("Usuario de la caja: ");
    const clave = leerTexto("Contraseña: ");
    intentos++;

    if (usuario === USUARIO_CAJA_CAFE && clave === CLAVE_CAJA_CAFE) {
      accesoConcedido = true;
      console.log("☕ Acceso concedido. Bienvenido a la caja de la cafetería.");
    } else {
      const restantes = MAX_INTENTOS_CAJA - intentos;
      if (restantes > 0) {
        console.log(`Credenciales incorrectas. Intentos restantes: ${restantes}`);
      } else {
        console.log("⛔ Caja bloqueada: agotaste los 3 intentos.");
      }
    }
  }
  return accesoConcedido;
}

// ===== Registro de una venta; retorna el total cobrado (0 si se cancela) =====
function registrarVentaCafeteria() {
  console.log("\n--- Carta ---");
  for (const codigo in CARTA_CAFETERIA) {
    const { nombre, precio } = CARTA_CAFETERIA[codigo];
    console.log(`${codigo}. ${nombre} - $${precio}`);
  }

  const producto = CARTA_CAFETERIA[leerTexto("Código del producto: ")];
  const cantidad = Number(leerTexto("Cantidad: "));

  if (!producto || !(cantidad > 0)) {
    console.log("Producto o cantidad no válidos. Venta cancelada.");
    return 0;
  }

  const subtotal = calcularSubtotalPedido(producto.precio, cantidad);
  const total = calcularTotalConImpoconsumo(subtotal, TASA_IMPOCONSUMO);
  console.log(`Subtotal: $${subtotal} | Total con impoconsumo (8%): $${total}`);

  const pago = Number(leerTexto("Pago del cliente ($): "));
  if (!(pago >= total)) {
    console.log("Pago insuficiente. Venta cancelada.");
    return 0;
  }

  console.log(`Cambio para el cliente: $${calcularCambioCliente(pago, total)}`);
  return total;
}

// ===== Menú principal =====
function ejecutarOperacionesCafeteria() {
  let ventasDelDia = 0;
  let numeroVentas = 0;
  let opcion;

  do {
    console.log("\n=== CAJA CAFETERÍA ===");
    console.log("1. Registrar venta");
    console.log("2. Ver resumen del día");
    console.log("3. Salir");
    opcion = leerTexto("Elige una opción: ");

    switch (opcion) {
      case "1": {
        const cobrado = registrarVentaCafeteria();
        if (cobrado > 0) {
          ventasDelDia += cobrado;
          numeroVentas++;
        }
        break;
      }
      case "2":
        console.log(`Ventas: ${numeroVentas} | Total: $${ventasDelDia}`);
        console.log(`Promedio por venta: $${calcularPromedioVenta(ventasDelDia, numeroVentas)}`);
        break;
      case "3":
        console.log("Cerrando la caja. ¡Hasta mañana!");
        break;
      default:
        console.log("Opción no válida, intenta de nuevo.");
    }
  } while (opcion !== "3");
}

function iniciarCajaCafeteria() {
  if (validarAccesoCajaCafe()) {
    ejecutarOperacionesCafeteria();
  }
}

iniciarCajaCafeteria();