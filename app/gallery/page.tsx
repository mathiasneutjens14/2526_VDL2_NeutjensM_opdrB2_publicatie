"use client"

import { useEffect, useState } from "react"
import Image from "next/image";
import Link from "next/link";

const images = [
  "M1.JPEG",
  "M2.JPEG",
  "M3.JPEG",
  "M4.JPEG",
  "M5.JPEG",
  "M6.JPEG",
  "M7.JPEG",
  "M8.JPEG",
  "M9.JPEG",
  "M10.JPEG",
];

export default function GalleryPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const closeLightbox = () => setActiveIndex(null)
  const showNext = () =>
    setActiveIndex((current) =>
      current === null ? 0 : (current + 1) % images.length
    )
  const showPrev = () =>
    setActiveIndex((current) =>
      current === null ? 0 : (current - 1 + images.length) % images.length
    )

  useEffect(() => {
    if (activeIndex === null) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeLightbox()
      }
      if (event.key === "ArrowRight") {
        showNext()
      }
      if (event.key === "ArrowLeft") {
        showPrev()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [activeIndex])
  return (
    <main className="min-h-screen bg-white text-slate-900 p-6">
      <h1 className="text-4xl font-bold mb-10">Photo Series</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {images.map((img, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setActiveIndex(index)}
            className="group relative w-full h-[700px] overflow-hidden rounded-3xl bg-slate-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
          >
            <Image
              src={`/img/${img}`}
              alt={img}
              fill
              className="object-cover group-hover:scale-105 transition duration-500"
            />
            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition" />
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 p-6">
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-6 right-6 rounded-full bg-white/10 px-4 py-2 text-white hover:bg-white/20"
            aria-label="Close image preview"
          >
            ✕
          </button>

          <button
            type="button"
            onClick={showPrev}
            className="absolute left-6 top-1/2 -translate-y-1/2 rounded-full bg-white/10 px-4 py-2 text-white hover:bg-white/20"
            aria-label="Previous image"
          >
            ‹
          </button>

          <div className="relative max-w-[90vw] max-h-[90vh]">
            <Image
              src={`/img/${images[activeIndex]}`}
              alt={images[activeIndex]}
              width={1600}
              height={1200}
              className="max-h-[90vh] object-contain"
            />
          </div>

          <button
            type="button"
            onClick={showNext}
            className="absolute right-6 top-1/2 -translate-y-1/2 rounded-full bg-white/10 px-4 py-2 text-white hover:bg-white/20"
            aria-label="Next image"
          >
            ›
          </button>
        </div>
      )}

      <div className="mt-12">
        <h2 className="text-2xl font-semibold mb-4">Andere pagina's</h2>
        <ul className="flex flex-wrap gap-4">
          <li>
            <Link href="/home" className="text-blue-400 underline">Home</Link>
          </li>
          <li>
            <Link href="/about" className="text-blue-400 underline">About</Link>
          </li>
          <li>
            <Link href="/contact" className="text-blue-400 underline">Contact</Link>
          </li>
          <li>
            <Link href="/sponsors" className="text-blue-400 underline">Sponsors</Link>
          </li>
          <li>
            <Link href="/login" className="text-blue-400 underline">Login</Link>
          </li>
        </ul>
      </div>
    </main>
  );
}