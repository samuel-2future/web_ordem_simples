import React from 'react';
import { Mail, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">OS</span>
              </div>
              <span className="text-xl font-bold">Ordem Simples</span>
            </div>
            <p className="text-slate-400">
              Simplifique a gestão do seu negócio com nossa plataforma completa e intuitiva.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Links Rápidos</h3>
            <div className="space-y-2">
              <p className="text-slate-400 hover:text-white transition-colors cursor-pointer">Recursos</p>
              <p className="text-slate-400 hover:text-white transition-colors cursor-pointer">Preços</p>
              <p className="text-slate-400 hover:text-white transition-colors cursor-pointer">Suporte</p>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Contato</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-slate-400">
                <Mail className="h-5 w-5" />
                <span>contato@ordemsimples.com</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-400">
                <Phone className="h-5 w-5" />
                <span>(11) 9999-9999</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
          <p>&copy; 2025 Ordem Simples. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;