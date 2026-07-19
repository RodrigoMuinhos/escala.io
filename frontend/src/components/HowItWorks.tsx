import React from 'react';
import { motion } from 'motion/react';
import {
  UserPlus,
  FilePlus2,
  Bell,
  Send,
  UserCheck,
  CheckCircle2,
  CalendarCheck,
  LogOut,
  Coins,
  Star,
  ChevronRight
} from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      step: '01',
      title: 'Cadastro da Empresa',
      desc: 'Crie a conta do seu bar, restaurante ou buffet informando dados básicos e localizações.',
      icon: UserPlus,
      color: 'bg-slate-100 text-slate-700 border-slate-200'
    },
    {
      step: '02',
      title: 'Publicação da Vaga',
      desc: 'Defina a função, data, hora, uniforme e valor da diária em poucos segundos.',
      icon: FilePlus2,
      color: 'bg-emerald-50 text-emerald-600 border-emerald-100'
    },
    {
      step: '03',
      title: 'Alertas Instantâneos',
      desc: 'Nossa inteligência notifica apenas diaristas pré-qualificados compatíveis.',
      icon: Bell,
      color: 'bg-teal-50 text-teal-600 border-teal-100'
    },
    {
      step: '04',
      title: 'Candidaturas',
      desc: 'Profissionais interessados se candidatam pelo aplicativo em minutos.',
      icon: Send,
      color: 'bg-cyan-50 text-cyan-600 border-cyan-100'
    },
    {
      step: '05',
      title: 'Seleção Simples',
      desc: 'Veja currículo, avaliações e faltas passadas dos candidatos e selecione o melhor.',
      icon: UserCheck,
      color: 'bg-indigo-50 text-indigo-600 border-indigo-100'
    },
    {
      step: '06',
      title: 'Confirmação',
      desc: 'O profissional confirma a escala e assina digitalmente o termo de prestação.',
      icon: CheckCircle2,
      color: 'bg-amber-50 text-amber-600 border-amber-100'
    },
    {
      step: '07',
      title: 'Check-in (GPS)',
      desc: 'Ao chegar, o profissional faz check-in eletrônico autenticado por localização.',
      icon: CalendarCheck,
      color: 'bg-blue-50 text-blue-600 border-blue-100'
    },
    {
      step: '08',
      title: 'Check-out',
      desc: 'Ao término do expediente, o profissional finaliza o turno registrando as horas.',
      icon: LogOut,
      color: 'bg-rose-50 text-rose-600 border-rose-100'
    },
    {
      step: '09',
      title: 'Avaliação',
      desc: 'Avalie o desempenho do profissional e seja avaliado para otimizar futuras escalas.',
      icon: Star,
      color: 'bg-yellow-500 text-white border-yellow-400'
    }
  ];

  return (
    <section className="py-24 bg-white border-b border-slate-100" id="como-funciona">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-light bg-brand-soft px-3 py-1 rounded-full border border-brand-light/10">
              Fluxo Completo
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 tracking-tight">
              Como funciona na prática.
            </h2>
            <p className="text-slate-500 text-base max-w-xl">
              Do cadastro inicial ao encerramento e liquidação da diária: uma jornada 100% digital, sem burocracias e sem atritos operacionais.
            </p>
          </div>
        </div>

        {/* Horizontal scroll timeline on desktop / Vertical on mobile */}
        <div className="relative overflow-x-auto pb-8 pt-4 hide-scrollbar -mx-6 px-6 lg:mx-0 lg:px-0">
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-4 min-w-max lg:min-w-0 lg:grid lg:grid-cols-5 xl:grid-cols-9">
            {steps.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="w-full max-w-[260px] lg:max-w-none bg-slate-50 rounded-2xl p-5 border border-slate-100 relative group hover:border-slate-300 hover:bg-white hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                {/* Connection arrows on desktop */}
                {idx < steps.length - 1 && (
                  <div className="hidden xl:block absolute top-[36px] -right-[12px] translate-x-1/2 z-10 text-slate-300 group-hover:text-brand-light transition-colors">
                    <ChevronRight className="w-5 h-5" />
                  </div>
                )}

                <div>
                  <div className="flex justify-between items-center mb-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${item.color} shadow-sm shrink-0`}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-400 group-hover:text-brand-light">
                      Passo {item.step}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-950 mb-1.5 group-hover:text-brand-dark transition-colors truncate">
                    {item.title}
                  </h3>
                  <p className="text-slate-500 text-[11px] leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[9px] text-slate-400">
                  <span className="font-semibold text-brand-dark bg-brand-soft/50 px-1.5 py-0.5 rounded">
                    Etapa {idx + 1}
                  </span>
                  <span>100% Digital</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Scroll Helper Note */}
        <div className="mt-4 text-center lg:hidden">
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 font-medium">
            ← Arraste para o lado para ver o fluxo completo →
          </span>
        </div>
      </div>
    </section>
  );
}
