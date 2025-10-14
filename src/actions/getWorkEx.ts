"use server";

import {getPayload, TypedLocale} from "payload";
import config from "@payload-config";

export async function getWorkExperience(locale?: TypedLocale) {
  console.log("getWorkExperience");
  const payload = await getPayload({config});
  const {docs} = await payload.find({
    collection: "work",
    locale,
  });
  return docs;
}
