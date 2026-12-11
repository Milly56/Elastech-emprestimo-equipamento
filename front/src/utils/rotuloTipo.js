const rotulos = {
  NOTEBOOK: 'Notebook',
  MONITOR: 'Monitor',
  MOUSE: 'Mouse',
  TECLADO: 'Teclado',
  HEADSET: 'Headset',
  OUTRO: 'Outro',
}

export default function rotuloTipo(tipo) {
  return rotulos[tipo] ?? tipo ?? '-'
}
