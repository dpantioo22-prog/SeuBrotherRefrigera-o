import React from 'react';
import { MessageCircle, Instagram } from 'lucide-react';

const WHATSAPP_NUMBER = '5521988886692';
const INSTAGRAM_URL = 'https://www.instagram.com/seubrotherrefrigera/';

export default function WhatsAppButton() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-center gap-3">
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-gradient-to-br from-purple-600 to-pink-500 hover:from-purple-500 hover:to-pink-400 text-white rounded-full w-12 h-12 flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-200"
        aria-label="Instagram"
      >
        <Instagram size={22} />
      </a>
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Olá! Gostaria de mais informações sobre os serviços de refrigeração.')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="relative bg-green-500 hover:bg-green-400 text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg hover:shadow-green-500/40 hover:scale-110 transition-all duration-200"
        aria-label="Falar no WhatsApp"
      >
        <MessageCircle size={28} />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-pulse" />
      </a>
    </div>
  );
}
