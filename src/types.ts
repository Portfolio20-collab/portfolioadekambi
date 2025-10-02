export type Series = {
  id: string;
  title: string;
  description?: string;
};

export type Artwork = {
  id: string;
  slug: string; // identifiant unique pour la route
  title: string;
  image: string;
  year: number;
  technique?: string;
  dimensions?: string;
  status?: "available" | "sold";
  seriesId?: string;
  description?: string;
};

