import { buildCloudinaryUrl } from "@/lib/cloudinary";
import styles from "./Image.module.css";

interface ImageProps {
  src: string;
  alt: string;
  aspectRatio?: string;
}

export function Image({ src, alt, aspectRatio }: ImageProps) {
  const optimizedSrc = buildCloudinaryUrl(src);
  return (
    <div
      className={[styles.wrapper, aspectRatio && styles.constrained]
        .filter(Boolean)
        .join(" ")}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      <img
        src={optimizedSrc}
        alt={alt}
        className={[styles.image, aspectRatio && styles.imageFill]
          .filter(Boolean)
          .join(" ")}
      />
    </div>
  );
}
