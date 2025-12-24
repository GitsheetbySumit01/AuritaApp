export const servicesData: Record<string, any> = {
  "Hair-0": {
    id: "Hair-0",
    title: "Hair Cut",
    category: "Hair",
    price: 999,
    duration: "45 min",
    rating: 4.7,
    image: require("@/assets/images/image1.jpg"),

    description:
      "A precision haircut tailored to your face shape by expert stylists.",

    includes: [
      "Consultation",
      "Wash & Cut",
      "Basic Styling",
    ],

    addons: [
      { name: "Hair Spa", price: 499 },
      { name: "Blow Dry", price: 299 },
      { name: "Head Massage", price: 199 },
    ],
  },

  "Skin-0": {
    id: "Skin-0",
    title: "Luxury Gold Facial",
    category: "Skin",
    price: 1999,
    duration: "75 min",
    rating: 4.9,
    image: require("@/assets/images/image2.avif"),

    description:
      "24K gold facial for radiant, glowing skin with deep nourishment.",

    includes: [
      "Deep Cleansing",
      "Gold Mask",
      "Steam Treatment",
      "Face Massage",
    ],

    addons: [
      { name: "Under Eye Treatment", price: 399 },
      { name: "Lip Scrub & Mask", price: 199 },
      { name: "Neck & Décolletage", price: 499 },
    ],
  },
};
