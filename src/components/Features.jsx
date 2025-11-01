import React from 'react';
import { motion } from 'framer-motion';
import { Package, Users, BarChart3, Clock, Shield, Zap } from 'lucide-react';

const features = [
  {
    icon: Package,
    title: 'Gestão de Pedidos',
    description: 'Controle completo de todos os seus pedidos em tempo real',
  },
  {
    icon: Users,
    title: 'Cadastro de Clientes',
    description: 'Mantenha todos os dados dos seus clientes organizados',
  },
  {
    icon: BarChart3,
    title: 'Relatórios Detalhados',
    description: 'Acompanhe o desempenho do seu negócio com gráficos',
  },
  {
    icon: Clock,
    title: 'Histórico Completo',
    description: 'Acesse todo o histórico de transações e pedidos',
  },
  {
    icon: Shield,
    title: 'Segurança Total',
    description: 'Seus dados protegidos com criptografia de ponta',
  },
  {
    icon: Zap,
    title: 'Rápido e Eficiente',
    description: 'Interface intuitiva que acelera seu trabalho',
  },
];

const Features = () => {
  return (
    <section id="features" className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Tudo que você precisa em{' '}
            <span className="text-gradient">um só lugar</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Recursos poderosos para simplificar a gestão do seu negócio
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="p-6 rounded-xl bg-gradient-to-br from-slate-50 to-blue-50 border border-slate-200 hover:border-blue-300 transition-all"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-slate-900">{feature.title}</h3>
              <p className="text-slate-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;