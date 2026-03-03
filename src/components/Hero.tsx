import React from 'react';
import { ShieldCheck, Clock, Star, ChevronDown } from 'lucide-react';

const highlights = [
  { icon: <Clock size={22} className="text-blue-400" />, title: 'Atendimento Rápido', desc: 'Agendamento fácil e pontualidade garantida' },
  { icon: <ShieldCheck size={22} className="text-blue-400" />, title: 'Qualidade & Garantia', desc: 'Serviços com garantia e peças originais' },
  { icon: <Star size={22} className="text-blue-400" />, title: '+500 Clientes', desc: 'Satisfação comprovada por quem já atendemos' },
];

export default function Hero() {
  const scroll = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="inicio"
      className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-blue-800 flex flex-col justify-center pt-16 relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute text-white text-2xl select-none"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5 + 0.1
            }}
          >
            ❄
          </div>
        ))}
      </div>

      <div className="relative max-w-6xl mx-auto px-4 py-16 text-center">
        <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 text-blue-200 text-sm font-medium px-4 py-2 rounded-full mb-6">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
          Disponível para atendimento
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4">
          Seu Brother <span className="text-blue-300">Refrigeração</span>
        </h1>

        <p className="text-xl md:text-2xl text-blue-100 font-light mb-3">
          Instalação e manutenção de ar-condicionado
        </p>

        <p className="text-base text-blue-200/70 mb-10 max-w-lg mx-auto">
          Split, ACJ, limpeza, higienização e reparos com qualidade, agilidade e preço justo.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <button
            onClick={() => {
              const chatButton = document.getElementById('open-chat-button');
              chatButton?.click();
            }}
            className="btn-primary text-base"
          >
            Agendar Serviço
          </button>

          <button
            onClick={() => scroll('#servicos')}
            className="btn-secondary text-base"
          >
            Ver Serviços
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {highlights.map((h) => (
            <div
              key={h.title}
              className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-5 text-left"
            >
              <div className="mb-2">{h.icon}</div>
              <p className="text-white font-semibold text-sm">{h.title}</p>
              <p className="text-blue-200/70 text-xs mt-1">{h.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={() => scroll('#servicos')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 hover:text-white transition-colors animate-bounce"
        aria-label="Rolar para baixo"
      >
        <ChevronDown size={32} />
      </button>
    </section>
  );
}