import type { Metadata } from "next";
import { companyName } from "@/lib/company";

type PageMetadataOptions = {
  title: string;
  description: string;
  path: `/${string}` | "/";
  image: `/${string}`;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
};

export function createPageMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
  imageWidth,
  imageHeight,
}: PageMetadataOptions): Metadata {
  const socialTitle = `${title} | ${companyName}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_MY",
      url: path,
      siteName: companyName,
      title: socialTitle,
      description,
      images: [
        {
          url: image,
          width: imageWidth,
          height: imageHeight,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image],
    },
  };
}
