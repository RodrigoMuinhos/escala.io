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
    { title: 'Cadastro Rápido', icon: UserPlus, desc: 'Onboarding 100% digital de empresas e diaristas com validação instantânea.' },
    { title: 'Escalas Inteligentes', icon: CalendarDays, desc: 'Distribuição dinâmica de turnos evitando conflito de horários e furos.' },
    { title: 'Gestão de Vagas', icon: Briefcase, desc: 'Publicação rápida de escalas especificando uniformes, horários e funções.' },
    { title: 'Contratações em Lote', icon: UserCheck, desc: 'Aprovação de múltiplos diaristas qualificados para um mesmo turno em segundos.' },
    { title: 'Filtros Avançados', icon: Workflow, desc: 'Busque diaristas por proximidade, nota, função ou tempo de experiência.' },
    { title: 'Avaliações de Turno', icon: Star, desc: 'Feedbacks bilaterais garantindo a melhoria constante do padrão de salão.' },
    { title: 'Documentos Digitais', icon: FileCheck, desc: 'Contratos, recibos, termos de prestação e declarações assinados em nuvem.' },
    { title: 'Ranking de Profissionais', icon: TrendingUp, desc: 'Leaderboard local promovendo destaque aos diaristas mais bem avaliados.' },
    { title: 'Chat Integrado', icon: MessageSquare, desc: 'Mensageria segura entre gerentes e diaristas alocados, sem misturar com WhatsApp pessoal.' },
    { title: 'Notificações Push', icon: BellRing, desc: 'Disparos instantâneos de novos turnos disponíveis e confirmações de presença.' },
    { title: 'Check-in por Mapa', icon: Map, desc: 'Validação eletrônica de presença por GPS, medindo tempo exato trabalhado.' },
    { title: 'Relatórios Operacionais', icon: BarChart4, desc: 'Painéis completos de assiduidade, média de diárias e dados de produtividade.' },
    { title: 'Dashboard BI', icon: LayoutDashboard, desc: 'Visão unificada das despesas operacionais para tomada de decisão estratégica.' },
    { title: 'Controle de Custos', icon: Wallet, desc: 'Previsibilidade total de despesas estimadas por escala e por unidade.' },
    { title: 'Integrações robustas', icon: Cpu, desc: 'Conexão nativa com sistemas ERP de restaurantes, WhatsApp corporativo e calendários.' },
    { title: 'Automações Inteligentes', icon: Workflow, desc: 'Fluxos automáticos de convocações e regras de substituição em caso de imprevisto.' }
  ];

  return (
    <section className="py-24 bg-white" id="funcionalidades">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-light bg-brand-soft px-3 py-1 rounded-full border border-brand-light/10 inline-block">
            Módulos Robustos
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 tracking-tight">
            Tecnologia de ponta a ponta.
          </h2>
          <p className="text-slate-500 text-base">
            O ecossistema completo de soluções da Escala.io foi planejado para digitalizar 100% da sua gestão operacional.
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
