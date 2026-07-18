/**
 * Clearly fictional demo data for development.
 *
 * None of these restaurants, phone numbers, addresses, owners, hours, or
 * ordering links are real. They exist only to exercise the UI during
 * development and must never be indexed in production.
 */

import type { RestaurantBrand, RestaurantLocation } from "@/types";

export const demoBrands: RestaurantBrand[] = [
  {
    id: "brand-sabor-quisqueya",
    slug: "sabor-quisqueya",
    name: "Sabor Quisqueya (Demo)",
    description:
      "Cocina criolla dominicana con clásicos como la bandera, mangú y pollo guisado. Datos ficticios de demostración.",
    businessType: "restaurant",
    website: "https://example.com/sabor-quisqueya",
    instagram: "https://instagram.com/example_sabor_quisqueya",
    heroImage: {
      url: "",
      alt: "Plato de comida dominicana (imagen de demostración)",
    },
  },
  {
    id: "brand-panaderia-cibaena",
    slug: "panaderia-cibaena",
    name: "Panadería Cibaeña (Demo)",
    description:
      "Pan de agua recién horneado, dulces criollos y café. Negocio de demostración con datos ficticios.",
    businessType: "bakery",
    instagram: "https://instagram.com/example_panaderia_cibaena",
  },
  {
    id: "brand-el-pica-pollo-loco",
    slug: "el-pica-pollo-loco",
    name: "El Pica Pollo Loco (Demo)",
    description:
      "Pica pollo crujiente con tostones y yuca frita. Datos ficticios de demostración.",
    businessType: "pica_pollo",
  },
  {
    id: "brand-food-truck-la-bandera",
    slug: "food-truck-la-bandera",
    name: "Food Truck La Bandera (Demo)",
    description:
      "Camión de comida con almuerzos criollos sobre ruedas. Datos ficticios de demostración.",
    businessType: "food_truck",
    instagram: "https://instagram.com/example_labandera_truck",
  },
];

export const demoLocations: RestaurantLocation[] = [
  {
    id: "loc-sabor-quisqueya-wahi",
    brandId: "brand-sabor-quisqueya",
    slug: "sabor-quisqueya-washington-heights",
    label: "Washington Heights",
    address: {
      street: "123 Demo Ave",
      city: "New York",
      state: "NY",
      zip: "10032",
      coordinates: { lat: 40.8417, lng: -73.9393 },
    },
    phone: "+1 (212) 555-0100",
    hours: "Mon–Sun, 11:00 AM – 10:00 PM (demo)",
    website: "https://example.com/sabor-quisqueya",
    instagram: "https://instagram.com/example_sabor_quisqueya",
    ordering: {
      directOrderUrl: "https://example.com/sabor-quisqueya/order",
      reservationUrl: "https://example.com/sabor-quisqueya/reserve",
      thirdParty: [
        { provider: "doordash", url: "https://example.com/doordash/demo" },
        { provider: "ubereats", url: "https://example.com/ubereats/demo" },
      ],
    },
    serviceOptions: ["dine_in", "takeout", "delivery"],
    claimStatus: "verified",
    lastVerified: "2026-06-01",
    foodTags: ["mangú", "la bandera", "pollo guisado", "criolla"],
    photos: [],
  },
  {
    id: "loc-sabor-quisqueya-lawrence",
    brandId: "brand-sabor-quisqueya",
    slug: "sabor-quisqueya-lawrence",
    label: "Lawrence",
    address: {
      street: "456 Demo Blvd",
      city: "Lawrence",
      state: "MA",
      zip: "01840",
      coordinates: { lat: 42.707, lng: -71.163 },
    },
    phone: "+1 (978) 555-0142",
    hours: "Tue–Sun, 11:00 AM – 9:00 PM (demo)",
    ordering: {
      thirdParty: [
        { provider: "grubhub", url: "https://example.com/grubhub/demo" },
      ],
    },
    serviceOptions: ["dine_in", "takeout"],
    claimStatus: "claimed",
    foodTags: ["mangú", "sancocho", "criolla"],
    photos: [],
  },
  {
    id: "loc-panaderia-cibaena-paterson",
    brandId: "brand-panaderia-cibaena",
    slug: "panaderia-cibaena-paterson",
    address: {
      street: "789 Demo St",
      city: "Paterson",
      state: "NJ",
      zip: "07501",
      coordinates: { lat: 40.9168, lng: -74.1718 },
    },
    phone: "+1 (973) 555-0188",
    hours: "Mon–Sat, 6:00 AM – 8:00 PM (demo)",
    instagram: "https://instagram.com/example_panaderia_cibaena",
    ordering: {
      thirdParty: [],
    },
    serviceOptions: ["takeout"],
    claimStatus: "unclaimed",
    foodTags: ["pan de agua", "dulces", "café", "repostería"],
    photos: [],
  },
  {
    id: "loc-el-pica-pollo-loco-providence",
    brandId: "brand-el-pica-pollo-loco",
    slug: "el-pica-pollo-loco-providence",
    address: {
      street: "321 Demo Rd",
      city: "Providence",
      state: "RI",
      zip: "02909",
      coordinates: { lat: 41.823, lng: -71.4187 },
    },
    phone: "+1 (401) 555-0170",
    hours: "Mon–Sun, 12:00 PM – 11:00 PM (demo)",
    ordering: {
      directOrderUrl: "https://example.com/pica-pollo-loco/order",
      thirdParty: [
        { provider: "ubereats", url: "https://example.com/ubereats/demo2" },
      ],
    },
    serviceOptions: ["takeout", "delivery"],
    claimStatus: "verified",
    lastVerified: "2026-05-15",
    foodTags: ["pica pollo", "tostones", "yuca frita", "frito"],
    photos: [],
  },
  {
    id: "loc-food-truck-la-bandera-orlando",
    brandId: "brand-food-truck-la-bandera",
    slug: "food-truck-la-bandera-orlando",
    address: {
      street: "555 Demo Way",
      city: "Orlando",
      state: "FL",
      zip: "32801",
      coordinates: { lat: 28.5383, lng: -81.3792 },
    },
    hours: "Wed–Sun, 11:30 AM – 3:00 PM (demo)",
    instagram: "https://instagram.com/example_labandera_truck",
    ordering: {
      thirdParty: [],
    },
    serviceOptions: ["takeout"],
    claimStatus: "claimed",
    foodTags: ["la bandera", "almuerzo", "criolla", "moro"],
    photos: [],
  },
];
