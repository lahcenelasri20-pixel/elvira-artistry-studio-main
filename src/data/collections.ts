import { paintings, Painting } from "./paintings";

export interface Collection {
  id: string;
  title: string;
  description: string;
  image: string; // Featured image for the collection
}

export const collections: Collection[] = [
  {
    id: "soft-profiles",
    title: "Soft Profiles",
    description: "Intimate figurative studies exploring the intersection of light, skin, and memory. This collection focuses on the subtle nuances of human presence.",
    image: paintings.find(p => p.id === "silent-figure")?.image || "",
  },
  {
    id: "in-bloom",
    title: "In Bloom",
    description: "A celebration of botanical vitality. Still lifes and florals that capture the transient beauty of nature in various stages of life.",
    image: paintings.find(p => p.id === "lily-hour")?.image || "",
  },
  {
    id: "abstractions",
    title: "Abstractions",
    description: "Explorations of form, texture, and light without the constraints of representation. A deep dive into the emotional power of color and movement.",
    image: paintings.find(p => p.id === "gilded-current")?.image || "",
  },
  {
    id: "wandering-land",
    title: "Wandering Land",
    description: "Mediterranean landscapes and coastal vistas. These works are a personal reflection of travels through rugged terrains and quiet shores.",
    image: paintings.find(p => p.id === "olive-hills")?.image || "",
  },
];

export const getCollectionPaintings = (collectionId: string): Painting[] => {
  return paintings.filter(p => p.collectionId === collectionId);
};
