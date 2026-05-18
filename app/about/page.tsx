import Image from "next/image";

export default function AboutPage() {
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

  return (
    <div className="bg-white text-slate-900">
      {/* Hero Section */}
      <section className="relative h-[500px] w-full overflow-hidden">
        <Image
          src="/img/M1.JPEG"
          alt="VIEW/FINDER Hero"
          fill
          priority
          className="object-cover brightness-75"
        />

        <div className="absolute inset-0 bg-slate-950/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p className="uppercase tracking-[0.4em] text-sm text-gray-300 mb-4">
            Visual Designlab 2
          </p>

          <h1 className="text-5xl md:text-7xl font-bold text-white">
            VIEW/FINDER #01
          </h1>

          <p className="mt-6 max-w-3xl text-lg md:text-xl text-gray-200 leading-relaxed">
            A digital publication exploring photography, sequence,
            atmosphere and interaction through immersive screen-based
            storytelling.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-20 items-center">
        <div className="space-y-8">
          <span className="uppercase tracking-[0.3em] text-sm text-gray-500">
            About The Project
          </span>

          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Translating a photographic exhibition into a digital experience.
          </h2>

          <p className="text-gray-300 leading-relaxed text-lg">
            This project is part of the FOMU VIEW/FINDER concept created for
            young media makers between the ages of 16 and 24.
          </p>

          <p className="text-gray-400 leading-relaxed">
            The assignment investigates how photography changes when physical
            space, scale and printed material disappear and are replaced by
            fullscreen imagery, scrolling and responsive interaction.
          </p>

          <p className="text-gray-400 leading-relaxed">
            The website combines narrative sequencing, grid-based layouts and
            immersive visuals to create a coherent digital publication
            connected to both the physical exhibition and the print version.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-center shadow-sm">
              <h3 className="text-3xl font-bold">10</h3>
              <p className="text-gray-400 mt-2">Photographs</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-center shadow-sm">
              <h3 className="text-3xl font-bold">4</h3>
              <p className="text-gray-400 mt-2">Main Sections</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-center shadow-sm">
              <h3 className="text-3xl font-bold">100%</h3>
              <p className="text-gray-400 mt-2">Responsive</p>
            </div>
          </div>
        </div>

        <div className="relative w-full h-[600px] rounded-3xl overflow-hidden shadow-2xl">
          <Image
            src="/img/M2.JPEG"
            alt="Project Image"
            fill
            className="object-cover"
          />
        </div>
      </section>

      {/* Quote Section */}
      <section className="max-w-4xl mx-auto px-6 pb-24">
        <div className="border-l border-neutral-700 pl-8">
          <p className="text-2xl md:text-3xl italic leading-relaxed text-slate-600">
            “What changes when the viewer only watches through a screen,
            without physical space, scale or printed photographs?”
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="max-w-7xl mx-auto px-6 pb-32">
        <div className="mb-14">
          <span className="uppercase tracking-[0.3em] text-sm text-gray-500">
            Photo Series
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Sequential Visual Narrative
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((img, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-3xl"
            >
              <div className="relative w-full h-[420px] overflow-hidden">
                <Image
                  src={`/img/${img}`}
                  alt={img}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-700"
                />
              </div>

              <div className="absolute inset-0 bg-slate-950/10 opacity-0 group-hover:opacity-100 transition duration-500" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}