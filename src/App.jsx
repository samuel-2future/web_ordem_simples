import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Pricing from '@/components/Pricing';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/components/ui/use-toast';

function App() {
  const { toast } = useToast();

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);

    if (query.get('success')) {
      toast({
        title: "Assinatura realizada com sucesso!",
        description: "Bem-vindo ao Ordem Simples! Você já pode usar todos os recursos.",
      });
    }

    if (query.get('canceled')) {
      toast({
        variant: "destructive",
        title: "Assinatura cancelada.",
        description: "Você pode tentar novamente a qualquer momento.",
      });
    }
  }, [toast]);
  
  return (
    <>
      <Helmet>
        <title>Ordem Simples - Organize seu negócio de forma simples e eficiente</title>
        <meta name="description" content="Ordem Simples é a solução perfeita para gerenciar pedidos, clientes e vendas do seu negócio. Comece agora por apenas R$ 50/mês." />
      </Helmet>
      <div className="min-h-screen">
        <Header />
        <Hero />
        <Features />
        <Pricing />
        <CTA />
        <Footer />
        <Toaster />
      </div>
    </>
  );
}

export default App;