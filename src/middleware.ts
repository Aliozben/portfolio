// middleware.ts
import createMiddleware from "next-intl/middleware";

export default createMiddleware({
  // Next.js'in tanıması gereken tüm diller
  locales: ["en", "tr"],

  // Varsayılan dil (URL'de prefix olmayacak dil)
  defaultLocale: "en",
});

export const config = {
  // Middleware'in uygulanacağı rotalar
  // /_next, /admin, /media gibi dosyaları ve Payload rotalarını hariç tutun
  matcher: ["/", "/(tr|en)/:path*", "/((?!api|_next|admin|media|.*\\..*).*)"],
};
