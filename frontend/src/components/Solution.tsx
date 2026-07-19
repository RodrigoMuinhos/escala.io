import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  FileCheck,
  CalendarDays,
  MapPin,
  Star,
  Coins,
  LayoutDashboard,
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface SolutionNode {
  id: string;
  title: string;
  label: string;
  icon: any;
  color: string;
  description: string;
  benefit: string;
  angle: number; // For circular positioning in CSS degrees
}

export default function Solution() {
  const [activeNodeIndex, setActiveNodeIndex] = useState(0);

  const nodes: SolutionNode[] = [
    {
      id: 'encontrar',
      label: 'Encontrar',
      title: 'Triagem Inteligente de Diaristas',
      icon: Search,
      color: 'bg-emerald-500 text-white',
      description: 'Acesso instantâneo a uma base pré-qualificada de garçons, cumins, cozinheiros, auxiliares e barmans com histórico verificado.',
      benefit: 'Atendimento de vagas em menos de 15 minutos, mesmo para chamados de emergência.',
      angle: 0
    },
    {
      id: 'contratar',
      label: 'Contratar',
      title: 'Contratos e Termos Digitais',
      icon: FileCheck,
      color: 'bg-teal-600 text-white',
      description: 'Geração automática de termos de prestação de serviço individualizados assinados digitalmente antes de cada turno.',
      benefit: 'Segurança jurídica absoluta com controle automático de habitualidade (LGPD complacente).',
      angle: 60
    },
    {
      id: 'escalar',
      label: 'Escalar',
      title: 'Gestão Inteligente de Turnos',
      icon: CalendarDays,
      color: 'bg-brand-dark text-white',
      description: 'Crie e organize grades de escalas semanais ou mensais de diaristas em poucos cliques de forma visual e intuitiva.',
      benefit: 'Substituição automática instantânea em caso de desistências ou imprevistos.',
      angle: 120
    },
    {
      id: 'controlar',
      label: 'Controlar',
      title: 'Check-in e Check-out por Geolocalização',
      icon: MapPin,
      color: 'bg-cyan-600 text-white',
      description: 'Controle de ponto seguro por geolocalização. O profissional só consegue dar entrada quando estiver nas dependências do restaurante.',
      benefit: 'Precisão de 100% nas horas trabalhadas com relatórios integrados em tempo real.',
      angle: 180
    },
    {
      id: 'avaliar',
      label: 'Avaliar',
      title: 'Reputação e Feedback 360°',
      icon: Star,
      color: 'bg-amber-500 text-white',
      description: 'Sistema de avaliações bilaterais. Promova os melhores profissionais e filtre colaboradores com má reputação no mercado.',
      benefit: 'Profissionais motivados a entregar o melhor atendimento para manter notas altas.',
      angle: 240
    },
    {
      id: 'gerenciar',
      label: 'Gerenciar',
      title: 'Painel Geral & BI',
      icon: LayoutDashboard,
      color: 'bg-indigo-600 text-white',
      description: 'Relatórios gerenciais completos sobre despesas, assiduidade, média de diárias e dados de produtividade da equipe.',
      benefit: 'Visão unificada das despesas operacionais para tomada de decisão estratégica.',
      angle: 300
    }
  ];

  const activeNode = nodes[activeNodeIndex];

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden" id="solucao">
      {/* Visual background details */}
      <div className="absolute right-0 top-0 w-96 h-96 bg-brand-soft/30 rounded-full filter blur-3xl opacity-50 -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-light bg-brand-soft px-3 py-1 rounded-full border border-brand-light/10 inline-block">
            A Solução Escala.io
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 tracking-tight">
            Uma operação circular inteligente.
          </h2>
          <p className="text-slate-500 text-base">
            Substituímos a informalidade por uma plataforma SaaS robusta, automatizando as 6 etapas essenciais da gestão de diaristas extras.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Circular Infographic Interaction */}
          <div className="lg:col-span-6 flex justify-center items-center py-8">
            <div className="relative w-[340px] h-[340px] md:w-[420px] md:h-[420px] flex items-center justify-center rounded-full border border-slate-200/60 bg-white/40 backdrop-blur-sm shadow-inner">
              {/* Central Core: Escala Logo */}
              <div className="absolute w-24 h-24 md:w-32 md:h-32 rounded-full bg-brand-dark flex flex-col items-center justify-center shadow-xl z-20 border-4 border-white">
                <span className="text-white font-display font-extrabold text-xl md:text-2xl tracking-tighter">Escala</span>
                <span className="text-brand-accent text-xs font-bold font-mono">.io</span>
              </div>

              {/* Orbiting Nodes */}
              {nodes.map((node, index) => {
                const radius = window.innerWidth >= 768 ? 160 : 130; // Orbit radius
                const radian = (node.angle * Math.PI) / 180;
                const x = Math.round(radius * Math.cos(radian));
                const y = Math.round(radius * Math.sin(radian));

                const isActive = activeNodeIndex === index;

                return (
                  <button
                    key={node.id}
                    onClick={() => setActiveNodeIndex(index)}
                    onMouseEnter={() => setActiveNodeIndex(index)}
                    className="absolute flex flex-col items-center z-10 group"
                    style={{
                      transform: `translate(${x}px, ${y}px)`,
                      transition: 'all 0.3s ease-in-out'
                    }}
                    id={`solution-node-${node.id}`}
                  >
                    {/* Node Circle */}
                    <div
                      className={`w-11 h-11 md:w-14 md:h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${
                        isActive
                          ? `${node.color} scale-110 ring-4 ring-brand-light/20`
                          : 'bg-white hover:bg-slate-50 text-slate-600 border border-slate-250 hover:scale-105'
                      }`}
                    >
                      <node.icon className={`w-5 h-5 md:w-6 md:h-6 ${isActive ? 'text-white' : 'text-slate-600 group-hover:text-brand-dark'}`} />
                    </div>

                    {/* Node label under or above node */}
                    <span
                      className={`absolute -bottom-6 text-[10px] md:text-xs font-bold whitespace-nowrap px-2 py-0.5 rounded-full transition-colors ${
                        isActive
                          ? 'bg-brand-dark text-white'
                          : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200 group-hover:text-slate-800'
                      }`}
                    >
                      {node.label}
                    </span>
                  </button>
                );
              })}

              {/* Decorative circular connection lines */}
              <div className="absolute inset-8 rounded-full border border-dashed border-slate-200 pointer-events-none" />
              <div className="absolute inset-16 rounded-full border border-slate-100 pointer-events-none" />
            </div>
          </div>

          {/* Right Column: Explanatory Card */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40 relative"
              >
                {/* Floating pill indicator */}
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-dark mb-4 bg-brand-soft px-3 py-1 rounded-full border border-brand-light/10">
                  <Sparkles className="w-3.5 h-3.5 text-brand-light" />
                  <span>Módulo Inteligente Integrado</span>
                </div>

                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${activeNode.color} shadow-md`}>
                    <activeNode.icon className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-display font-bold text-slate-900 leading-tight">
                      {activeNode.title}
                    </h3>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mt-0.5">Etapa do Processo</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-slate-600 text-sm leading-relaxed md:text-base">
                    {activeNode.description}
                  </p>

                  <div className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-2xl flex items-start gap-3 mt-4">
                    <span className="text-emerald-600 font-bold text-xs shrink-0 bg-white shadow-sm px-2 py-1 rounded">Resultado</span>
                    <p className="text-slate-700 text-xs md:text-sm font-medium leading-relaxed">
                      {activeNode.benefit}
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-slate-400">0{activeNodeIndex + 1} / 06</span>
                  <button
                    onClick={() => setActiveNodeIndex((activeNodeIndex + 1) % nodes.length)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-dark hover:text-brand-light transition-colors group"
                    id="next-solution-btn"
                  >
                    Próxima Etapa
                    <ArrowRight className="w-4 h-4 text-brand-light group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
