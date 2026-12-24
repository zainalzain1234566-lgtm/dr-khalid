import { fileUrl, listCaseFiles } from "@/lib/storage";
import { isAr, type Messages } from "@/lib/i18n";

export type Case = { t: string; tag: string; before: string; after: string; wide?: boolean };

// `wide`: static photos are landscape crops, so service pages show them in a landscape frame.
// New and legacy uploads precede static cases. New pairs need their publication marker.
export async function allCases(t: Messages): Promise<Case[]> {
  const files = await listCaseFiles().catch(() => []);
  const uploaded = files.flatMap((f) => {
    const idx = +f.idx;
    // R2 uploads are keyed by Arabic service index (Telegram uses ar.json).
    // English has a clear-aligners-only card at position 8; later labels shift by one.
    const s = t.services.items[!isAr(t) && idx >= 8 ? idx + 1 : idx];
    return s && f.published && f.before && f.after
      ? [{ t: s.t, tag: s.t, before: fileUrl(f.before), after: fileUrl(f.after) }]
      : [];
  });
  const fixed = t.cases.items.flatMap((i) => (i.before && i.after ? [{ ...i, before: i.before, after: i.after, wide: true }] : []));
  return [...uploaded, ...fixed];
}
