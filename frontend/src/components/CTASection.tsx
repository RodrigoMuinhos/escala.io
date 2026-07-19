import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Sparkles, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface CTASectionProps {
  onOpenDemo: () => void;
}

export default function CTASection({ onOpenDemo }: CTASectionProps) {
  return (
    <section className="py-24 bg-brand-dark text-white relative overflow-hidden" id="cta-final">
      {/* Decorative blurs and grids */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#114436_1px,transparent_1px),linear-gradient(to_bottom,#114436_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-light/20 rounded-full filter blur-3xl opacity-60" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-brand-accent/10 rounded-full filter blur-3xl opacity-40" />

      <div className="max-w-4xl mx-auto px-6 text-center space-y-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-light/10 border border-brand-light/20 text-brand-accent text-xs font-bold"
        >
          <Sparkles className="w-3.5 h-3.5 text-brand-light animate-pulse" />
          <span>Onboarding Imediato · Agende Hoje</span>
        </motion.div>

        <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight leading-[1.15]">
          Transforme a gestão da sua equipe com a <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-emerald-300">Escala.io.</span>
        </h2>
        
        <p className="text-brand-soft/85 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          Agende uma apresentação comercial de 15 minutos com um de nossos consultores de food service e saiba como começar a reduzir seus custos com diaristas já no próximo final de semana.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <button
            onClick={onOpenDemo}
            className="px-8 py-4 bg-white hover:bg-slate-50 text-brand-dark font-extrabold rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2"
            id="cta-final-primary"
          >
            Agendar apresentação
            <ArrowUpRight className="w-4 h-4 text-brand-light" />
          </button>
          <button
            onClick={onOpenDemo}
            className="px-8 py-4 bg-brand-light/20 hover:bg-brand-light/35 text-white font-extrabold rounded-2xl border border-brand-light/30 transition-all duration-200 flex items-center justify-center gap-2"
            id="cta-final-secondary"
          >
            Solicitar demonstração
          </button>
        </div>

        {/* trust banners */}
        <div className="pt-8 border-t border-white/10 flex flex-wrap justify-center items-center gap-6 text-[11px] text-brand-soft/65 font-bold">
          <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-brand-accent" /> Blindagem trabalhista</span>
          <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-brand-accent" /> Sem taxas de agência</span>
          <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-brand-accent" /> SLA de preenchimento ágil</span>
        </div>
      </div>
    </section>
  );
}
