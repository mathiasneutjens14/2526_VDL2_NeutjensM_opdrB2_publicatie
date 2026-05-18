import Image from "next/image";
import Link from "next/link";

export default function SponsorsPage() {
  return (
    <main className="min-h-screen bg-neutral-100 p-10">
      <h1 className="text-5xl font-bold mb-10">Sponsors</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 items-center">
        <Image src="/vercel.svg" alt="Vercel" width={120} height={60} />
        <Image src="/next.svg" alt="Next" width={120} height={60} />
        <Image src="/globe.svg" alt="Globe" width={120} height={60} />
        <Image src="/window.svg" alt="Window" width={120} height={60} />
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-semibold mb-4">Andere pagina's</h2>
        <ul className="flex flex-wrap gap-4">
          <li>
            <Link href="/home" className="text-blue-600 underline">Home</Link>
          </li>
          <li>
            <Link href="/about" className="text-blue-600 underline">About</Link>
          </li>
          <li>
            <Link href="/contact" className="text-blue-600 underline">Contact</Link>
          </li>
          <li>
            <Link href="/gallery" className="text-blue-600 underline">Gallery</Link>
          </li>
          <li>
            <Link href="/login" className="text-blue-600 underline">Login</Link>
          </li>
        </ul>
      </div>
    </main>
  );
}