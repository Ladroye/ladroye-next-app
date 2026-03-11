"use client";

import Link from "next/link";
import { MapPin, BedDouble, Bath, Maximize, Heart, Share2 } from "lucide-react";

interface PropertyCardProps {
  ref_: string;
  title: string;
  price: number;
  city: string;
  surface: number;
  rooms: number;
  bedrooms: number;
  bathrooms: number;
  cover: string;
  tag?: string;
}

export default function PropertyCard({
  ref_,
  title,
  price,
  city,
  surface,
  rooms,
  bedrooms,
  bathrooms,
  cover,
  tag,
}: PropertyCardProps) {
  return (
    <Link href={`/annonces/${ref_}`} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-all duration-300">
        {/* Image */}
        <div className="relative h-52 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
            style={{
              backgroundImage: `url('${cover}')`,
              backgroundColor: "#e5e7eb",
            }}
          />
          {/* Top overlay buttons */}
          <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
            {tag ? (
              <span className="bg-primary text-white text-xs font-medium px-3 py-1 rounded-full">
                {tag}
              </span>
            ) : (
              <span />
            )}
            <div className="flex gap-2">
              <button
                className="w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors"
                onClick={(e) => e.preventDefault()}
              >
                <Heart size={14} className="text-gray-600" />
              </button>
              <button
                className="w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors"
                onClick={(e) => e.preventDefault()}
              >
                <Share2 size={14} className="text-gray-600" />
              </button>
            </div>
          </div>
          {/* Price badge */}
          <div className="absolute bottom-3 left-3">
            <span className="bg-white text-gray-900 text-sm font-bold px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-1">
              <span className="text-primary">€</span>
              {new Intl.NumberFormat("fr-FR").format(price)} €
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-semibold text-gray-900 line-clamp-1 group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-sm text-gray-400 mt-1 flex items-center gap-1">
            <MapPin size={13} />
            {city}
          </p>

          {/* Specs row */}
          <div className="mt-3 pt-3 border-t border-gray-100 flex items-center gap-3 text-xs text-gray-500">
            {bedrooms > 0 && (
              <span className="flex items-center gap-1">
                <BedDouble size={13} className="text-gray-400" />
                {bedrooms} Ch.
              </span>
            )}
            {rooms > 0 && (
              <span className="flex items-center gap-1">
                <Maximize size={13} className="text-gray-400" />
                {rooms} P.
              </span>
            )}
            {bathrooms > 0 && (
              <span className="flex items-center gap-1">
                <Bath size={13} className="text-gray-400" />
                {bathrooms} SdB
              </span>
            )}
            {surface > 0 && (
              <span className="ml-auto font-medium text-gray-700">
                {surface} m²
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
