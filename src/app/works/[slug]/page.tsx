"use client";

import { ARTWORKS } from "@/data/artworks";
import { notFound } from "next/navigation";

type Props = {
  params: { slug: string };
};

export default function ArtworkDetail({ params }: Props) {
  const artwork = ARTWORKS.find((a) => a.slug === params.slug);

  if (!artwork) {
    notFound();
  }

  return (
    <div className="p-6">
      <img
        src={artwork.image}
        alt={artwork.title}
        className="w-full max-w-2xl mx-auto rounded-lg shadow-lg mb-6"
      />

      <h1 className="text-3xl font-bold mb-2">{artwork.title}</h1>
      <p className="text-gray-600 mb-4">{artwork.year}</p>

      <ul className="mb-6 space-y-1 text-gray-700">
        {artwork.technique && <li><b>Technique :</b> {artwork.technique}</li>}
        {artwork.dimensions && <li><b>Dimensions :</b> {artwork.dimensions}</li>}
        {artwork.status && <li><b>Statut :</b> {artwork.status === "available" ? "Disponible" : "Vendu"}</li>}
      </ul>

      <button
        onClick={() => {
          const contact = document.getElementById("contact");
          contact?.scrollIntoView({ behavior: "smooth" });
        }}
        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        Demander le prix
      </button>
    </div>
  );
}
