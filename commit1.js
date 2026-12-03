// ===== Credenciales de la caja (dominio: cafetería) =====
const USUARIO_CAJA_CAFE = "cajero_cafe_tunombre";
const CLAVE_CAJA_CAFE = "Espresso#Caja2026";
const MAX_INTENTOS_CAJA = 3;

// Entrada de datos: prompt del navegador o prompt-sync en Node
const pedirDato = typeof prompt === "function" ? prompt : require("prompt-sync")({ sigint: true });
const leerTexto = (mensaje) => String(pedirDato(mensaje) ?? "").trim();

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

function iniciarCajaCafeteria() {
  if (validarAccesoCajaCafe()) {
    console.log("Menú de la caja en construcción...");
  }
}

iniciarCajaCafeteria();