import React from 'react';
import { motion } from 'motion/react';
import {
  UserPlus,
  CalendarDays,
  Briefcase,
  UserCheck,
  Coins,
  Star,
  FileCheck,
  TrendingUp,
  MessageSquare,
  BellRing,
  Map,
  BarChart4,
  LayoutDashboard,
  Wallet,
  Cpu,
  Workflow
} from 'lucide-react';

export default function Features() {
  const list = [
    { title: 'Cadastro de profissionais', icon: UserPlus, desc: 'Mantenha dados, funções, disponibilidade e histórico organizados em um só perfil.' },
    { title: 'Agenda de escalas', icon: CalendarDays, desc: 'Visualize turnos abertos, candidatos, confirmações e status de cada profissional.' },
    { title: 'Gestão de Vagas', icon: Briefcase, desc: 'Publicação rápida de escalas especificando uniformes, horários e funções.' },
    { title: 'Seleção em lote', icon: UserCheck, desc: 'Confirme vários profissionais para o mesmo turno sem repetir tarefas manuais.' },
    { title: 'Filtros de candidatos', icon: Workflow, desc: 'Compare profissionais por função, proximidade, experiência, nota e histórico.' },
    { title: 'Avaliações de Turno', icon: Star, desc: 'Feedbacks bilaterais garantindo a melhoria constante do padrão de salão.' },
    { title: 'Documentos Digitais', icon: FileCheck, desc: 'Contratos, recibos, termos de prestação e declarações assinados em nuvem.' },
    { title: 'Check-in e check-out', icon: Map, desc: 'Registre chegada e saída com data, horário e localização para conferir o turno.' },
    { title: 'Controle de custos', icon: Wallet, desc: 'Acompanhe valores previstos, horas realizadas e pagamentos por unidade.' },
  ];

  return (
    <section className="py-24 bg-white" id="funcionalidades">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-light bg-brand-soft px-3 py-1 rounded-full border border-brand-light/10 inline-block">
            O essencial para a operação
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 tracking-tight">
            Da vaga ao pagamento, sem perder o controle.
          </h2>
          <p className="text-slate-500 text-base">
            Recursos práticos para reduzir tarefas manuais e dar visibilidade ao gestor em cada etapa do turno.
          </p>
        </div>

        {/* 4x4 Grid of features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {list.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="p-6 bg-slate-50 border border-slate-100 rounded-2xl smooth-hover hover:border-brand-dark/15 hover:bg-white hover:shadow-lg hover:-translate-y-0.5"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-dark text-white flex items-center justify-center shadow-sm mb-4">
                <item.icon className="w-5 h-5 text-brand-accent" />
              </div>
              <h3 className="text-sm font-bold text-slate-950 mb-2">{item.title}</h3>
              <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
