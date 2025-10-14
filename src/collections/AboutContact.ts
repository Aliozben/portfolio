import {GlobalConfig} from "payload";

export const AboutContact: GlobalConfig = {
  slug: "about-contact",
  fields: [
    {
      name: "aboutMe",
      label: "Hakkımda Metni",
      type: "richText", // Metin formatlama (bold, italik, linkler) için idealdir.
      required: true,
      localized: true, // Türkçe ve İngilizce için çevrilebilir
      admin: {
        description:
          'Bu alan, "Hakkımda" penceresinde gösterilecek tekil, zengin metindir.',
      },
    },
    {
      name: "email",
      label: "İletişim E-posta Adresi",
      type: "email",
      required: true,
    },
    {
      name: "linkedin",
      label: "Linkedin",
      type: "text",
      required: true,
    },
    {
      name: "github",
      label: "Github",
      type: "text",
      required: true,
    },
  ],
};
