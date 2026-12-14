import type { CollectionConfig } from "payload";

export const Movies: CollectionConfig = {
    slug: "movies",
    admin: {
        useAsTitle: "title",
    },
    fields: [
        {
            name: "title",
            type: "text",
        },
        {
            name: "releaseYear",
            type: "number",
        },
        {
            name: "genre",
            type: "text",
        },
    ],
};