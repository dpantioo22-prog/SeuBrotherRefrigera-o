import React from 'react';
import { Phone, Mail, MapPin, Instagram, Facebook, MessageCircle } from 'lucide-react';

const WHATSAPP_NUMBER = '5521988886692';

export default function Contact() {
  return (
    <section id="contato" className="py-20 bg-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4">
        <p className="text-center text-blue-400 font-semibold text-sm uppercase tracking-widest mb-2">Fale conosco</p>
        <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-3">Contato</h2>
        <p className="text-center text-gray-400 mb-12 max-w-xl mx-auto">
          Entre em contato pelo WhatsApp, telefone ou redes sociais. Estamos prontos para atender você!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 hover:bg-green-500 transition-colors rounded-2xl p-6 text-center group"
          >
            <MessageCircle size={32} className="mx-auto mb-3 group-hover:scale-110 transition-transform" />
            <p className="font-semibold text-lg">WhatsApp</p>
            <p className="text-green-200 text-sm mt-1">(21) 98888-6692</p>
            <p className="text-xs text-green-300 mt-2">Clique para conversar</p>
          </a>

          <div className="bg-gray-800 rounded-2xl p-6 text-center">
            <Phone size={32} className="mx-auto mb-3 text-blue-400" />
            <p className="font-semibold text-lg">Telefone</p>
            <p className="text-gray-300 text-sm mt-1">(21) 98888-6692</p>
            <p className="text-xs text-gray-500 mt-2">Seg–Sáb: 8h às 19h</p>
          </div>

          <div className="bg-gray-800 rounded-2xl p-6 text-center">
            <MapPin size={32} className="mx-auto mb-3 text-blue-400" />
            <p className="font-semibold text-lg">Atendimento</p>
            <p className="text-gray-300 text-sm mt-1">Rio de Janeiro – RJ</p>
            <p className="text-xs text-gray-500 mt-2">Zona Norte, Sul, Oeste e Baixada</p>
          </div>
        </div>

        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="h-px bg-gray-700 flex-1 max-w-xs" />
          <p className="text-gray-500 text-sm">Redes sociais</p>
          <div className="h-px bg-gray-700 flex-1 max-w-xs" />
        </div>

        <div className="flex justify-center gap-4">
          <a
            href="https://www.instagram.com/seubrotherrefrigera/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 transition-all rounded-xl px-5 py-3 text-sm font-semibold"
          >
            <Instagram size={18} />
            Instagram
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 transition-colors rounded-xl px-5 py-3 text-sm font-semibold"
          >
            <Facebook size={18} />
            Facebook
          </a>
        </div>

        <div className="mt-6 text-center">
          <a href={`mailto:contato@seubrother.com.br`} className="flex items-center justify-center gap-2 text-gray-400 hover:text-white transition-colors text-sm">
            <Mail size={14} />
            contato@seubrother.com.br
          </a>
        </div>
      </div>
    </section>
  );
}
