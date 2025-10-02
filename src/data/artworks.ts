import { Artwork } from "../types";

export const ARTWORKS: Artwork[] = [
  {
    id: "art-1",
    slug: "lumieres-de-la-ville",
    title: "Lumières de la ville",
    image: "/images/art1.jpg",
    year: 2021,
    technique: "Huile sur toile",
    dimensions: "80 x 60 cm",
    status: "available",
    seriesId: "series-1",
    description: "Un tableau vibrant de l’agitation nocturne.",
  },
  {
    id: "art-2",
    slug: "pont-suspendu",
    title: "Pont suspendu",
    image: "/images/art2.jpg",
    year: 2022,
    technique: "Acrylique sur toile",
    dimensions: "100 x 70 cm",
    status: "sold",
    seriesId: "series-1",
  },
  // ... (ajoute au moins 10 œuvres comme je t’ai montré)
];
