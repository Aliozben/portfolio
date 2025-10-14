"use server";

import {getPayload, TypedLocale} from "payload";
import config from "@payload-config";

export const getProjects = async (locale: TypedLocale) => {
  const payload = await getPayload({config});
  const {docs} = await payload.find({
    collection: "projects",
    sort: "-createdAt",
    locale,
    depth: 1,
  });
  return docs;
};
