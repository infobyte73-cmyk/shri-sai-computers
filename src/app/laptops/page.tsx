import Link from "next/link";
import LaptopsClient from "@/components/LaptopsClient";

export const metadata = {
  title: "All Laptops | SHRI SAI COMPUTERS",
};

export default function LaptopsPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-10 bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-xl font-bold text-blue-700">
            SHRI SAI COMPUTERS
          </Link>
          <nav className="flex gap-5 text-sm font-medium">
            <Link href="/" className="hover:text-blue-700">होम</Link>
            <Link href="/laptops" className="text-blue-700">All Laptops</Link>
          </nav>
        </div>
      </header>

      <section className="bg-gradient-to-r from-blue-700 to-indigo-800 px-4 py-10 text-white">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-3xl font-bold md:text-4xl">All Laptops</h1>
          <p className="mt-2 text-blue-100">
            अपनी ज़रूरत के हिसाब से filter करें और WhatsApp पर सीधे पूछें।
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10">
        <LaptopsClient />
      </div>

      <footer className="bg-slate-900 py-6 text-center text-sm text-slate-400">
        © 2026 SHRI SAI COMPUTERS. सभी अधिकार सुरक्षित हैं।
      </footer>
    </main>
  );
}