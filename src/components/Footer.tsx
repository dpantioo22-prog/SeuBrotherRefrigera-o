import React from 'react';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-black text-gray-500 py-8 text-center text-sm">
      <div className="flex items-center justify-center mb-2">
        <img src="/logo.png" alt="Seu Brother Refrigeração" className="h-16 w-auto" />
      </div>
      <p>&copy; {year} Seu Brother Refrigeração. Todos os direitos reservados.</p>
      <p className="mt-1 text-xs text-gray-600">Instalação e manutenção de ar-condicionado Split e ACJ</p>
    </footer>
  );
}
