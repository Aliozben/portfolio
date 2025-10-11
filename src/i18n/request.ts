import {getRequestConfig} from "next-intl/server";
import {routing} from "./routing";

export default getRequestConfig(async ({requestLocale}) => {
  // This typically corresponds to the `[locale]` segment
  let locale = await requestLocale;

  // Ensure that a valid locale is used
  if (!locale || !routing.locales.includes(locale as "en" | "tr")) {
    locale = routing.defaultLocale;
  }

  // Explicitly type locale as "en" | "tr"
  const typedLocale = locale as "en" | "tr";

  return {
    locale: typedLocale,
    messages: (await import(`../../messages/${typedLocale}.json`)).default,
  };
});
