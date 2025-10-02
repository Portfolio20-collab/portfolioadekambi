// src/components/Filters.tsx
"use client";

import { SERIES } from "@/data/series";
import { useState } from "react";

export default function Filters() {
  const [series, setSeries] = useState("");
  const [year, setYear] = useState("");
  const [status, setStatus] = useState("");

  return (
    <div className="flex flex-wrap gap-4 mb-6">
      {/* Filtre Série */}
      <select
        className="border rounded-lg px-3 py-2"
        value={series}
        onChange={(e) => setSeries(e.target.value)}
      >
        <option value="">Toutes les séries</option>
        {SERIES.map((s) => (
          <option key={s.id} value={s.id}>
            {s.title}
          </option>
        ))}
      </select>

      {/* Filtre Année */}
      <select
        className="border rounded-lg px-3 py-2"
        value={year}
        onChange={(e) => setYear(e.target.value)}
      >
        <option value="">Toutes les années</option>
        {Array.from({ length: 10 }).map((_, i) => {
          const y = 2025 - i;
          return (
            <option key={y} value={y}>
              {y}
            </option>
          );
        })}
      </select>

      {/* Filtre Statut */}
      <select
        className="border rounded-lg px-3 py-2"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="">Tous les statuts</option>
        <option value="available">Disponible</option>
        <option value="sold">Vendu</option>
      </select>
    </div>
  );
}
