import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductWorldView } from "@/components/ProductWorldView";
import { MEDICINES, PRODUCT_WORLD_MAP } from "@/data/pharma";

export function generateStaticParams() {
  return MEDICINES.map((medicine) => ({ slug: medicine.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const medicine = MEDICINES.find((m) => m.slug === slug);

  if (!medicine) {
    return { title: "Product Not Found" };
  }

  return {
    title: `${medicine.brandName} — ${medicine.composition}`,
    description: medicine.summary,
  };
}

export default async function ProductDetailPage({
  params,
}: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const index = MEDICINES.findIndex((m) => m.slug === slug);

  if (index === -1) {
    notFound();
  }

  const medicine = MEDICINES[index];
  const world = PRODUCT_WORLD_MAP[medicine.worldId];
  const prevMedicine =
    MEDICINES[(index - 1 + MEDICINES.length) % MEDICINES.length];
  const nextMedicine = MEDICINES[(index + 1) % MEDICINES.length];

  const sameWorld = MEDICINES.filter(
    (m) => m.slug !== medicine.slug && m.worldId === medicine.worldId
  );
  const similarMedicines = (
    sameWorld.length >= 3
      ? sameWorld
      : [
          ...sameWorld,
          ...MEDICINES.filter(
            (m) => m.slug !== medicine.slug && m.worldId !== medicine.worldId
          ),
        ]
  ).slice(0, 3);

  return (
    <ProductWorldView
      medicine={medicine}
      world={world}
      prevMedicine={prevMedicine}
      nextMedicine={nextMedicine}
      similarMedicines={similarMedicines}
    />
  );
}
