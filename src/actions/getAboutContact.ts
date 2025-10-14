"use server";

import {getPayload, TypedLocale} from "payload";
import config from "@payload-config";

export const getAboutContact = async (locale: TypedLocale) => {
  const payload = await getPayload({config});
  const data = await payload.findGlobal({
    slug: "about-contact",
    locale,
  });
  return data;
};
