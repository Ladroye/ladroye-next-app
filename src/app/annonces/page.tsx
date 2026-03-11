export const dynamic = "force-dynamic";
export const revalidate = 0;

import ListingCard from "@/components/ListingCard";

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

type ApiResp = {
  page: number;
  limit: number;
  total: number;
  data: Listing[];
};

async function getListings(): Promise<Listing[]> {
  const res = await fetch("http://127.0.0.1:3000/api/listings?page=1&limit=24", {
    cache: "no-store",
  });
  if (!res.ok) return [];
  const json = (await res.json()) as ApiResp;
  return json.data ?? [];
}

export default async function Page() {
  const listings = await getListings();

  return (
    <main className="min-h-screen" style={{ backgroundColor: "#221E27" }}>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-white">Nos annonces</h1>
          <p className="mt-2 text-white/70">
            Sélection Ladroye Immobilier. Exclusivités et biens disponibles.
          </p>
        </div>

        {listings.length === 0 ? (
          <div className="rounded-3xl bg-white/5 p-10 text-white/80 ring-1 ring-white/10">
            Aucune annonce disponible pour le moment.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {listings.map((item) => (
              <ListingCard key={item.ref} item={item} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
