import {CollectionConfig} from "payload";

export const Work: CollectionConfig = {
  slug: "work",
  access: {
    read: () => true,
  },
  fields: [
    {
      name: "Title",
      type: "text",
      required: true,
      localized: true,
    },
    {
      name: "Company",
      type: "text",
      required: true,
    },
    {
      name: "Date",
      type: "text",
      required: true,
      localized: true,
    },
    {
      name: "Points",
      type: "array",
      fields: [{name: "point", type: "text"}],
      localized: true,
    },
  ],
};
