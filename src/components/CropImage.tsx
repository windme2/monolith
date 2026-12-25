import Image from "next/image";

const photos = {
  survey: "survey-equipment",
  design: "project-design",
  installation: "cable-tray",
  support: "storage",
} as const;
type CropKey = keyof typeof photos;

export function CropImage({
  crop,
  className = "",
  sizes = "100vw",
}: {
  crop: CropKey;
  className?: string;
  sizes?: string;
}) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <Image
        src={`/images/${photos[crop]}.webp`}
        alt=""
        fill
        quality={90}
        sizes={sizes}
        className="object-cover transition-transform duration-[1400ms] ease-mechanical motion-safe:group-hover:scale-105"
      />
    </div>
  );
}
