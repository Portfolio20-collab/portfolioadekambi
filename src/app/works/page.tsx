import { ARTWORKS } from "@/data/artworks";
import ArtworkCard from "@/components/ArtworkCard";
import Filters from "@/components/Filters";

export default function WorksPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Works</h1>

      <Filters />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {ARTWORKS.map((artwork) => (
          <ArtworkCard key={artwork.id} artwork={artwork} />
        ))}
      </div>
    </div>
  );
}
