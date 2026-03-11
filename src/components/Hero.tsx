"use client";

import { Search, MapPin, Home, Euro, BedDouble, ChevronRight, Wallet } from "lucide-react";
import { useState } from "react";

export default function Hero() {
  const [activeTab, setActiveTab] = useState<"acheter" | "louer">("acheter");

  return (
    <section className="relative pt-[72px]">
      {/* Main hero area */}
      <div className="relative h-[600px] lg:h-[620px] overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />

        {/* Content overlay */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="grid lg:grid-cols-2 gap-8 items-center w-full">
            {/* Left text */}
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold text-white leading-[1.1] mb-4">
                Trouvez le bien idéal
                <br />
                avec <span className="text-accent-light">Ladroye</span>
              </h1>
              <p className="text-base text-white/70 max-w-md">
                Découvrez des biens sélectionnés avec soin. Que vous cherchiez
                une maison, un appartement ou un terrain, nous sommes là pour
                vous guider.
              </p>
            </div>

            {/* Right: Featured property card */}
            <div className="hidden lg:flex justify-end">
              <div className="bg-white rounded-2xl overflow-hidden shadow-2xl w-[300px]">
                <div className="relative h-44">
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                      backgroundImage:
                        "url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop')",
                    }}
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs text-gray-400 uppercase tracking-wider">
                    Sérénité Naturelle
                  </p>
                  <h3 className="font-semibold text-gray-900 mt-0.5">
                    Villa Éco Moderne
                  </h3>
                  <p className="text-xl font-bold text-primary mt-2">
                    280 000 €
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel dots */}
        <div className="absolute bottom-32 lg:bottom-36 left-1/2 -translate-x-1/2 lg:left-8 lg:translate-x-0 flex gap-2 z-10">
          <div className="w-8 h-2 bg-white rounded-full" />
          <div className="w-2 h-2 bg-white/40 rounded-full" />
          <div className="w-2 h-2 bg-white/40 rounded-full" />
          <div className="w-2 h-2 bg-white/40 rounded-full" />
        </div>
      </div>

      {/* Search bar overlapping */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-semibold text-gray-900">
              Trouvez l&apos;endroit parfait
            </h2>
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab("acheter")}
                className={`px-4 py-1.5 text-sm font-medium rounded-full transition-colors ${
                  activeTab === "acheter"
                    ? "bg-primary text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                Acheter
              </button>
              <button
                onClick={() => setActiveTab("louer")}
                className={`px-4 py-1.5 text-sm font-medium rounded-full transition-colors ${
                  activeTab === "louer"
                    ? "bg-primary text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                Louer
              </button>
            </div>
          </div>

          {/* Filter row */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            <div className="relative">
              <Home
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <select className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-600 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/20">
                <option>Type de bien</option>
                <option>Maison</option>
                <option>Appartement</option>
                <option>Terrain</option>
                <option>Commerce</option>
              </select>
            </div>
            <div className="relative">
              <Euro
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <select className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-600 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/20">
                <option>Prix</option>
                <option>0 - 100 000 €</option>
                <option>100 000 - 250 000 €</option>
                <option>250 000 - 500 000 €</option>
                <option>500 000 € +</option>
              </select>
            </div>
            <div className="relative">
              <MapPin
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                placeholder="Localisation"
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-600 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div className="relative">
              <Wallet
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <select className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-600 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/20">
                <option>Financement</option>
                <option>Prêt classique</option>
                <option>PTZ</option>
              </select>
            </div>
            <div className="relative">
              <BedDouble
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <select className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-600 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/20">
                <option>Chambres</option>
                <option>1+</option>
                <option>2+</option>
                <option>3+</option>
                <option>4+</option>
              </select>
            </div>
          </div>

          {/* Search button */}
          <button className="mt-4 w-full sm:w-auto float-right flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-medium px-8 py-3 rounded-xl transition-colors">
            <Search size={18} />
            Rechercher
          </button>
          <div className="clear-both" />
        </div>
      </div>
    </section>
  );
}
