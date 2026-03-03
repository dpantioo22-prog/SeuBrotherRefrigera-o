import React, { useState } from 'react';
import { X } from 'lucide-react';

const images: { src: string; alt: string }[] = [];

export default function Gallery() {
  const [selected, setSelected] = useState<null | { src: string; alt: string }>(null);

  return (
    <section id="galeria" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <p className="text-center text-blue-600 font-semibold text-sm uppercase tracking-widest mb-2">Nosso trabalho</p>
        <h2 className="section-title">Galeria</h2>
        <p className="section-subtitle">Veja alguns dos nossos serviços realizados.</p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setSelected(img)}
              className="group relative overflow-hidden rounded-2xl aspect-[4/3] shadow-sm hover:shadow-md transition-shadow"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity text-sm font-medium bg-black/40 px-3 py-1 rounded-full">
                  Ver foto
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div className="relative max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setSelected(null)}
              className="absolute -top-10 right-0 text-white/80 hover:text-white"
            >
              <X size={28} />
            </button>
            <img
              src={selected.src.replace('w=600', 'w=1200')}
              alt={selected.alt}
              className="w-full rounded-2xl shadow-2xl"
            />
            <p className="text-white/70 text-sm text-center mt-3">{selected.alt}</p>
          </div>
        </div>
      )}
    </section>
  );
}
