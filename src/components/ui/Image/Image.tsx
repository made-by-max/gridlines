import styles from "./Image.module.css";

interface ImageProps {
  src: string;
  alt: string;
  aspectRatio?: string;
}

// Uses native <img>. When /src/lib/cloudinary.ts is added, update this
// component to wrap the cloudinary URL builder and pass transformed src.
export function Image({ src, alt, aspectRatio }: ImageProps) {
  return (
    <div
      className={[styles.wrapper, aspectRatio && styles.constrained]
        .filter(Boolean)
        .join(" ")}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      <img
        src={src}
        alt={alt}
        className={[styles.image, aspectRatio && styles.imageFill]
          .filter(Boolean)
          .join(" ")}
      />
    </div>
  );
}
