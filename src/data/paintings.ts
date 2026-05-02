import p1 from "@/assets/painting-1.jpg";
import p2 from "@/assets/painting-2.jpg";
import p3 from "@/assets/painting-3.jpg";
import p4 from "@/assets/painting-4.jpg";
import p5 from "@/assets/painting-5.jpg";
import p6 from "@/assets/painting-6.jpg";

export interface Painting {
  id: string;
  title: string;
  year: string;
  medium: string;
  size: string;
  price: number;
  image: string;
  description: string;
  collectionId: string;
}

export const paintings: Painting[] = [
  {
    id: "silent-figure",
    title: "Silent Figure",
    year: "2024",
    medium: "Oil on linen",
    size: "120 × 120 cm",
    price: 6400,
    image: p1,
    description: "A study in quietude and the weight of shadows. This piece explores the boundary between presence and absence.",
    collectionId: "soft-profiles",
  },
  {
    id: "lily-hour",
    title: "Lily Hour",
    year: "2024",
    medium: "Oil on canvas",
    size: "100 × 100 cm",
    price: 5200,
    image: p2,
    description: "Capturing the fleeting light of dusk as it touches the delicate petals of a water lily.",
    collectionId: "in-bloom",
  },
  {
    id: "gilded-current",
    title: "Gilded Current",
    year: "2024",
    medium: "Oil & gold leaf",
    size: "100 × 100 cm",
    price: 8200,
    image: p3,
    description: "A fusion of organic movement and metallic permanence. The gold leaf catches the light differently throughout the day.",
    collectionId: "abstractions",
  },
  {
    id: "ochre-profile",
    title: "Ochre Profile",
    year: "2023",
    medium: "Oil on linen",
    size: "80 × 100 cm",
    price: 4800,
    image: p4,
    description: "An intimate figurative study focused on the warmth of earth tones and the softness of human form.",
    collectionId: "soft-profiles",
  },
  {
    id: "olive-hills",
    title: "Olive Hills",
    year: "2023",
    medium: "Oil on canvas",
    size: "140 × 100 cm",
    price: 7500,
    image: p5,
    description: "Inspired by the rugged beauty of the Mediterranean coast, where the mountains meet the sea.",
    collectionId: "wandering-land",
  },
  {
    id: "migrations",
    title: "Migrations",
    year: "2023",
    medium: "Ink & gold on canvas",
    size: "90 × 90 cm",
    price: 4900,
    image: p6,
    description: "Fluid ink movements contrasted with structured gold highlights, representing the journey of thought.",
    collectionId: "abstractions",
  },
];
