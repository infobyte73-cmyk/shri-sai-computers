export default function HomePage() {
  const laptops = [
    { id: 1, name: "Dell Latitude 5420", brand: "Dell", cpu: "Intel Core i5 11th Gen", ram: "8 GB", ssd: "256 GB SSD", condition: "Open Box", price: 28990, old: 36000 },
    { id: 2, name: "HP EliteBook 840 G5", brand: "HP", cpu: "Intel Core i5 8th Gen", ram: "8 GB", ssd: "256 GB SSD", condition: "Refurbished", price: 19990, old: 27000 },
    { id: 3, name: "Lenovo ThinkPad T14", brand: "Lenovo", cpu: "Intel Core i7 10th Gen", ram: "16 GB", ssd: "512 GB SSD", condition: "Refurbished", price: 32490, old: 42000 },
    { id: 4, name: "Dell Latitude 7410", brand: "Dell", cpu: "Intel Core i5 10th Gen", ram: "16 GB", ssd: "512 GB SSD", condition: "Open Box", price: 29990, old: 38000 },
  ];

  const whatsappNumber = "919599179914";

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Navbar */}
      <header className="sticky top-0 z-10 bg-white shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <h1 className="text-xl font-bold text-blue-700">SHRI SAI COMPUTERS</h1>
          <nav className="hidden gap-6 text-sm font-medium md:flex">
            <a href="/laptops" className="hover:text-blue-700">All Laptops</a>
            <a href="#" className="hover:text-blue-700">Dell</a>
            <a href="#" className="hover:text-blue-700">HP</a>
            <a href="#" className="hover:text-blue-700">Lenovo</a>
            <a href="#" className="hover:text-blue-700">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-800 px-4 py-16 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm uppercase tracking-widest text-blue-200">Trusted Laptop Store</p>
          <h2 className="mt-3 text-3xl font-bold md:text-5xl">Open Box, Refurbished &amp; New Laptops</h2>
          <p className="mt-4 max-w-xl text-blue-100">
            हर लैपटॉप की condition साफ़-साफ़ लिखी है। Battery health, warranty और price सब पहले से पता रहेगा।
          </p>
          <a
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello, मुझे लैपटॉप की जानकारी चाहिए")}`}
            target="_blank"
            className="mt-6 inline-block rounded-lg bg-green-500 px-6 py-3 font-semibold text-white hover:bg-green-600"
          >
            WhatsApp पर पूछें
          </a>
        </div>
      </section>

      {/* Laptop Cards */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h3 className="mb-6 text-2xl font-bold">Featured Laptops</h3>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {laptops.map((laptop) => (
            <div key={laptop.id} className="rounded-xl bg-white p-5 shadow-md">
              <span className="rounded bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700">
                {laptop.condition}
              </span>
              <h4 className="mt-3 text-lg font-bold">{laptop.name}</h4>
              <ul className="mt-3 space-y-1 text-sm text-slate-600">
                <li>Processor: {laptop.cpu}</li>
                <li>RAM: {laptop.ram}</li>
                <li>Storage: {laptop.ssd}</li>
              </ul>
              <div className="mt-4">
                <span className="text-xl font-bold text-blue-700">₹{laptop.price.toLocaleString("en-IN")}</span>
                <span className="ml-2 text-sm text-slate-400 line-through">₹{laptop.old.toLocaleString("en-IN")}</span>
              </div>
              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hello, मुझे ${laptop.name} के बारे में जानकारी चाहिए`)}`}
                target="_blank"
                className="mt-4 block rounded-lg bg-green-500 py-2 text-center font-semibold text-white hover:bg-green-600"
              >
                Enquire on WhatsApp
              </a>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-slate-900 py-6 text-center text-sm text-slate-400">
        © 2026 SHRI SAI COMPUTERS. सभी अधिकार सुरक्षित हैं।
      </footer>
    </main>
  );
}