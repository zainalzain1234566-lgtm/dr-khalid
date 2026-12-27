import { getCloudflareContext } from "@opennextjs/cloudflare";
import { UPLOAD_WIDTHS } from "@/lib/site";
import { variantPrefix } from "@/lib/storage";

const immutable = "public, max-age=31536000, immutable";

// Serves legacy and individual case photos; publication markers are private.
// Only cases/ is public; pending reviews stay private.
export async function GET(req: Request, { params }: { params: Promise<{ key: string[] }> }) {
  const [, ...rest] = (await params).key;
  const key = rest.join("/");
  const match = /^cases\/(0|[1-9]\d*)\/(?:(-?[a-z0-9]+_[a-z0-9]+)\/)?(before|after)\.webp$/.exec(key);
  if (!match) return new Response(null, { status: 404 });
  const { FILES: files, IMAGES: images } = getCloudflareContext().env;
  if (match[2] && !await files.get(`cases/${match[1]}/${match[2]}/published.json`)) return new Response(null, { status: 404 });

  // ?w= serves a smaller copy. Each is made once and kept in R2, so it costs one image transformation ever.
  const w = Number(new URL(req.url).searchParams.get("w"));
  if (UPLOAD_WIDTHS.includes(w)) {
    const head = await files.head(key);
    if (!head) return new Response(null, { status: 404 });
    const variantKey = `${variantPrefix(key)}${head.etag}-${w}.webp`;
    const headers = { "content-type": "image/webp", "cache-control": immutable };
    const saved = await files.get(variantKey);
    if (saved) return new Response(saved.body, { headers });
    try {
      const original = await files.get(key);
      const out = await images.input(original!.body).transform({ width: w, fit: "scale-down" }).output({ format: "image/webp", quality: 80 });
      const small = await out.response().arrayBuffer();
      if (small.byteLength) {
        await files.put(variantKey, small, { httpMetadata: { contentType: "image/webp" } });
        return new Response(small, { headers });
      }
    } catch {
      // Fall through to the original, cached briefly so the smaller copy is tried again later.
    }
  }

  const obj = await files.get(key);
  if (!obj) return new Response(null, { status: 404 });
  return new Response(obj.body, {
    headers: {
      "content-type": obj.httpMetadata?.contentType ?? "image/webp",
      "cache-control": UPLOAD_WIDTHS.includes(w) ? "public, max-age=300" : immutable,
    },
  });
}
