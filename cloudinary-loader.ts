import { buildCloudinaryUrl } from "@/lib/cloudinary";

export default function cloudinaryLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}): string {
  return buildCloudinaryUrl(src, { width, quality });
}
