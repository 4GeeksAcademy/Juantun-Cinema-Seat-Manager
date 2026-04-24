// Dimensiones fijas de la sala de cine (8x10).
export const FILAS = 8;
export const COLUMNAS = 10;

export type Sala = number[][];

// Crea una sala vacia llena de 0 (asientos libres).
export function inicializarSalaVacia(): Sala {
  const sala: Sala = [];

  for (let f = 0; f < FILAS; f++) {
    const fila: number[] = [];
    for (let c = 0; c < COLUMNAS; c++) {
      fila.push(0);
    }
    sala.push(fila);
  }

  return sala;
}

// Crea una sala llena de 1 (asientos ocupados).
export function inicializarSalaLlena(): Sala {
  const sala: Sala = [];

  for (let f = 0; f < FILAS; f++) {
    const fila: number[] = [];
    for (let c = 0; c < COLUMNAS; c++) {
      fila.push(1);
    }
    sala.push(fila);
  }

  return sala;
}

// Imprime la sala en consola con indices de filas y columnas.
// L = libre, X = ocupado.
export function mostrarSala(sala: Sala): void {
  let encabezadoColumnas = "";
  for (let c = 0; c < COLUMNAS; c++) {
    encabezadoColumnas += String(c + 1).padStart(2, " ");
    if (c < COLUMNAS - 1) {
      encabezadoColumnas += " ";
    }
  }

  console.log("    " + encabezadoColumnas);

  for (let f = 0; f < FILAS; f++) {
    let visualFila = "";
    for (let c = 0; c < COLUMNAS; c++) {
      visualFila += sala[f][c] === 1 ? " X" : " L";
      if (c < COLUMNAS - 1) {
        visualFila += " ";
      }
    }
    console.log(`F${String(f + 1).padStart(2, "0")} ${visualFila}`);
  }
}

// Intenta reservar un asiento usando fila y columna en base 1.
// Valida rango y disponibilidad antes de cambiar de 0 a 1.
export function reservarAsiento(sala: Sala, fila: number, columna: number): boolean {
  const filaValida = fila >= 1 && fila <= FILAS;
  const columnaValida = columna >= 1 && columna <= COLUMNAS;

  if (!filaValida || !columnaValida) {
    console.log(`Posicion invalida: fila ${fila}, columna ${columna}.`);
    return false;
  }

  const f = fila - 1;
  const c = columna - 1;

  if (sala[f][c] === 1) {
    console.log(`Error: el asiento (${fila}, ${columna}) ya esta ocupado.`);
    return false;
  }

  sala[f][c] = 1;
  console.log(`Reserva confirmada para el asiento (${fila}, ${columna}).`);
  return true;
}

// Cuenta asientos ocupados (1) y libres (0) recorriendo toda la matriz.
export function contarAsientos(sala: Sala): [number, number] {
  let ocupados = 0;
  let disponibles = 0;

  for (let f = 0; f < FILAS; f++) {
    for (let c = 0; c < COLUMNAS; c++) {
      if (sala[f][c] === 1) {
        ocupados++;
      } else {
        disponibles++;
      }
    }
  }

  return [ocupados, disponibles];
}

// Busca el primer par de asientos libres contiguos horizontalmente.
// Devuelve coordenadas en base 1 del asiento inicial del par.
export function buscarDosContiguos(sala: Sala): [number, number] | null {
  for (let f = 0; f < FILAS; f++) {
    for (let c = 0; c < COLUMNAS - 1; c++) {
      if (sala[f][c] === 0 && sala[f][c + 1] === 0) {
        return [f + 1, c + 1];
      }
    }
  }

  return null;
}

// Muestra el resultado de conteo y busqueda de contiguos para una sala dada.
export function mostrarResumen(sala: Sala): void {
  const [ocupados, disponibles] = contarAsientos(sala);
  console.log(`Ocupados: ${ocupados} | Disponibles: ${disponibles}`);

  const par = buscarDosContiguos(sala);
  if (par) {
    const [fila, columna] = par;
    console.log(
      `Primer par contiguo libre encontrado en fila ${fila}, columnas ${columna} y ${columna + 1}.`
    );
  } else {
    console.log("No hay pares de asientos contiguos libres en la sala.");
  }
}

// Crea una copia profunda sencilla de la sala para no compartir referencias.
export function clonarSala(sala: Sala): Sala {
  const copia: Sala = [];

  for (let f = 0; f < FILAS; f++) {
    const filaCopia: number[] = [];
    for (let c = 0; c < COLUMNAS; c++) {
      filaCopia.push(sala[f][c]);
    }
    copia.push(filaCopia);
  }

  return copia;
}

// =========================
// Pruebas en consola
// =========================

export function ejecutarEscenarios(): void {
  // Escenario 1: sala vacia.
  console.log("\n=== ESCENARIO 1: SALA VACIA ===");
  const salaVacia = inicializarSalaVacia();
  mostrarSala(salaVacia);
  mostrarResumen(salaVacia);

  // Escenario 2: sala parcialmente ocupada.
  console.log("\n=== ESCENARIO 2: SALA PARCIALMENTE OCUPADA ===");
  const salaParcial = inicializarSalaVacia();

  reservarAsiento(salaParcial, 1, 1);
  reservarAsiento(salaParcial, 1, 2);
  reservarAsiento(salaParcial, 3, 5);
  reservarAsiento(salaParcial, 5, 8);

  // Prueba de asiento ya ocupado.
  reservarAsiento(salaParcial, 1, 1);

  // Prueba de posicion invalida.
  reservarAsiento(salaParcial, 9, 1);

  mostrarSala(salaParcial);
  mostrarResumen(salaParcial);

  // Escenario 3: sala casi llena con asientos sueltos (sin contiguos).
  console.log("\n=== ESCENARIO 3: SALA CASI LLENA (SOLO ASIENTOS SUELTOS) ===");
  const salaCasiLlena = inicializarSalaLlena();

  // Se liberan asientos aislados para evitar pares contiguos horizontales.
  salaCasiLlena[0][0] = 0;
  salaCasiLlena[0][2] = 0;
  salaCasiLlena[1][4] = 0;
  salaCasiLlena[2][6] = 0;
  salaCasiLlena[3][8] = 0;
  salaCasiLlena[7][9] = 0;

  mostrarSala(salaCasiLlena);
  mostrarResumen(salaCasiLlena);

  // Escenario 4: sala completamente llena.
  console.log("\n=== ESCENARIO 4: SALA COMPLETAMENTE LLENA ===");
  const salaLlena = clonarSala(inicializarSalaLlena());
  mostrarSala(salaLlena);
  mostrarResumen(salaLlena);
}