export type Stay = {
  id: string;
  title: string;
  location: string;
  category: "Cabin" | "Beach" | "Villa" | "City";
  nightlyPrice: number;
  rating: number;
  reviewCount: number;
  amenities: string[];
  tags: string[];
  imageUrl: string;
};

export const stays: Stay[] = [
  {
    id: "modern-cabin-hot-tub",
    title: "Modern Cabin with Hot Tub",
    location: "Lake Arrowhead, CA",
    category: "Cabin",
    nightlyPrice: 289,
    rating: 4.9,
    reviewCount: 342,
    amenities: ["Hot Tub", "Pet Friendly"],
    tags: ["Quiet", "Forest View"],
    imageUrl:
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "redwoods-a-frame",
    title: "A-Frame in the Redwoods",
    location: "Monte Rio, CA",
    category: "Cabin",
    nightlyPrice: 236,
    rating: 4.9,
    reviewCount: 96,
    amenities: ["Fireplace", "Pet Friendly"],
    tags: ["Quiet", "Forest View"],
    imageUrl:
      "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "oceanview-villa",
    title: "Oceanview Villa with Private Pool",
    location: "Malibu, CA",
    category: "Villa",
    nightlyPrice: 412,
    rating: 4.8,
    reviewCount: 128,
    amenities: ["Pool", "Ocean View"],
    tags: ["Beach", "Sunny"],
    imageUrl:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "wine-country-home",
    title: "Designer Home in Wine Country",
    location: "Healdsburg, CA",
    category: "Villa",
    nightlyPrice: 328,
    rating: 4.7,
    reviewCount: 201,
    amenities: ["Pool", "Patio"],
    tags: ["Quiet", "Vineyard View"],
    imageUrl:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "encinitas-beach-bungalow",
    title: "Beachfront Bungalow",
    location: "Encinitas, CA",
    category: "Beach",
    nightlyPrice: 275,
    rating: 4.8,
    reviewCount: 143,
    amenities: ["Ocean View", "Pet Friendly"],
    tags: ["Beach", "Quiet"],
    imageUrl:
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "san-francisco-loft",
    title: "Light-Filled City Loft",
    location: "San Francisco, CA",
    category: "City",
    nightlyPrice: 219,
    rating: 4.6,
    reviewCount: 86,
    amenities: ["City View", "Walkable"],
    tags: ["City", "Near Restaurants"],
    imageUrl:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=85",
  },
];
