import {CollectionConfig} from "payload";

const Projects: CollectionConfig = {
  // Yönetici panelinde ve API'de kullanılacak benzersiz ad
  slug: "projects",

  // Yönetici panelinde koleksiyon için görüntülenecek ayarlar
  admin: {
    useAsTitle: "title", // Admin listesinde başlık olarak 'title' alanını kullan
    defaultColumns: ["title", "websiteURL", "icon", "updatedAt"], // Varsayılan sütunlar
  },

  // Erişim Kontrolü: Bu koleksiyonda kimlerin ne yapabileceğini belirler
  access: {
    // Okuma izni: Tüm kullanıcılar (giriş yapmamış olanlar dahil) okuyabilir.
    read: () => true,
  },

  // KOLEKSİYON ALANLARI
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
      // --- İKON ALANI GÜNCELLEMESİ BAŞLANGICI ---
      name: "icon",
      label: "Proje İkonu Görseli",
      type: "relationship", // Görseli bağlamak için 'relationship' kullanın
      relationTo: "media", // Bağlanacağı koleksiyonun 'slug' adını belirtin
      hasMany: false, // Her projenin sadece bir ikon görseli olabilir
      required: true,
      // İlişki alanını daha görsel yapmak için admin ayarı
      admin: {
        description: "İkon olarak kullanmak istediğiniz görseli seçin.",
      },
      // --- İKON ALANI GÜNCELLEMESİ SONU ---
    },
  ],
};

export default Projects;
