export function buildCloudinaryUrl(
  src: string,
  { width, quality }: { width?: number; quality?: number } = {}
): string {
  if (!src.includes("res.cloudinary.com")) return src;
  const transforms = ["f_auto", "c_limit"];
  if (width) transforms.push(`w_${width}`);
  transforms.push(`q_${quality ?? "auto"}`);
  return src.replace("/upload/", `/upload/${transforms.join(",")}/`);
}
