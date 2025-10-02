// src/components/ArtworkCard.tsx

// ArtworkCard.tsx
import Link from "next/link";
import { Artwork } from "@/types";

type Props = {
  artwork: Artwork;
};

export default function ArtworkCard({ artwork }: Props) {
  return (
    <Link href={`/works/${artwork.slug}`}>
      <div className="border rounded-lg overflow-hidden shadow cursor-pointer hover:shadow-lg transition">
        <img
          src={artwork.image}
          alt={artwork.title}
          className="w-full h-48 object-cover"
        />
        <div className="p-4">
          <h3 className="text-lg font-semibold">{artwork.title}</h3>
          <p className="text-sm text-gray-600">{artwork.year}</p>
        </div>
      </div>
    </Link>
  );
}
