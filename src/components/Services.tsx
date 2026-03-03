import React from 'react';
import { Wind, AirVent, Wrench, Droplets, Settings, Zap } from 'lucide-react';

const services = [
  {
    icon: <Wind size={32} className="text-blue-600" />,
    title: 'Instalação Split',
    description: 'Instalação completa de ar-condicionado Split de todas as marcas e capacidades, com serviço de qualidade e rapidez.',
    tags: ['1x Andar', 'Multi-Split', 'Inverter'],
    highlight: true,
  },
  {
    icon: <AirVent size={32} className="text-blue-600" />,
    title: 'Instalação ACJ',
    description: 'Instalação de ar-condicionado de janela (ACJ) com suporte reforçado e vedação perfeita para máxima eficiência.',
    tags: ['Janela', 'Fixação segura'],
    highlight: false,
  },
  {
    icon: <Settings size={32} className="text-blue-600" />,
    title: 'Manutenção Preventiva',
    description: 'Revisão completa do equipamento para garantir funcionamento eficiente, evitando problemas futuros e economizando energia.',
    tags: ['Revisão geral', 'Gás', 'Elétrico'],
    highlight: false,
  },
  {
    icon: <Droplets size={32} className="text-blue-600" />,
    title: 'Limpeza & Higienização',
    description: 'Limpeza profunda de filtros, evaporador e condensador com produtos bactericidas. Ar mais puro e saudável para sua família.',
    tags: ['Filtros', 'Bactericida', 'Odor'],
    highlight: false,
  },
  {
    icon: <Wrench size={32} className="text-blue-600" />,
    title: 'Reparos em Geral',
    description: 'Diagnóstico e reparo de qualquer defeito: não resfria, vazamento, barulho, desligamento automático e muito mais.',
    tags: ['Diagnóstico', 'Peças', 'Garantia'],
    highlight: false,
  },
  {
    icon: <Zap size={32} className="text-blue-600" />,
    title: 'Recarga de Gás',
    description: 'Recarga e verificação de gás refrigerante com equipamento profissional, devolvendo a potência total ao seu aparelho.',
    tags: ['R-410A', 'R-22', 'R-32'],
    highlight: false,
  },
];

export default function Services() {
  const scroll = () => document.querySelector('#agendar')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="servicos" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <p className="text-center text-blue-600 font-semibold text-sm uppercase tracking-widest mb-2">O que fazemos</p>
        <h2 className="section-title">Nossos Serviços</h2>
        <p className="section-subtitle">
          Atendemos residências, comércios e empresas com profissionalismo e agilidade.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className={`bg-white rounded-2xl p-6 shadow-sm border transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${
                s.highlight ? 'border-blue-500 ring-1 ring-blue-200' : 'border-gray-100'
              }`}
            >
              {s.highlight && (
                <span className="inline-block bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                  Mais Pedido
                </span>
              )}
              <div className="bg-blue-50 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                {s.icon}
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">{s.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">{s.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {s.tags.map((tag) => (
                  <span key={tag} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-md">
                    {tag}
                  </span>
                ))}
              </div>
              <button
                onClick={scroll}
                className="text-blue-600 text-sm font-semibold hover:underline"
              >
                Agendar este serviço →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
