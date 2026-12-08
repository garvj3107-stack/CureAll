import type { RxStatus } from "@/types/pharma";

export function RxBadge({ status }: { status: RxStatus }) {
  const styles: Record<RxStatus, string> = {
    "Rx Only":
      "border-[#67C6ED]/45 bg-[#67C6ED]/15 text-[#9CE6F8]",
    Nutraceutical:
      "border-[#A56CFF]/45 bg-[#A56CFF]/18 text-[#D8C2FF]",
    OTC:
      "border-[#A56CFF]/40 bg-gradient-to-r from-[#A56CFF]/20 to-[#67C6ED]/20 text-white",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${styles[status]}`}
    >
      {status}
    </span>
  );
}
