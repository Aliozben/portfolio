// storage-adapter-import-placeholder
import {sqliteAdapter} from "@payloadcms/db-sqlite";
import {payloadCloudPlugin} from "@payloadcms/payload-cloud";
import {lexicalEditor} from "@payloadcms/richtext-lexical";
import path from "path";
import {buildConfig} from "payload";
import {fileURLToPath} from "url";
import sharp from "sharp";

import {Users} from "./collections/Users";
import {Media} from "./collections/Media";
import {Projects} from "./collections/Projects";
import {Work} from "./collections/Work";
import {AboutContact} from "./collections/AboutContact";
import {postgresAdapter} from "@payloadcms/db-postgres";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  localization: {
    defaultLocale: "en",
    locales: [
      {code: "en", label: "English"},
      {code: "tr", label: "Türkçe"},
    ],
    fallback: true,
  },
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Projects, Work],
  globals: [AboutContact],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL!,
    },
  }),
  sharp,
  plugins: [
    payloadCloudPlugin(),
    // storage-adapter-placeholder
  ],
});
