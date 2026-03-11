"use client";

import { useState } from "react";
import Link from "next/link";
import PropertyCard from "./PropertyCard";

const filters = [
  "Tous les biens",
  "Maisons",
  "Appartements",
  "Terrains",
  "Immeubles",
  "2+",
];

const sampleProperties = [
  {
    ref_: "maison-01",
    title: "Villa avec jardin et piscine",
    price: 425000,
    city: "Bordeaux",
    surface: 145,
    rooms: 6,
    bedrooms: 4,
    bathrooms: 2,
    cover: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2070&auto=format&fit=crop",
    tag: "En exclusivité",
  },
  {
    ref_: "appart-02",
    title: "Appartement T3 rénové centre-ville",
    price: 189000,
    city: "Lyon",
    surface: 72,
    rooms: 3,
    bedrooms: 2,
    bathrooms: 1,
    cover: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2070&auto=format&fit=crop",
    tag: "Nouveau",
  },
  {
    ref_: "maison-03",
    title: "Maison de caractère en pierre",
    price: 310000,
    city: "Toulouse",
    surface: 120,
    rooms: 5,
    bedrooms: 3,
    bathrooms: 1,
    cover: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
    tag: "Meilleure offre",
  },
  {
    ref_: "appart-04",
    title: "Loft moderne avec terrasse",
    price: 275000,
    city: "Nantes",
    surface: 95,
    rooms: 4,
    bedrooms: 2,
    bathrooms: 1,
    cover: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop",
    tag: "Coup de coeur",
  },
  {
    ref_: "maison-05",
    title: "Pavillon familial avec garage",
    price: 220000,
    city: "Rennes",
    surface: 110,
    rooms: 5,
    bedrooms: 3,
    bathrooms: 1,
    cover: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?q=80&w=2070&auto=format&fit=crop",
  },
  {
    ref_: "appart-06",
    title: "Studio lumineux quartier historique",
    price: 125000,
    city: "Montpellier",
    surface: 35,
    rooms: 1,
    bedrooms: 0,
    bathrooms: 1,
    cover: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1980&auto=format&fit=crop",
  },
];

export default function PropertySection() {
  const [activeFilter, setActiveFilter] = useState("Tous les biens");

  return (
    <section id="proprietes" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Découvrez nos biens sur mesure
          </h2>
        </div>

        {/* Filters + View All */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 text-sm font-medium rounded-full border transition-colors ${
                  activeFilter === filter
                    ? "bg-primary text-white border-primary"
                    : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
          <Link
            href="/annonces"
            className="text-sm font-medium text-primary hover:text-primary-dark transition-colors shrink-0"
          >
            Voir tout →
          </Link>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sampleProperties.map((property) => (
            <PropertyCard key={property.ref_} {...property} />
          ))}
        </div>
      </div>
    </section>
  );
}
