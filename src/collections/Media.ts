import type {CollectionConfig} from "payload";

export const Media: CollectionConfig = {
  slug: "media",
  access: {
    read: () => true,
  },

  upload: {
    staticDir: "public/media",
  },
  admin: {
    useAsTitle: "alt",
    // İkonlar için küçük bir önizleme gösterilmesi faydalı olabilir
    defaultColumns: ["alt", "filename", "filesize", "updatedAt"],
  },
  fields: [
    {
      name: "alt",
      label: "Alternatif Metin (SEO için)",
      type: "text",
      required: true,
    },
    // Payload, upload: true olarak ayarlandığında dosya adını, mime tipini vb. otomatik olarak ekler.
  ],
};
