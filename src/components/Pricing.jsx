import React from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { loadStripe } from '@stripe/stripe-js';
import { useToast } from '@/components/ui/use-toast';

const stripePromise = loadStripe('pk_test_51O9hVoK1yT5P2v2e4pT8J2Z9C7b1t0e9G3h9S4f3G2w1J2v3s4t5h6i7j8k9l0m1n2o3p4q5r6s7t8u');
const priceId = 'price_1O9hVoK1yT5P2v2e4pT8J2Z9';

const features = [
  'Pedidos ilimitados',
  'Cadastro ilimitado de clientes',
  'Relatórios completos',
  'Suporte prioritário',
  'Atualizações gratuitas',
  'Backup automático',
];

const Pricing = () => {
  const { toast } = useToast();

  const handleSubscribe = async () => {
    try {
      const stripe = await stripePromise;
      const { error } = await stripe.redirectToCheckout({
        lineItems: [{ price: priceId, quantity: 1 }],
        mode: 'subscription',
        successUrl: `${window.location.origin}/?success=true`,
        cancelUrl: `${window.location.origin}/?canceled=true`,
      });

      if (error) {
        console.error('Stripe error:', error);
        toast({
          variant: "destructive",
          title: "Erro no Checkout",
          description: error.message,
        });
      }
    } catch (error) {
      console.error('Stripe initialization error:', error);
      toast({
        variant: "destructive",
        title: "Erro ao iniciar o pagamento",
        description: "Houve um problema ao conectar com o Stripe. Tente novamente.",
      });
    }
  };

  return (
    <section id="pricing" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Plano simples,{' '}
            <span className="text-gradient">preço justo</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Comece agora e transforme a gestão do seu negócio
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-lg mx-auto"
        >
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-25"></div>
            <div className="relative bg-white rounded-2xl p-8 border-2 border-blue-200">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">Plano Mensal</h3>
                  <p className="text-slate-600">Acesso completo a todos os recursos</p>
                </div>
                <div className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center space-x-1">
                  <Sparkles className="h-4 w-4" />
                  <span>Popular</span>
                </div>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline">
                  <span className="text-5xl font-bold text-slate-900">R$ 50</span>
                  <span className="text-slate-600 ml-2">/mês</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center space-x-3"
                  >
                    <div className="flex-shrink-0 w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                      <Check className="h-3 w-3 text-green-600" />
                    </div>
                    <span className="text-slate-700">{feature}</span>
                  </motion.div>
                ))}
              </div>

              <Button
                onClick={handleSubscribe}
                size="lg"
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-lg"
              >
                Assinar Agora
              </Button>

              <p className="text-center text-sm text-slate-500 mt-4">
                Cancele quando quiser, sem compromisso
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;