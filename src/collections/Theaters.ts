import type { CollectionConfig } from "payload";

export const Theaters: CollectionConfig = {
    slug: "theaters",
    admin: {
        useAsTitle: "name",
    },
    fields: [
        {
            name: "name",
            type: "text",
        },
        {
            name: "location",
            type: "text",
        },
        {
            name: "capacity",
            type: "number",
        },
    ],
};