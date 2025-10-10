import {CollectionConfig} from "payload";

export const Projects: CollectionConfig = {
  slug: "projects",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "websiteURL", "icon", "updatedAt"],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: "title",
      label: "Proje Başlığı",
      type: "text",
      required: true,
    },
    {
      name: "briefDescription",
      label: "Kısa Açıklama",
      type: "textarea",
      localized: true,
      required: true,
      maxLength: 200,
    },
    {
      name: "websiteURL",
      label: "Web Sitesi Butonu (URL)",
      type: "text",
      admin: {
        description:
          "Web sitesi veya canlı demo bağlantısını girin (örn: https://ornek.com)",
      },
    },
    {
      name: "sourceCodeURL",
      label: "Source Code",
      type: "text",
      admin: {
        description:
          "Web sitesi veya canlı demo bağlantısını girin (örn: https://ornek.com)",
      },
    },
    {
      name: "techStack",
      type: "array",
      fields: [{name: "tech", type: "text"}],
    },
    {
      name: "icon",
      label: "Proje İkonu Görseli",
      type: "relationship",
      relationTo: "media",
      hasMany: false,
      required: true,
      admin: {
        description: "İkon olarak kullanmak istediğiniz görseli seçin.",
      },
    },
  ],
};
