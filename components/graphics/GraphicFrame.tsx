import Image from "next/image";

export function GraphicFrame({
  src,
  alt,
  ratio = "4/3",
  priority = false,
  sizes = "100vw",
}: {
  src: string;
  alt: string;
  ratio?: "4/3" | "1/1" | "16/9";
  priority?: boolean;
  sizes?: string;
}) {
  const ratioClass =
    ratio === "1/1" ? "aspect-square" : ratio === "16/9" ? "aspect-video" : "aspect-[4/3]";

  return (
    <div
      className={`card-shadow relative w-full max-w-full overflow-hidden rounded-2xl border border-line bg-elevated ${ratioClass} max-h-[300px] sm:max-h-none`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover"
      />
    </div>
  );
}
