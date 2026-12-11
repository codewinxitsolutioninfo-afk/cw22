import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <p className="text-sm font-bold text-teal">404</p>
      <h1 className="mt-2 text-3xl font-extrabold text-navy">Page not found</h1>
      <p className="mt-3 text-muted">The page you are looking for does not exist.</p>
      <div className="mt-6 flex gap-3">
        <Link href="/" className="rounded-full bg-navy px-5 py-2.5 font-bold text-white">Go home</Link>
        <Link href="/contact" className="rounded-full px-5 py-2.5 font-bold text-navy ring-1 ring-slate-300">Contact us</Link>
      </div>
    </main>
  );
}
