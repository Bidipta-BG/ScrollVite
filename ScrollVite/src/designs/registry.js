import RoyalWedding from "./wedding/RoyalWedding";
import FloralWedding from "./wedding/FloralWedding";
import ModernWedding from "./wedding/ModernWedding";
import BirthdayMinimal from "./birthday/BirthdayMinimal";
import BirthdayFun from "./birthday/BirthdayFun";

export const DESIGN_REGISTRY = {
  royal_wedding: {
    key: "royal_wedding",
    name: "Royal Wedding",
    eventType: "wedding",
    price: 299,
    previewImage: "/previews/royal.jpg",
    component: RoyalWedding,
  },

  floral_wedding: {
    key: "floral_wedding",
    name: "Floral Wedding",
    eventType: "wedding",
    price: 249,
    previewImage: "/previews/floral.jpg",
    component: FloralWedding,
  },

  modern_wedding: {
    key: "modern_wedding",
    name: "Modern Wedding",
    eventType: "wedding",
    price: 199,
    previewImage: "/previews/modern.jpg",
    component: ModernWedding,
  },

  birthday_minimal: {
    key: "birthday_minimal",
    name: "Minimal Birthday",
    eventType: "birthday",
    price: 149,
    previewImage: "/previews/birthday-minimal.jpg",
    component: BirthdayMinimal,
  },

  birthday_fun: {
    key: "birthday_fun",
    name: "Fun Birthday",
    eventType: "birthday",
    price: 149,
    previewImage: "/previews/birthday-fun.jpg",
    component: BirthdayFun,
  },
};
