export type Condition = "New" | "Open Box" | "Refurbished" | "Used";

export type Laptop = {
  id: number;
  brand: string;
  model: string;
  processor: "i3" | "i5" | "i7";
  generation: number;
  ram: number;
  ssd: number;
  condition: Condition;
  price: number;
  oldPrice: number;
  image?: string;
};

export const laptops: Laptop[] = [
  { id: 1, brand: "Dell", model: "Latitude 5420", processor: "i5", generation: 11, ram: 8, ssd: 256, condition: "Open Box", price: 28990, oldPrice: 36000 },
  { id: 2, brand: "HP", model: "EliteBook 840 G5", processor: "i5", generation: 8, ram: 8, ssd: 256, condition: "Refurbished", price: 19990, oldPrice: 27000 },
  { id: 3, brand: "Lenovo", model: "ThinkPad T14", processor: "i7", generation: 10, ram: 16, ssd: 512, condition: "Refurbished", price: 32490, oldPrice: 42000 },
  { id: 4, brand: "Dell", model: "Latitude 7410", processor: "i5", generation: 10, ram: 16, ssd: 512, condition: "Open Box", price: 29990, oldPrice: 38000 },
  { id: 5, brand: "HP", model: "ProBook 450 G8", processor: "i5", generation: 11, ram: 8, ssd: 512, condition: "New", price: 46990, oldPrice: 54000 },
  { id: 6, brand: "Lenovo", model: "IdeaPad Slim 3", processor: "i3", generation: 12, ram: 8, ssd: 256, condition: "New", price: 33990, oldPrice: 38990 },
  { id: 7, brand: "Acer", model: "Aspire 5", processor: "i5", generation: 12, ram: 16, ssd: 512, condition: "New", price: 44990, oldPrice: 52000 },
  { id: 8, brand: "Dell", model: "Latitude E6430", processor: "i5", generation: 3, ram: 4, ssd: 128, condition: "Used", price: 7990, oldPrice: 15000 },
  { id: 9, brand: "HP", model: "15s Laptop", processor: "i3", generation: 10, ram: 8, ssd: 256, condition: "Used", price: 14990, oldPrice: 22000 },
  { id: 10, brand: "Lenovo", model: "ThinkPad E14", processor: "i7", generation: 13, ram: 16, ssd: 1024, condition: "New", price: 64990, oldPrice: 72000 },
];

export function genLabel(n: number) {
  if (n === 1) return "1st";
  if (n === 2) return "2nd";
  if (n === 3) return "3rd";
  return `${n}th`;
}

export function ssdLabel(gb: number) {
  return gb >= 1024 ? `${gb / 1024}TB` : `${gb}GB`;
}