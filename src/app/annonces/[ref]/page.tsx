export const dynamic = "force-dynamic";
export const revalidate = 0;

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";

type Listing = {
  ref: string;
  title?: string | null;
  price?: number | null;
  fees?: number | null;
  city?: string | null;
  postal_code?: string | null;
  surface?: number | null;
  rooms?: number | null;
  bedrooms?: number | null;
  cover?: string | null;
  images?: string[] | null;
  description?: string | null;
  updated_at?: string | null;
};

function formatPrice(value?: number | null) {
  if (value === null || value === undefined) return "Prix sur demande";
  return new Intl.NumberFormat("fr-FR").format(value) + " €";
}

function cleanImages(cover?: string | null, images?: string[] | null) {
  const all = [
    ...(cover ? [cover] : []),
    ...((images ?? []).filter(Boolean) as string[]),
  ];
  return Array.from(new Set(all));
}

async function getListingInternal(ref: string): Promise<Listing | null> {
  const res = await fetch(`http://127.0.0.1:3000/api/listings/${ref}`, {
    cache: "no-store",
  });
  if (!res.ok) return null;
  return res.json();
}

/* =======================
   SEO / METADATA
======================= */
export async function generateMetadata(
  { params }: { params: Promise<{ ref: string }> }
): Promise<Metadata> {
  const { ref } = await params;
  const safeRef = (ref ?? "").trim();
  if (!safeRef) return {};

  const listing = await getListingInternal(safeRef);
  if (!listing) return {};

  const titleBase = listing.title ?? "Annonce immobilière";
  const city = listing.city ? ` à ${listing.city}` : "";
  const price = listing.price ? ` – ${formatPrice(listing.price)}` : "";
  const title = `${titleBase}${city}${price}`;

  const descParts = [
    listing.surface ? `${listing.surface} m²` : null,
    listing.rooms ? `${listing.rooms} pièces` : null,
    listing.city ?? null,
  ].filter(Boolean);

  const description =
    listing.description?.slice(0, 160) ||
    descParts.join(" · ") ||
    "Annonce immobilière proposée par Ladroye Immobilier.";

  const image = listing.cover || "/og-default.jpg";
  const url = `https://beta.ladroye.com/annonces/${safeRef}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

/* =======================
   PAGE
======================= */
export default async function Page({
  params,
}: {
  params: Promise<{ ref: string }>;
}) {
  const { ref } = await params;
  const safeRef = (ref ?? "").trim();
  if (!safeRef) notFound();

  const listing = await getListingInternal(safeRef);
  if (!listing) notFound();

  const images = cleanImages(listing.cover, listing.images);

  return (
    <main className="min-h-screen bg-neutral-950">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex items-center justify-between">
          <Link href="/annonces" className="text-sm font-medium text-white hover:underline">
            ← Retour aux annonces
          </Link>

          <div className="flex items-center gap-2">
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white">
              {listing.ref}
            </span>
            <a
              href="tel:+33300000000"
              className="rounded-xl bg-white/10 px-4 py-2 text-sm font-medium text-white hover:bg-white/15"
            >
              Appeler
            </a>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section className="lg:col-span-7">
            <Gallery images={images} alt={listing.title ?? listing.ref} />

            {listing.description ? (
              <div className="mt-6 rounded-2xl bg-white p-6">
                <h2 className="text-base font-semibold text-black">Description</h2>
                <p className="mt-2 whitespace-pre-line text-sm leading-6 text-black/80">
                  {listing.description}
                </p>
              </div>
            ) : null}
          </section>

          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-6 space-y-6">
              <div className="rounded-2xl bg-white p-6">
                <div className="text-sm text-black/60">
                  {listing.postal_code ? `${listing.postal_code} ` : ""}
                  {listing.city ?? ""}
                </div>

                <h1 className="mt-1 text-2xl font-semibold leading-tight text-black">
                  {listing.title ?? "Annonce"}
                </h1>

                <div className="mt-4 text-2xl font-semibold text-black">
                  {formatPrice(listing.price)}
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-xl bg-neutral-100 p-3">
                    <div className="text-black/60">Surface</div>
                    <div className="mt-1 font-semibold text-black">
                      {listing.surface ? `${listing.surface} m²` : "n.c."}
                    </div>
                  </div>

                  <div className="rounded-xl bg-neutral-100 p-3">
                    <div className="text-black/60">Pièces</div>
                    <div className="mt-1 font-semibold text-black">{listing.rooms ?? "n.c."}</div>
                  </div>

                  <div className="rounded-xl bg-neutral-100 p-3">
                    <div className="text-black/60">Chambres</div>
                    <div className="mt-1 font-semibold text-black">{listing.bedrooms ?? "n.c."}</div>
                  </div>

                  <div className="rounded-xl bg-neutral-100 p-3">
                    <div className="text-black/60">Frais</div>
                    <div className="mt-1 font-semibold text-black">
                      {listing.fees !== null && listing.fees !== undefined ? formatPrice(listing.fees) : "n.c."}
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-2">
                  <a
                    href="tel:+33300000000"
                    className="rounded-xl bg-black px-4 py-3 text-center text-sm font-semibold text-white"
                  >
                    Contacter l’agence
                  </a>

                  <Link
                    href="/annonces"
                    className="rounded-xl border border-black/15 bg-white px-4 py-3 text-center text-sm font-semibold text-black"
                  >
                    Voir toutes les annonces
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl bg-white p-6 text-sm">
                <div className="text-black/70">
                  Mise à jour :{" "}
                  <span className="font-semibold text-black">
                    {listing.updated_at
                      ? new Date(listing.updated_at).toLocaleString("fr-FR")
                      : "n.c."}
                  </span>
                </div>
                <div className="mt-2 text-black/70">
                  Référence :{" "}
                  <span className="font-semibold text-black">{listing.ref}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
