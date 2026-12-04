export const siteOrigin = "https://evergreenmalaysia.com";
export const companyName = "Evergreen Malaysia";
export const companyLegalName = "Evergreen Malaysia Limited";
export const contactEmails = ["807080654@qq.com", "janith@evergreen.lk"] as const;

export const companyBrief =
  "We specialize in exporting and acting as a liaison in China & Hong Kong for all your trading needs.";
export const companyDescription =
  "Delivering quality products worldwide since 2005. Evergreen specializes in exporting and trade liaison in China and Hong Kong.";

export const productCategories = [
  { id: "lighting", name: "Lighting" },
  { id: "electrical-accessories", name: "Electrical Accessories" },
  { id: "electronic", name: "Electronic" },
  { id: "furniture", name: "Furniture" },
  { id: "tile", name: "Tile" },
  { id: "machinery", name: "Machinery" },
  { id: "vehicle-spare-parts", name: "Vehicle spare parts" },
  { id: "solar-product", name: "Solar product" },
  { id: "gift-items", name: "Gift Items" },
  { id: "pneumatic-items", name: "Pneumatic items" },
] as const;

export const brands = [
  { id: "lighting", name: "Evergreen Lighting Malaysia" },
  { id: "electric", name: "Evergreen Electric Malaysia" },
  { id: "appliance", name: "Evergreen Appliance Malaysia" },
  { id: "ev-lighting", name: "EV Lighting Malaysia" },
] as const;

export const aboutSections = [
  {
    id: "vision-mission",
    title: "Vision & Mission",
    copy: "We're on a mission to spread our products around the world! Our vision is to generate more than a billion in monthly revenue through exporting quality goods to customers worldwide.",
  },
  {
    id: "our-scope",
    title: "Our Scope",
    copy: "Delivering light and energy to the world. We specialize in exporting, marketing and after-sales services for lighting, furniture, machinery, vehicle spare parts, solar products and more. Let us be your source for all things bright!",
  },
  {
    id: "why-choose-us",
    title: "Why Choose Us",
    copy: "Money security guaranteed! Established in China & Sri Lanka, we prioritize after-sales service, customer feedback & reviews. Shop with us for an all-round secure experience!",
  },
  {
    id: "board-of-directors",
    title: "A Message from the Board of Directors",
    copy: "Delivering exceptional service and solutions to our customers with a focus on efficiency, reliability, and collaboration. Striving to ensure that everyone is heard and valued in our mission.",
  },
] as const;

export const primaryNavigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about-us" },
  { label: "Products", href: "/products" },
  { label: "Contact Us", href: "/contact-us" },
] as const;

export const contactPhones = [
  { label: "+94777 270 222", number: "+94777270222" },
  { label: "+86 150 1951 9413", number: "+8615019519413" },
] as const;

const hongKongStreetAddress = "Unit 04-05, 16th Floor, The Broadway, 54-62 Lockhart Road";
const hongKongAddress = {
  display: `${hongKongStreetAddress}, Wan Chai, Hong Kong`,
  mapQuery: "The Broadway, 54-62 Lockhart Road, Wan Chai, Hong Kong",
  schema: {
    "@type": "PostalAddress",
    streetAddress: hongKongStreetAddress,
    addressLocality: "Wan Chai",
    addressCountry: "HK",
  },
} as const;

export const operationalAddress = {
  display: "175, Minuwangoda, Ekala, 11380 Sri Lanka",
  mapQuery: "175, Minuwangoda, Ekala, 11380 Sri Lanka",
  schema: {
    "@type": "PostalAddress",
    streetAddress: "175, Minuwangoda",
    addressLocality: "Ekala",
    postalCode: "11380",
    addressCountry: "LK",
  },
} as const;

export const companyAddress = hongKongAddress;
export const warehouseAddress = hongKongAddress;

export const heroImage = {
  src: "/images/home/evergreen-interior-hero.webp",
  mobileSrc: "/images/home/evergreen-interior-hero-mobile.webp",
  alt: "Warm sculptural lighting in a contemporary living room",
  width: 1600,
  height: 900,
} as const;

export const contactHeroImage = {
  src: "/images/pages/contact-studio-hero.webp",
  mobileSrc: "/images/pages/contact-studio-hero-mobile.webp",
  alt: "A warmly lit consultation studio with a desk lamp and material samples",
  width: 1600,
  height: 900,
} as const;
