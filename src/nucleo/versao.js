// Saiu versão nova do app? O que o GitHub responde é dado de fora: daqui para dentro só passam três números.
const partes = v => /^v?(\d{1,5})\.(\d{1,5})\.(\d{1,5})$/.exec(v ?? '')?.slice(1).map(Number) ?? null;

/** o número da versão publicada, sem o v, se ela for mais nova que a instalada; senão, null */
export function versaoNova(publicada, instalada) {
  const a = partes(publicada), b = partes(instalada);
  if (!a || !b) return null;
  const i = a.findIndex((n, k) => n !== b[k]);
  return i >= 0 && a[i] > b[i] ? a.join('.') : null;
}
