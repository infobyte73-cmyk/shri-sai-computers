import { genLabel, ssdLabel, type Laptop } from "@/data/laptops";

const conditionStyle: Record<string, string> = {
  New: "bg-green-100 text-green-800",
  "Open Box": "bg-blue-100 text-blue-800",
  Refurbished: "bg-amber-100 text-amber-800",
  Used: "bg-slate-200 text-slate-700",
};

const whatsappNumber = "919599179914";

export default function LaptopCard({ laptop }: { laptop: Laptop }) {
  const message = `Hello, मुझे ${laptop.brand} ${laptop.model} (${laptop.processor}, ${genLabel(laptop.generation)} Gen, ${laptop.ram}GB RAM, ${ssdLabel(laptop.ssd)} SSD) के बारे में जानकारी चाहिए`;

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-slate-200 transition hover:shadow-xl">
      <div className="relative flex h-44 items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
        {laptop.image ? (
          <img src={laptop.image} alt={`${laptop.brand} ${laptop.model}`} className="h-full w-full object-cover" />
        ) : (
          <span className="text-3xl font-bold tracking-wide text-slate-400">{laptop.brand}</span>
        )}
        <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${conditionStyle[laptop.condition]}`}>
          {laptop.condition}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">{laptop.brand}</p>
        <h3 className="mt-1 text-lg font-bold text-slate-900">{laptop.model}</h3>

        <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-slate-600">
          <li>Processor: {laptop.processor}</li>
          <li>Gen: {genLabel(laptop.generation)}</li>
          <li>RAM: {laptop.ram} GB</li>
          <li>SSD: {ssdLabel(laptop.ssd)}</li>
        </ul>

        <div className="mt-auto pt-5">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-blue-700">₹{laptop.price.toLocaleString("en-IN")}</span>
            <span className="text-sm text-slate-400 line-through">₹{laptop.oldPrice.toLocaleString("en-IN")}</span>
          </div>

          <a
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 block rounded-lg bg-green-500 py-3 text-center font-semibold text-white hover:bg-green-600"
          >
            Enquire on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}