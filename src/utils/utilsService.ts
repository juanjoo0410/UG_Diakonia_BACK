export function limpiarTildes(texto: string = ''): string {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

export function capitalizarPrimeraLetra(texto: string = ''): string {
  return texto.charAt(0).toUpperCase() + texto.slice(1).toLowerCase();
}

export function normalizarFecha(fechaRaw: string | number): Date {
  if (!fechaRaw) return new Date();

  if (typeof fechaRaw === 'number') {
    return excelDateToJSDate(fechaRaw);
  }

  const cleanFecha = fechaRaw.trim();

  const matchDMY = cleanFecha.match(/^(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})$/);
  if (matchDMY) {
    const [_, dd, mm, yyyy] = matchDMY;
    return new Date(Number(yyyy), Number(mm) - 1, Number(dd));
  }

  const matchYMD = cleanFecha.match(/^(\d{4})[\/-](\d{1,2})[\/-](\d{1,2})$/);
  if (matchYMD) {
    const [_, yyyy, mm, dd] = matchYMD;
    return new Date(Number(yyyy), Number(mm) - 1, Number(dd));
  }

  return new Date();
}

export function excelDateToJSDate(serial: number): Date {
  // Excel considera 1900 como año bisiesto, hay que restar 1 día
  const excelEpoch = new Date(1900, 0, 1);
  const days = Math.floor(serial) - 1;
  const ms = days * 24 * 60 * 60 * 1000;
  return new Date(excelEpoch.getTime() + ms);
}

export function getNumeroSemana(fecha: string): number {
  const date = new Date(fecha);
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));

  // Esto desplaza el inicio de la semana al viernes.
  d.setUTCDate(d.getUTCDate() + 3);

  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const anioInicio = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const diferenciaMs = d.getTime() - anioInicio.getTime();
  const numeroSemana = Math.ceil(((diferenciaMs / 86400000) + 1) / 7);

  return numeroSemana;
}

export function calcularZScoreLMS(valor: number, l: number, m: number, s: number): number {
  if (valor <= 0 || m <= 0 || s <= 0) {
    throw new Error('Los valores de medición y parámetros LMS deben ser mayores que cero.');
  }

  if (Math.abs(l) < 1e-9) return Math.log(valor / m) / s;

  return (Math.pow(valor / m, l) - 1) / (l * s);
}

export function calcularValorDesdeZScore(z: number, l: number, m: number, s: number): number {
  if (m <= 0 || s <= 0) return 0;

  let valor: number;
  if (Math.abs(l) < 1e-7) {
    valor = m * Math.exp(s * z);
  } else {
    const base = 1 + l * s * z;
    if (base <= 0) return 0;
    valor = m * Math.pow(base, 1 / l);
  }

  return Number(valor.toFixed(2));
}