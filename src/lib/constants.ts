export const PHONE_RAW = "0439072112";
export const PHONE_DISPLAY = "0439 072 112";
export const PHONE_HREF = `tel:${PHONE_RAW}`;
export const SMS_HREF = `sms:${PHONE_RAW}`;

export const ADDRESS =
  "Shop 62, 2 Arbour Avenue, Robina QLD 4226";

export const SITE_NAME = "The HAIR Studio GC.";

export const NAV_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#results", label: "Results" },
  { href: "#studio", label: "Studio" },
  { href: "#contact", label: "Contact" },
] as const;

export const SERVICES = [
  {
    number: "01",
    title: "Precision Colour",
    description:
      "Dimensional colour, glossing, toning and carefully planned transformations that protect the integrity of your hair.",
  },
  {
    number: "02",
    title: "Lived-in Blondes",
    description:
      "Soft, natural-looking blondes with seamless blends, bright money pieces and low-maintenance grow-out.",
  },
  {
    number: "03",
    title: "Expert Cuts",
    description:
      "Fresh, flattering cuts shaped around your face, texture, lifestyle and everyday styling routine.",
  },
  {
    number: "04",
    title: "Free Consultation",
    description:
      "Call or text to plan your colour journey, discuss your goals and choose the right appointment for your hair.",
  },
] as const;

export const SERVICE_MENU = [
  "Balayage",
  "Blow Dry",
  "Children's Haircut",
  "Curly Hair",
  "Hair Coloring",
  "Keratin Treatment",
  "Perm",
  "Permanent Hair Straightening",
  "Women's Haircut",
] as const;

export const GALLERY_IMAGES = [
  { src: "/assets/hairs/photo11.webp", alt: "Long blonde hair salon result" },
  { src: "/assets/hairs/photo1.webp", alt: "Blonde hair styling result" },
  { src: "/assets/hairs/photo3.webp", alt: "Dimensional colour result" },
  { src: "/assets/hairs/photo9.webp", alt: "Long brunette hair result" },
  { src: "/assets/hairs/photo7.webp", alt: "Salon hair colour detail" },
  { src: "/assets/hairs/photo10.webp", alt: "Styled hair result" },
] as const;

export const REVIEWS = [
  {
    quote: "Great service, best people, best hair :))",
    author: "Mia Baggett",
  },
  {
    quote:
      "Appreciate Jen's down to earth nature and comfortable environment she creates.",
    author: "Deb Olsen",
  },
  {
    quote: "Great experience and loved my haircut.",
    author: "Soniya Ghising",
  },
] as const;

export const STUDIO_FEATURES = [
  "Easy access",
  "On-street parking",
  "Personalised appointments",
  "Relaxed boutique setting",
] as const;
