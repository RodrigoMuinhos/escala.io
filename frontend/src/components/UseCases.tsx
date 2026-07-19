import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  UtensilsCrossed,
  Flame,
  Wine,
  Cake,
  Hotel,
  PartyPopper,
  ChefHat,
  DoorClosed,
  ArrowRight,
  Sparkles,
  Check
} from 'lucide-react';
import { UseCaseItem } from '../types';

export default function UseCases() {
  const [selectedCaseId, setSelectedCaseId] = useState('restaurantes');

  const cases: UseCaseItem[] = [
    {
      id: 'restaurantes',
      title: 'Restaurantes & Redes',
      icon: 'UtensilsCrossed',
      description: 'Gestão ágil de picos de movimento em almoços, jantares de fim de semana e feriados nacionais.',
      benefits: [
        'Garçons extras qualificados que já conhecem os principais sistemas de comandas.',
        'Substituição automática rápida em caso de faltas imprevistas no início do turno.',
        'Total conformidade trabalhista com contratos eletrônicos por diária.'
      ]
    },
    {
      id: 'hamburguerias',
      title: 'Hamburguerias & Lanchonetes',
      icon: 'Flame',
      description: 'Padrão acelerado e atendimento de alto volume em deliveries de alta demanda.',
      benefits: [
        'Chapeiros e montadores acostumados com cozinhas de alto fluxo de pedidos.',
        'Equipe extra para suprir os picos de pedidos do fim de semana sem onerar a folha fixa.',
        'Ativação de plantonistas extras em menos de 20 minutos.'
      ]
    },
    {
      id: 'bares',
      title: 'Bares & Pubs',
      icon: 'Wine',
      description: 'Suporte especializado para balcão, coquetelaria fina e salão de alto giro noturno.',
      benefits: [
        'Bartenders e barmans especialistas em drinks clássicos e autorais com portfólio real.',
        'Cumins e auxiliares de bar focados na rapidez de recolha e limpeza das mesas.',
        'Organização de escalas flexíveis para noites de eventos especiais ou shows ao vivo.'
      ]
    },
    {
      id: 'buffets',
      title: 'Buffets & Casamentos',
      icon: 'Cake',
      description: 'Equipes temporárias completas para festas de gala, jantares temáticos e coquetéis sofisticados.',
      benefits: [
        'Acesso em lote a dezenas de garçons alinhados com regras rígidas de etiqueta social.',
        'Auxiliares de copa treinados para montagem e desmontagem rápida de salões de festa.',
        'Termos eletrônicos coletivos resguardando a organizadora contra passivos trabalhistas.'
      ]
    },
    {
      id: 'hoteis',
      title: 'Hotéis & Pousadas',
      icon: 'Hotel',
      description: 'Atendimento às flutuações de ocupação sazonais e reforço de equipe em feriados.',
      benefits: [
        'Profissionais de limpeza de quartos e camareiras experientes com avaliações reais.',
        'Reforço temporário para café da manhã corporativo ou eventos internos.',
        'Integração facilitada para contratação por lote semanal ou quinzenal.'
      ]
    },
    {
      id: 'eventos',
      title: 'Empresas de Eventos',
      icon: 'PartyPopper',
      description: 'Dimensionamento dinâmico de staff para shows, feiras corporativas, festivais e convenções.',
      benefits: [
        'Credenciadores, barmans e equipe de apoio unificados em um único termo operacional.',
        'Visualização visual e painel unificado para monitorar a presença de até 200 diaristas por dia.',
        'Controle financeiro preciso com faturamento centralizado por lote de diárias.'
      ]
    },
    {
      id: 'cozinhas',
      title: 'Cozinhas Industriais',
      icon: 'ChefHat',
      description: 'Substituição rápida de cozinheiros de produção e ajudantes gerais para manutenção de metas.',
      benefits: [
        'Auxiliares de cozinha que possuem laudos higiênico-sanitários e exames em dia.',
        'Suporte de última hora para contratos corporativos de grande porte.',
        'Monitoramento de assiduidade por geolocalização e relatórios de turnos eficientes.'
      ]
    },
    {
      id: 'dark',
      title: 'Dark Kitchens & Delivery',
      icon: 'DoorClosed',
      description: 'Otimização máxima de espaço físico e fomento exclusivo da equipe produtiva.',
      benefits: [
        'Profissionais especialistas em montagem rápida de embalagens higienizadas.',
        'Controle de turnos sob demanda baseado estritamente na previsão de pedidos.',
        'Zero despesas com benefícios CLT fixos para períodos de baixo movimento comercial.'
      ]
    }
  ];

  // Helper map to match string keys to lucide components
  const iconMap: { [key: string]: any } = {
    UtensilsCrossed,
    Flame,
    Wine,
    Cake,
    Hotel,
    PartyPopper,
    ChefHat,
    DoorClosed
  };

  const selectedCase = cases.find((c) => c.id === selectedCaseId) || cases[0];
  const ActiveIcon = iconMap[selectedCase.icon] || UtensilsCrossed;

  return (
    <section className="py-24 bg-white" id="casos-de-uso">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-light bg-brand-soft px-3 py-1 rounded-full border border-brand-light/10 inline-block">
            Segmentos Atendidos
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 tracking-tight">
            Adequado para todos os formatos de negócio.
          </h2>
          <p className="text-slate-500 text-base">
            Seja você um pequeno bistrô local ou uma rede nacional de hotéis, a Escala.io tem soluções moldadas sob medida para suas dores operacionais.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: List of cases tabs */}
          <div className="lg:col-span-4 space-y-2.5">
            {cases.map((item) => {
              const IconComp = iconMap[item.icon] || UtensilsCrossed;
              const isSelected = selectedCaseId === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedCaseId(item.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-center gap-4 ${
                    isSelected
                      ? 'border-brand-dark/15 bg-brand-dark text-white shadow-lg shadow-brand-dark/10 translate-x-1'
                      : 'border-slate-100 bg-slate-50 text-slate-700 hover:border-slate-200 hover:bg-white'
                  }`}
                  id={`use-case-tab-${item.id}`}
                >
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${
                    isSelected ? 'bg-brand-light text-slate-900' : 'bg-white text-brand-dark border border-slate-150'
                  }`}>
                    <IconComp className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-sm tracking-tight flex-1">{item.title}</span>
                  <ArrowRight className={`w-4 h-4 transition-transform ${isSelected ? 'translate-x-1 text-brand-accent' : 'text-slate-400 group-hover:translate-x-0.5'}`} />
                </button>
              );
            })}
          </div>

          {/* Right Column: Detailed use case presentation card */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCase.id}
                initial={{ opacity: 0, scale: 0.98, x: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.98, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-slate-50 p-8 md:p-10 rounded-3xl border border-slate-200/60 shadow-xl shadow-slate-100/50 space-y-6 relative overflow-hidden"
              >
                {/* Background decorative item */}
                <div className="absolute right-0 bottom-0 w-64 h-64 bg-brand-soft/50 rounded-full filter blur-3xl opacity-60 -z-10" />

                <div className="flex items-center gap-4 pb-6 border-b border-slate-200/60">
                  <div className="w-12 h-12 rounded-2xl bg-brand-dark text-brand-accent flex items-center justify-center shadow-lg">
                    <ActiveIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] bg-brand-soft text-brand-dark px-2.5 py-0.5 rounded font-bold uppercase tracking-wider">Benefícios Dedicados</span>
                    <h3 className="text-xl md:text-2xl font-display font-extrabold text-slate-900 mt-1">
                      {selectedCase.title}
                    </h3>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-slate-600 text-sm md:text-base font-medium">
                    {selectedCase.description}
                  </p>

                  <div className="space-y-3 pt-2">
                    {selectedCase.benefits.map((benefit, index) => (
                      <div key={index} className="flex gap-3 items-start">
                        <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5 font-bold" />
                        </div>
                        <p className="text-slate-700 text-xs md:text-sm leading-relaxed">
                          {benefit}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-slate-150 flex items-start gap-3 mt-6">
                  <div className="w-8 h-8 rounded-full bg-brand-soft text-brand-dark flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4 text-brand-light" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-slate-900">Por que escolher este segmento na Escala.io?</p>
                    <p className="text-[11px] text-slate-500 leading-normal">
                      Adaptamos nossos termos digitais e contratos para as particularidades da convenção coletiva do {selectedCase.title.toLowerCase()}, dando 100% de blindagem jurídica à sua empresa.
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
