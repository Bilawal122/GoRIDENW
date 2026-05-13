export type CarCategory = "eco" | "comfort" | "executive";

export type Car = {
  id: string;
  name: string;
  shortName: string;
  category: CarCategory;
  categoryLabel: string;
  fuel: "Hybrid" | "Petrol Hybrid" | "Diesel" | "Electric";
  transmission: "Automatic";
  seats: number;
  mpg: string;
  pricePerWeek: number;
  deposit: number;
  image: string;
  highlights: string[];
  councils: string[];
  uberTier?: "Uber X" | "Uber Comfort" | "Uber Exec";
  description: string;
};
