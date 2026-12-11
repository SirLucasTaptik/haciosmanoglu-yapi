import { defineField, defineType } from "sanity";

export const contactInfo = defineType({
  name: "contactInfo",
  title: "İletişim Bilgileri",
  type: "document",
  fields: [
    defineField({
      name: "companyName",
      title: "Firma Adı",
      type: "string",
      initialValue: "HACIOSMANOĞLU YAPI",
    }),
    defineField({
      name: "phone",
      title: "Telefon",
      type: "string",
      initialValue: "0533 773 71 80",
    }),
    defineField({
      name: "whatsappNumber",
      title: "WhatsApp Numarası (uluslararası format, örn. 905337737180)",
      type: "string",
      initialValue: "905337737180",
    }),
    defineField({
      name: "email",
      title: "E-posta",
      type: "string",
      initialValue: "farukhaciosmanoglu@ymail.com",
    }),
    defineField({
      name: "address",
      title: "Adres",
      type: "string",
      initialValue: "Kartaltepe, İncirli Cd. No:16/1, 34158 Bakırköy/İstanbul",
    }),
    defineField({
      name: "googleProfileUrl",
      title: "Google İşletme Profili Linki",
      description:
        "Google Haritalar'daki işletme sayfasının paylaşım linki. 'Yol Tarifi Al' ve 'Google'da Görüntüle' butonları bu linki açar.",
      type: "url",
      initialValue: "https://share.google/buOqU8jojIx5H6NN9",
    }),
    defineField({
      name: "instagramUrl",
      title: "Instagram Linki",
      type: "url",
      initialValue: "https://www.instagram.com/haciosmanogluyapi/",
    }),
    defineField({
      name: "facebookUrl",
      title: "Facebook Linki",
      type: "url",
      initialValue: "https://www.facebook.com/haciosmanogluyapi/",
    }),
    defineField({
      name: "mapCoordinates",
      title: "Harita Koordinatları",
      type: "geopoint",
    }),
  ],
});
