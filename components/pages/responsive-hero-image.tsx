import Image, { getImageProps } from "next/image";

type ResponsiveHeroImageProps = {
  src: string;
  mobileSrc: string;
  alt: string;
};

export function ResponsiveHeroImage({ src, mobileSrc, alt }: ResponsiveHeroImageProps) {
  const { props: mobileImage } = getImageProps({
    src: mobileSrc,
    alt,
    fill: true,
    quality: 82,
    sizes: "100vw",
  });

  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={mobileImage.srcSet} sizes={mobileImage.sizes} />
      <Image
        src={src}
        alt={alt}
        fill
        fetchPriority="high"
        loading="eager"
        quality={82}
        sizes="100vw"
        className="object-cover"
      />
    </picture>
  );
}
