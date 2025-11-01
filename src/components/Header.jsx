import React from 'react';
import { motion } from 'framer-motion';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const Header = () => {
  const { toast } = useToast();

  const handleMenuClick = () => {
    toast({
      title: "🚧 Menu em desenvolvimento",
      description: "Esta funcionalidade estará disponível em breve!",
    });
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200"
    >
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">OS</span>
          </div>
          <span className="text-xl font-bold text-slate-900">Ordem Simples</span>
        </div>

        <div className="hidden md:flex items-center space-x-8">
          <button
            onClick={() => scrollToSection('features')}
            className="text-slate-600 hover:text-blue-600 transition-colors font-medium"
          >
            Recursos
          </button>
          <button
            onClick={() => scrollToSection('pricing')}
            className="text-slate-600 hover:text-blue-600 transition-colors font-medium"
          >
            Preços
          </button>
          <Button onClick={() => scrollToSection('pricing')} className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
            Começar Agora
          </Button>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={handleMenuClick}
        >
          <Menu className="h-6 w-6" />
        </Button>
      </nav>
    </motion.header>
  );
};

export default Header;