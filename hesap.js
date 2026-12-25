// Ortak hesaplar. Bağımlılık yok, internet isteği yok.
export function sayi(yazi) {
  return Number(String(yazi ?? '').trim().replace(',', '.'));
}

export function yakit({ km, tuketim, fiyat, kisi = 1, donus = false }) {
  if (![km, tuketim, fiyat].every((n) => Number.isFinite(n) && n > 0)) return null;
  const yol = donus ? km * 2 : km;
  const litre = yol * tuketim / 100;
  const tutar = litre * fiyat;
  return { km: yol, litre, tutar, kisiBasi: tutar / Math.max(1, Math.floor(kisi) || 1) };
}
