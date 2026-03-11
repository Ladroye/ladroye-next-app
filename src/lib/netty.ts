import "server-only";

type NettyProduct = Record<string, any>;

function requiredEnv(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`${name} manquante`);
  return v;
}

function buildUrl(path: string, params: Record<string, string | number | undefined>) {
  const base = requiredEnv("MODELO_BASE_URL").replace(/\/+$/, "");
  const url = new URL(base + path);

  url.searchParams.set("api-key", requiredEnv("MODELO_API_KEY"));

  for (const [k, v] of Object.entries(params)) {
    if (v === undefined) continue;
    url.searchParams.set(k, String(v));
  }

  return url.toString();
}

export async function nettyGetJson(
  path: string,
  params: Record<string, string | number | undefined> = {}
) {
  const url = buildUrl(path, params);
  const res = await fetch(url, {
    cache: "no-store",
    headers: { Accept: "application/json" },
  });

  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Netty HTTP ${res.status}: ${text.slice(0, 1200)}`);
  }

  return text ? JSON.parse(text) : null;
}

function toNumber(v: any): number {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}

function toStringSafe(v: any): string {
  return typeof v === "string" ? v : "";
}

function normalizeImages(imagesPublic: any): string[] {
  if (Array.isArray(imagesPublic)) {
    return imagesPublic.filter((x) => typeof x === "string" && x.startsWith("http"));
  }
  return [];
}

function isDeletedValue(v: any): boolean {
  return v === true || v === 1 || v === "true" || v === "1";
}

export type Listing = {
  ref: string;
  title: string;
  price: number;
  fees: number;
  city: string;
  postal_code: string;
  surface: number;
  rooms: number;
  bedrooms: number;
  bathrooms: number;
  shower_rooms: number;
  heat: string;
  price_m2: number;
  address_public_display: string;
  updated_at: string; // Netty: time_modified
  created_at: string | null;
  cover: string;
  images: string[];
  deleted: boolean;
  _source: "netty";
  description?: string;
};

function mapProductToListing(p: NettyProduct): Listing {
  const images = normalizeImages(p.images_public);
  return {
    ref: toStringSafe(p.product_ref),
    title: toStringSafe(p.title),
    price: toNumber(p.price),
    fees: toNumber(p.fees),
    city: toStringSafe(p.city),
    postal_code: toStringSafe(p.postal_code),
    surface: toNumber(p.surface_living_space ?? p.surface),
    rooms: toNumber(p.rooms),
    bedrooms: toNumber(p.bedrooms),
    bathrooms: toNumber(p.bathrooms),
    shower_rooms: toNumber(p.shower_rooms),
    heat: toStringSafe(p.heat),
    price_m2: toNumber(p.price_m2),
    address_public_display:
      p.address_public_display === null || p.address_public_display === undefined
        ? ""
        : String(p.address_public_display),
    updated_at: toStringSafe(p.time_modified),
    created_at: null,
    cover: images[0] ?? "",
    images,
    deleted: isDeletedValue(p.deleted),
    _source: "netty",
  };
}

/**
 * Compat: certaines routes importent encore mapNettyProductToListing
 */
export function mapNettyProductToListing(p: NettyProduct): Listing {
  return mapProductToListing(p);
}

export async function listNettyProducts(page: number, limit: number) {
  const fields = [
    "product_ref",
    "title",
    "price",
    "fees",
    "postal_code",
    "city",
    "rooms",
    "bedrooms",
    "surface_living_space",
    "price_m2",
    "address_public_display",
    "time_modified",
    "deleted",
    "images_public",
  ].join(",");

  const offset = Math.max(0, (page - 1) * limit);

  const json = await nettyGetJson("/products", {
    fields,
    limit,
    offset,
    sort: "time_modified:desc",
  });

  const data: NettyProduct[] = Array.isArray(json?.data) ? json.data : [];
  const count = typeof json?.count === "number" ? json.count : data.length;

  const filtered = data.filter((p) => !isDeletedValue(p?.deleted));

  return {
    total: count,
    data: filtered.map(mapProductToListing),
  };
}

export async function getNettyProductByRef(ref: string) {
  const fields = [
    "product_ref",
    "title",
    "price",
    "fees",
    "postal_code",
    "city",
    "rooms",
    "bedrooms",
    "bathrooms",
    "shower_rooms",
    "surface_living_space",
    "price_m2",
    "heat",
    "address_public_display",
    "time_modified",
    "deleted",
    "images_public",
    "advertising_label",
    "details_listing",
  ].join(",");

  const json = await nettyGetJson("/products", {
    fields,
    filters: `product_ref:equal:${ref}`,
    limit: 1,
    offset: 0,
  });

  const p: NettyProduct | undefined = Array.isArray(json?.data) ? json.data[0] : undefined;
  if (!p) return null;

  if (isDeletedValue(p.deleted)) return null;

  const base = mapProductToListing(p);
  return {
    ...base,
    description:
      (typeof p.advertising_label === "string" && p.advertising_label) ||
      (typeof p.details_listing === "string" && p.details_listing) ||
      "",
  };
}
