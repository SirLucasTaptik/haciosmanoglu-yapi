// Site üzerindeki "E-posta gönder" butonları bu adreslerin hepsine birden
// e-posta açar (form yok — ziyaretçinin kendi e-posta uygulaması açılır).
export const CONTACT_EMAIL_RECIPIENTS = [
  "irfancemhaci@hotmail.com",
  "farukhaciosmanoglu@ymail.com",
  "ezgihaciosmanoglu@gmail.com",
];

const subject = "Hacıosmanoğlu Yapı — Bilgi / Keşif Talebi";
const body = [
  "Merhaba,",
  "",
  "Ad Soyad:",
  "Telefon:",
  "Konu / Talep:",
  "",
].join("\n");

export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL_RECIPIENTS.join(",")}?subject=${encodeURIComponent(
  subject
)}&body=${encodeURIComponent(body)}`;
