import Link from "next/link";
import Image from "next/image";
import {
  BadgeCheck,
  Euro,
  BedDouble,
  Sofa,
  Bath,
  MoveDiagonal,
  CalendarDays,
  Clock,
  Hash,
  Database,
} from "lucide-react";

type Listing = {
  ref: string;
  title?: string | null;
  price?: number | null;
  city?: string | null;
  postal_code?: string | null;
  cover?: string | null;
  surface?: number | null;
  rooms?: number | null;
  bedrooms?: number | null;
  bathrooms?: number | null;
  created_at?: string | null;
};

function formatPrice(value?: number | null) {
  if (value === null || value === undefined) return "Prix sur demande";
  return new Intl.NumberFormat("fr-FR").format(value) + "€";
}

function formatEuroM2(price?: number | null, surface?: number | null) {
  if (!price || !surface) return null;
  const v = price / surface;
  return new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 2 }).format(v) + "€ / m²";
}

function formatDate(iso?: string | null) {
  if (!iso) return null;
  const d = new Date(iso);
  const date = d.toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "numeric" });
  const time = d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
  return { date, time };
}

export default function ListingCard({ item }: { item: Listing }) {
  const eurM2 = formatEuroM2(item.price ?? null, item.surface ?? null);
  const dt = formatDate(item.created_at ?? null);

  return (
    <Link
      href={`/annonces/${item.ref}`}
      className="group block overflow-hidden rounded-3xl bg-white/5 ring-1 ring-white/10 transition hover:ring-white/20"
    >
      <div className="relative">
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <Image
            src={item.cover || "https://placehold.co/1200x900/png"}
            alt={item.title ?? item.ref}
            fill
            className="object-cover transition duration-500 group-hover:scale-[1.02]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            priority={false}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

          {/* Badge "En exclusivité" */}
          <div className="absolute left-4 top-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-black/60 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
              <BadgeCheck className="h-4 w-4 text-[#E9D66B]" />
              En exclusivité
            </div>
          </div>

          {/* Pastille Euro */}
          <div className="absolute right-4 top-4">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-violet-600 text-white shadow-lg">
              <Euro className="h-5 w-5" />
            </div>
          </div>

          {/* Prix + €/m² en bas sur l’image */}
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
            <div className="text-white">
              <div className="text-4xl font-extrabold tracking-tight">
                {formatPrice(item.price ?? null)}
              </div>
            </div>

            {eurM2 ? (
              <div className="rounded-full bg-black/55 px-3 py-1 text-sm font-semibold text-white backdrop-blur">
                {eurM2}
              </div>
            ) : null}
          </div>
        </div>

        {/* Bloc blanc */}
        <div className="bg-white px-6 pb-6 pt-5">
          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-5 text-sm text-black/70">
            <div className="inline-flex items-center gap-2">
              <Database className="h-4 w-4 text-emerald-600" />
              Bien ajouté le :
            </div>

            {dt ? (
              <>
                <div className="inline-flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-blue-600" />
                  {dt.date}
                </div>
                <div className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4 text-orange-600" />
                  {dt.time}
                </div>
              </>
            ) : null}

            <div className="ml-auto inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-900">
              <Hash className="h-4 w-4" />
              {item.ref}
            </div>
          </div>

          {/* Title */}
          <div className="mt-4">
            <h3 className="text-2xl font-extrabold leading-tight text-black">
              {item.title ?? "Annonce"}
            </h3>
            <div className="mt-1 text-lg font-semibold text-black/80">
              {item.city ? `${item.city}${item.postal_code ? ` (${item.postal_code})` : ""}` : ""}
            </div>
          </div>

          {/* Icons row */}
          <div className="mt-5 grid grid-cols-4 gap-4 border-t border-black/10 pt-5 text-center">
            <div className="flex flex-col items-center gap-2">
              <BedDouble className="h-5 w-5 text-black" />
              <div className="text-sm font-semibold text-black">{item.bedrooms ?? "–"}</div>
            </div>

            <div className="flex flex-col items-center gap-2">
              <Sofa className="h-5 w-5 text-black" />
              <div className="text-sm font-semibold text-black">{item.rooms ?? "–"}</div>
            </div>

            <div className="flex flex-col items-center gap-2">
              <Bath className="h-5 w-5 text-black" />
              <div className="text-sm font-semibold text-black">{item.bathrooms ?? "–"}</div>
            </div>

            <div className="flex flex-col items-center gap-2">
              <MoveDiagonal className="h-5 w-5 text-black" />
              <div className="text-sm font-semibold text-black">
                {item.surface ? `${item.surface} m²` : "–"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
