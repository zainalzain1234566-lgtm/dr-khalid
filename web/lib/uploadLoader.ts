import { UPLOAD_WIDTHS } from "@/lib/site";

// next/image loader for uploaded photos: the /files route serves these widths (see app/files).
export const uploadLoader = ({ src, width }: { src: string; width: number }) => {
  const w = UPLOAD_WIDTHS.find((x) => x >= width);
  return w ? `${src}?w=${w}` : src;
};
