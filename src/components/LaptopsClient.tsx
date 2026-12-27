"use client";

import { useState } from "react";
import LaptopCard from "@/components/LaptopCard";
import { genLabel, laptops } from "@/data/laptops";

const brandOptions = ["Dell", "HP", "Lenovo", "Acer"].map((b) => ({ value: b, label: b }));
const processorOptions = ["i3", "i5", "i7"].map((p) => ({ value: p, label: p }));
const generationOptions = Array.from({ length: 11 }, (_, i) => {
  const n = i + 3;
  return { value: String(n), label: `${genLabel(n)} Gen` };
});
const ramOptions = [4, 8, 16, 32].map((r) => ({ value: String(r), label: `${r} GB` }));
const ssdOptions = [
  { value: "128", label: "128 GB" },
  { value: "256", label: "256 GB" },
  { value: "512", label: "512 GB" },
  { value: "1024", label: "1 TB" },
];
const conditionOptions = ["New", "Open Box", "Refurbished", "Used"].map((c) => ({ value: c, label: c }));

const priceRanges = [
  { value: "under20", label: "Under ₹20,000", min: 0, max: 19999 },
  { value: "20to30", label: "₹20,000 - ₹30,000", min: 20000, max: 30000 },
  { value: "30to45", label: "₹30,000 - ₹45,000", min: 30000, max: 45000 },
  { value: "above45", label: "Above ₹45,000", min: 45001, max: Infinity },
];

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-xs font-semibold text-slate-600">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
      >
        <option value="">All</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function LaptopsClient({ fixedBrand }: { fixedBrand?: string }) {
  const [brand, setBrand] = useState(fixedBrand ?? "");
  const [price, setPrice] = useState("");
  const [processor, setProcessor] = useState("");
  const [generation, setGeneration] = useState("");
  const [ram, setRam] = useState("");
  const [ssd, setSsd] = useState("");
  const [condition, setCondition] = useState("");

  const range = priceRanges.find((r) => r.value === price);

  const result = laptops.filter(
    (l) =>
      (!brand || l.brand === brand) &&
      (!range || (l.price >= range.min && l.price <= range.max)) &&
      (!processor || l.processor === processor) &&
      (!generation || l.generation === Number(generation)) &&
      (!ram || l.ram === Number(ram)) &&
      (!ssd || l.ssd === Number(ssd)) &&
      (!condition || l.condition === condition)
  );

  function resetAll() {
    setBrand(fixedBrand ?? "");
    setPrice("");
    setProcessor("");
    setGeneration("");
    setRam("");
    setSsd("");
    setCondition("");
  }

  return (
    <div>
      <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 md:p-6">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-7">
          {!fixedBrand && (
            <FilterSelect label="Brand" value={brand} onChange={setBrand} options={brandOptions} />
          )}
          <FilterSelect
            label="Price Range"
            value={price}
            onChange={setPrice}
            options={priceRanges.map((r) => ({ value: r.value, label: r.label }))}
          />
          <FilterSelect label="Processor" value={processor} onChange={setProcessor} options={processorOptions} />
          <FilterSelect label="Generation" value={generation} onChange={setGeneration} options={generationOptions} />
          <FilterSelect label="RAM" value={ram} onChange={setRam} options={ramOptions} />
          <FilterSelect label="SSD" value={ssd} onChange={setSsd} options={ssdOptions} />
          <FilterSelect label="Condition" value={condition} onChange={setCondition} options={conditionOptions} />
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-slate-600">
            <span className="font-bold text-slate-900">{result.length}</span> laptops found
          </p>
          <button onClick={resetAll} className="text-sm font-semibold text-blue-700 hover:underline">
            Clear all filters
          </button>
        </div>
      </section>

      {result.length === 0 ? (
        <div className="mt-10 rounded-2xl bg-white p-10 text-center text-slate-600 ring-1 ring-slate-200">
          No laptops match these filters. Try changing a filter.
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {result.map((laptop) => (
            <LaptopCard key={laptop.id} laptop={laptop} />
          ))}
        </div>
      )}
    </div>
  );
}