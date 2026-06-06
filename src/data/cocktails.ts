export interface Cocktail {
  name: string;
  description: string;
  image: string;
}

/** Signature cocktails — names + tasting notes from the venue's own menu. */
export const COCKTAILS: Cocktail[] = [
  {
    name: "Roots & Fire",
    description:
      "A sophisticated, clarified take on earthy roots and bright orchard spice.",
    image: "/assets/cocktail-1.png",
  },
  {
    name: "Moonlight Betel",
    description:
      "A fragrant, slow-sipping blend of betel leaf, spice and soft midnight smoke.",
    image: "/assets/cocktail-2.png",
  },
  {
    name: "It’s Not a Picante",
    description:
      "A high-energy fusion of tropical sweetness and citrus, finishing with a sharp, double-hit of heat.",
    image: "/assets/cocktail-3.png",
  },
  {
    name: "Chikoo Chiller",
    description:
      "Velvety chikoo and warm spice over ice — nostalgic, creamy and effortlessly cool.",
    image: "/assets/cocktail-4.png",
  },
  {
    name: "Forbidden Tropic",
    description:
      "A complex, milk-clarified masterpiece balancing sharp tropical tang with a smooth, savory herbal finish.",
    image: "/assets/cocktail-5.png",
  },
  {
    name: "Cold Ritual",
    description:
      "A refreshing yet indulgent fusion of bold coffee and creamy nut butter, lightened with a crisp tropical finish.",
    image: "/assets/cocktail-6.png",
  },
  {
    name: "Berry & Bean",
    description:
      "A mesmerizing tableside transformation where floral rose and numbing spice meet a vibrant, shifting spectrum of color.",
    image: "/assets/cocktail-7.png",
  },
  {
    name: "Forest Nectar",
    description:
      "A translucent, wood-smoked elixir where cooling melon and anise notes meet a silky, coconut-washed finish.",
    image: "/assets/cocktail-8.png",
  },
  {
    name: "Blush Cloud",
    description:
      "A decadent, dessert-inspired indulgence layering silky, savory notes under a light and airy cloud of sun-ripened berries.",
    image: "/assets/cocktail-9.png",
  },
  {
    name: "Aperol Slush",
    description:
      "A frozen, slush-style celebration of citrus and bubbles; the ultimate bittersweet cooling escape.",
    image: "/assets/cocktail-10.png",
  },
];
