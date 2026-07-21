import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ShieldCheck, Star, Users, CheckCircle, TrendingUp, DollarSign, ArrowRight, Sparkles, Zap, MapPin, Laptop, Smartphone } from 'lucide-react';

interface HeroProps {
  onOpenDemo: () => void;
  onOpenSimulator: () => void;
  onOpenProfessionalSimulator: () => void;
}

export default function Hero({ onOpenDemo, onOpenSimulator, onOpenProfessionalSimulator }: HeroProps) {
  // Floating animation settings
  const floatTransition = (delay: number) => ({
    y: {
      duration: 3,
      repeat: Infinity,
      repeatType: "reverse" as const,
      ease: "easeInOut",
      delay,
    },
    opacity: {
      duration: 0.5,
    }
  });

  return (
    <section className="relative pt-28 pb-16 md:pt-32 md:pb-20 xl:pt-28 xl:pb-20 min-h-[min(900px,100vh)] flex items-center overflow-hidden bg-radial-gradient from-white to-slate-50" id="hero">
      {/* Decorative background grid and blurs */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-70" />
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-brand-soft rounded-full filter blur-3xl opacity-60 -z-10" />

      <div className="w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-12 items-center">
        {/* Left Side: Copywriting */}
        <div className="lg:col-span-6 xl:col-span-6 space-y-6 z-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-soft border border-brand-light/20 text-brand-dark text-xs font-semibold"
          >
            <Sparkles className="w-3.5 h-3.5 text-brand-light animate-pulse" />
            <span>Gestão de equipes extras para estabelecimentos</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl xl:text-[3.35rem] 2xl:text-6xl font-display font-bold text-slate-900 leading-[1.08] tracking-tight max-w-2xl"
          >
            Encontre e gerencie <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-dark to-brand-light">freelancers para diferentes funções, setores e demandas</span> da sua operação.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-600 text-base xl:text-[1.05rem] leading-relaxed max-w-2xl space-y-2.5"
          >
            <p>
              A Escala.io ajuda restaurantes a encontrar, contratar e organizar profissionais freelancers de forma simples e rápida.
            </p>
            <p>
              Publique as vagas disponíveis, acompanhe quem se candidatou, confirme os profissionais escalados e controle horários, presença e pagamentos em um só lugar.
            </p>
            <p className="font-semibold text-slate-800">
              Menos tempo procurando funcionários de última hora, menos faltas na equipe e mais controle sobre a operação do restaurante.
            </p>
          </motion.div>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col gap-3 max-w-2xl"
          >
            <button
              onClick={onOpenDemo}
              className="w-full px-8 py-4 bg-brand-dark hover:bg-brand-dark-soft text-white font-semibold rounded-2xl shadow-xl shadow-brand-dark/15 hover:shadow-brand-dark/25 hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              id="hero-primary-cta"
            >
              Ver a Escala.io em ação
              <ArrowRight className="w-4 h-4 text-brand-accent" />
            </button>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={onOpenSimulator}
                className="px-6 py-3.5 bg-white hover:bg-slate-50 text-slate-850 font-bold border-2 border-brand-dark/10 hover:border-brand-dark rounded-2xl shadow-xs hover:shadow-md transition-all duration-200 flex items-center justify-center gap-2 text-xs md:text-sm cursor-pointer"
                id="hero-secondary-cta"
              >
                <Laptop className="w-4 h-4 text-brand-light shrink-0" />
                Simulador Escala Gestão
              </button>
              
              <button
                onClick={onOpenProfessionalSimulator}
                className="px-6 py-3.5 bg-white hover:bg-brand-soft text-brand-dark font-bold border-2 border-brand-light/15 hover:border-brand-light rounded-2xl shadow-xs hover:shadow-md transition-all duration-200 flex items-center justify-center gap-2 text-xs md:text-sm cursor-pointer"
                id="hero-tertiary-cta"
              >
                <Smartphone className="w-4 h-4 text-brand-light shrink-0 animate-pulse-subtle" />
                Simulador Escala Mobile
              </button>
            </div>
          </motion.div>

          {/* Outcomes the restaurant can verify in its own operation */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="pt-5 border-t border-slate-100 grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            <div>
              <div className="text-base font-display font-bold text-slate-900">Publicar</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">Vagas e turnos</div>
            </div>
            <div>
              <div className="text-base font-display font-bold text-slate-900">Selecionar</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">Com histórico e nota</div>
            </div>
            <div>
              <div className="text-base font-display font-bold text-slate-900">Acompanhar</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">Confirmação e presença</div>
            </div>
            <div>
              <div className="text-base font-display font-bold text-slate-900 flex items-center gap-1">
                Controlar
                <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />
              </div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">Horas e pagamentos</div>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Interactive Laptop & Mobile Device Showcase */}
        <div className="lg:col-span-6 xl:col-span-6 relative flex justify-center items-center h-[500px] lg:h-[540px] xl:h-[560px] w-full" id="hero-mockups-container">
          {/* Base Blur Accent */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] bg-brand-light/10 rounded-full filter blur-2xl opacity-70 -z-10" />

          {/* 1. Laptop Frame (Notebook with Dashboard) */}
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="absolute top-8 left-4 md:left-12 lg:left-8 w-[84%] max-w-[500px] aspect-[16/10] bg-slate-900 rounded-2xl p-2.5 shadow-2xl border border-slate-850"
          >
            {/* Inner Dashboard Screen */}
            <div className="w-full h-full bg-white rounded-xl overflow-hidden flex flex-col border border-slate-200">
              {/* Fake Browser Bar */}
              <div className="bg-slate-50 border-b border-slate-100 px-4 py-2 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                </div>
                <div className="bg-slate-150 text-[10px] text-slate-400 py-0.5 px-6 rounded bg-slate-200/50 max-w-[150px] truncate">
                  app.escala.io/dashboard
                </div>
                <div className="w-4" />
              </div>

              {/* Dashboard Content */}
              <div className="flex-1 bg-slate-50 p-3 overflow-hidden flex flex-col space-y-2">
                {/* Upper stats bar */}
                <div className="grid grid-cols-3 gap-1.5">
                  <div className="bg-white p-2 rounded-lg border border-slate-100 flex flex-col">
                    <span className="text-[8px] text-slate-500 font-medium">Faturamento</span>
                    <span className="text-xs font-bold text-slate-900">R$ 48,2k</span>
                    <span className="text-[7px] text-emerald-500 font-medium">+12% este mês</span>
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-slate-100 flex flex-col">
                    <span className="text-[8px] text-slate-500 font-medium">Vagas Ativas</span>
                    <span className="text-xs font-bold text-slate-900">14 Vagas</span>
                    <span className="text-[7px] text-brand-dark font-medium">92% preenchidas</span>
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-slate-100 flex flex-col bg-brand-dark text-white">
                    <span className="text-[8px] text-brand-accent font-medium">Profissionais Confirmados</span>
                    <span className="text-xs font-bold">28 Ativos</span>
                    <span className="text-[7px] text-brand-soft/80">Hoje, 18 de Jul</span>
                  </div>
                </div>

                {/* Simulated Chart & Mini List */}
                <div className="flex-1 grid grid-cols-12 gap-2 min-h-0">
                  <div className="col-span-8 bg-white p-2.5 rounded-lg border border-slate-100 flex flex-col justify-between">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[9px] font-bold text-slate-900">Escalas preenchidas</span>
                      <span className="text-[7px] text-slate-400 font-semibold uppercase">Julho 2026</span>
                    </div>
                    {/* Visualizing Chart bars */}
                    <div className="flex items-end justify-between h-[48px] px-1 pt-1">
                      {[30, 45, 25, 60, 50, 75, 90, 65, 80, 95].map((val, idx) => (
                        <div key={idx} className="w-[7%] bg-slate-100 rounded-t-sm flex flex-col justify-end h-full">
                          <div
                            className="bg-brand-dark rounded-t-sm transition-all duration-500"
                            style={{ height: `${val}%` }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="col-span-4 bg-white p-2 rounded-lg border border-slate-100 flex flex-col space-y-1.5 overflow-hidden">
                    <span className="text-[8px] font-bold text-slate-900">Últimas Escalas</span>
                    <div className="space-y-1 overflow-hidden">
                      <div className="bg-brand-soft p-1 rounded text-[7px] flex justify-between items-center">
                        <span className="font-semibold text-brand-dark truncate">Marcos (Garçom)</span>
                        <span className="text-brand-light font-bold shrink-0">14h</span>
                      </div>
                      <div className="bg-slate-100 p-1 rounded text-[7px] flex justify-between items-center">
                        <span className="font-semibold text-slate-700 truncate">Ana (Cozinha)</span>
                        <span className="text-emerald-500 font-bold shrink-0">Confirmada</span>
                      </div>
                      <div className="bg-slate-100 p-1 rounded text-[7px] flex justify-between items-center">
                        <span className="font-semibold text-slate-700 truncate">Luis (Barman)</span>
                        <span className="text-slate-400 font-bold shrink-0">Pendente</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 2. Overlapping iPhone Frame (Mobile App) */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="absolute -bottom-10 right-2 md:right-6 lg:-right-8 w-[52%] max-w-[240px] aspect-[9/18.5] bg-slate-950 rounded-[40px] p-2.5 shadow-2xl border-[5px] border-slate-850 hover:scale-105 transition-transform duration-300 z-10"
          >
            {/* Screen Inner */}
            <div className="w-full h-full bg-slate-900 rounded-[32px] overflow-hidden flex flex-col border border-slate-800 relative">
              {/* Dynamic Island Notch */}
              <div className="absolute top-1 left-1/2 -translate-x-1/2 w-16 h-3.5 bg-black rounded-full z-20 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-slate-900 absolute left-2" />
              </div>

              {/* Mobile Header */}
              <div className="bg-brand-dark pt-5 pb-3 px-3 text-white flex flex-col space-y-1">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1">
                    <div className="w-5 h-5 rounded-full bg-brand-light/20 flex items-center justify-center">
                      <span className="text-[8px] font-bold text-brand-accent">RM</span>
                    </div>
                    <span className="text-[9px] font-medium text-slate-200">Olá, Rodrigo</span>
                  </div>
                  <span className="text-[8px] text-brand-accent font-semibold flex items-center gap-0.5">
                    ★ 5.0 <span className="text-white">(42 d.)</span>
                  </span>
                </div>
                <div className="pt-1.5 flex justify-between items-baseline">
                  <span className="text-[8px] text-slate-300">Carteira disponível</span>
                  <span className="text-[11px] font-bold text-brand-accent">R$ 1.480,00</span>
                </div>
              </div>

              {/* Mobile Feed Body */}
              <div className="flex-1 p-2 space-y-1.5 overflow-hidden bg-slate-900 text-slate-200 flex flex-col">
                <div className="flex justify-between items-center">
                  <span className="text-[8px] font-bold text-slate-300">Vagas Recomendadas</span>
                  <span className="text-[7px] text-brand-light font-medium">Ver todas</span>
                </div>

                {/* Job Card 1 */}
                <div className="bg-slate-800 p-1.5 rounded-lg border border-slate-700/60 flex flex-col space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-[8px] font-bold text-white truncate">Garçom Freelancer</span>
                    <span className="text-[8px] font-bold text-emerald-400">R$ 180</span>
                  </div>
                  <span className="text-[7px] text-slate-400">Coco Bambu Shopping</span>
                  <div className="flex justify-between items-center pt-0.5 border-t border-slate-700">
                    <span className="text-[6px] text-slate-400 flex items-center gap-0.5">
                      <MapPin className="w-1.5 h-1.5 text-brand-light shrink-0" /> Moema, SP
                    </span>
                    <button className="bg-brand-light hover:bg-brand-accent text-slate-900 font-bold px-2 py-0.5 rounded-[4px] text-[6px]">
                      Candidatar
                    </button>
                  </div>
                </div>

                {/* Job Card 2 */}
                <div className="bg-slate-800 p-1.5 rounded-lg border border-slate-700/60 flex flex-col space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-[8px] font-bold text-white truncate">Aux. de Cozinha</span>
                    <span className="text-[8px] font-bold text-emerald-400">R$ 150</span>
                  </div>
                  <span className="text-[7px] text-slate-400">Madero Steakhouse</span>
                  <div className="flex justify-between items-center pt-0.5 border-t border-slate-700">
                    <span className="text-[6px] text-slate-400 flex items-center gap-0.5">
                      <MapPin className="w-1.5 h-1.5 text-brand-light shrink-0" /> Jardins, SP
                    </span>
                    <button className="bg-brand-light hover:bg-brand-accent text-slate-900 font-bold px-2 py-0.5 rounded-[4px] text-[6px]">
                      Candidatar
                    </button>
                  </div>
                </div>
              </div>

              {/* Mobile Bottom Bar */}
              <div className="bg-slate-950 py-1.5 px-3 border-t border-slate-800 flex justify-between shrink-0">
                {['Home', 'Agenda', 'Carteira', 'Chat', 'Perfil'].map((tab, idx) => (
                  <div key={idx} className="flex flex-col items-center justify-center text-[7px] text-slate-400">
                    <div className={`w-1.5 h-1.5 rounded-full ${idx === 0 ? 'bg-brand-light' : 'bg-transparent'} mb-0.5`} />
                    <span className={idx === 0 ? 'text-brand-light font-semibold' : ''}>{tab}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* 3. Floating Widget: Notification */}
          <motion.div
            animate={{ y: [-6, 6, -6] }}
            transition={floatTransition(0.1)}
            className="absolute top-2 -left-6 md:top-12 md:-left-4 lg:-left-6 bg-white p-3 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3 max-w-[210px] shrink-0"
          >
            <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Notificação</div>
              <div className="text-xs font-semibold text-slate-900 truncate">Ana Paula aceitou a escala</div>
              <div className="text-[9px] text-slate-400">Coco Bambu, Garçonete</div>
            </div>
          </motion.div>

          {/* 4. Floating Widget: Contratação / Match */}
          <motion.div
            animate={{ y: [8, -8, 8] }}
            transition={floatTransition(1.2)}
            className="absolute top-[280px] -left-12 md:top-[320px] md:-left-8 lg:-left-12 bg-white p-3 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3 max-w-[210px] shrink-0"
          >
            <div className="w-8 h-8 rounded-xl bg-brand-soft text-brand-dark flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Match de Escala</div>
              <div className="text-xs font-semibold text-slate-900 truncate">Carlos S. Selecionado</div>
              <div className="text-[9px] text-slate-400">Barman Especialista</div>
            </div>
          </motion.div>

          {/* 5. Floating Widget: Pix Payment Send */}
          <motion.div
            animate={{ y: [-8, 8, -8] }}
            transition={floatTransition(0.7)}
            className="absolute bottom-[100px] -right-4 md:bottom-[130px] md:-right-8 lg:-right-4 bg-white p-3 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3 max-w-[210px] shrink-0"
          >
            <div className="w-8 h-8 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0">
              <DollarSign className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-bold text-emerald-500 uppercase tracking-wide">PIX Realizado</div>
              <div className="text-xs font-bold text-slate-900">Roberta L. · R$ 180,00</div>
              <div className="text-[9px] text-slate-400">Taxa paga em 3 minutos</div>
            </div>
          </motion.div>

          {/* 6. Floating Widget: Rating Star */}
          <motion.div
            animate={{ y: [6, -6, 6] }}
            transition={floatTransition(1.8)}
            className="absolute top-[210px] right-2 md:top-[220px] md:right-8 lg:right-2 bg-brand-dark text-white p-2.5 rounded-2xl shadow-xl flex items-center gap-2 max-w-[170px]"
          >
            <div className="w-6 h-6 rounded-lg bg-brand-light/20 flex items-center justify-center shrink-0">
              <Star className="w-4 h-4 fill-brand-accent text-brand-accent" />
            </div>
            <div className="min-w-0">
              <div className="text-[8px] font-bold text-brand-accent uppercase tracking-wider">Avaliação Diária</div>
              <div className="text-[10px] font-semibold truncate text-brand-soft">Coco Bambu deu ★ 5.0</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
