"use server";

import {getPayload} from "payload";
import config from "@payload-config";

export async function getProjects() {
  const payload = await getPayload({config});
  const {docs} = await payload.find({
    collection: "projects",
    sort: "-createdAt",
    depth: 1,
  });
  return docs;
}
