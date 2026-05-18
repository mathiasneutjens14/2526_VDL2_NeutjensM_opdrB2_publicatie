import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <section className="relative h-screen flex items-center justify-center bg-slate-50">
        <Image
          src="/img/M1.JPEG"
          alt="Hero"
          fill
          priority
          className="object-cover opacity-80"
        />

        <div className="absolute inset-0 bg-slate-950/40" />

        <div className="relative z-10 text-center space-y-6">
          <h1 className="text-6xl font-bold tracking-tight">
            VIEW/FINDER #01
          </h1>

          <p className="max-w-xl mx-auto text-lg text-slate-200">
            A visual exploration of memory, architecture and atmosphere.
          </p>

          <Link
            href="/gallery"
            className="inline-block rounded-full bg-slate-900 px-8 py-3 text-white shadow-lg transition hover:bg-slate-800"
          >
            View Series
          </Link>
        </div>
      </section>
    </main>
  );
}