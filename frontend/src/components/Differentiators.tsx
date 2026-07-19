import React from "react";
import { motion } from "motion/react";
import {
  Users,
  Zap,
  UserCheck,
  Award,
  Star,
  MapPin,
  Coins,
  ShieldCheck,
  Sparkles,
  ArrowRight,
} from "lucide-react";

export default function Differentiators() {
  return (
    <section
      className="py-24 bg-slate-50 border-y border-slate-100"
      id="diferenciais"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-light bg-brand-soft px-3 py-1 rounded-full border border-brand-light/10 inline-block">
            Nossos Diferenciais
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 tracking-tight">
            Por que a Escala.io é única no mercado.
          </h2>
          <p className="text-slate-500 text-base">
            Combinamos conformidade jurídica rigorosa, agilidade de startup e a
            melhor experiência para diaristas em um só lugar.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Card 1: Sem intermediários & Contratação Rápida (Large 7/12 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="col-span-1 md:col-span-7 bg-brand-dark text-white rounded-3xl p-8 md:p-10 flex flex-col justify-between overflow-hidden relative shadow-lg min-h-[340px]"
          >
            {/* Ambient Background Glow */}
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-brand-light/20 rounded-full filter blur-2xl opacity-80" />

            <div className="space-y-4 max-w-md">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-light/20 text-brand-accent text-xs font-semibold">
                <Zap className="w-3.5 h-3.5" />
                Sem Intermediários · Agilidade Pura
              </span>
              <h3 className="text-2xl md:text-3xl font-display font-bold leading-tight">
                Contrate em menos de 5 min, direto pela plataforma.
              </h3>
              <p className="text-brand-soft/80 text-sm leading-relaxed">
                Elimine agências analógicas tradicionais de terceirização que
                cobram taxas abusivas de até 40% sobre o valor da diária. Na
                Escala.io, você tem contato direto com os profissionais.
              </p>
            </div>

            <div className="pt-8 border-t border-white/10 flex flex-wrap items-center gap-6 text-xs text-brand-accent font-semibold">
              <span>✓ Sem taxa de agenciamento</span>
              <span>✓ Contato direto</span>
              <span>✓ 100% Digital</span>
            </div>
          </motion.div>

          {/* Card 2: Perfil Estilo LinkedIn & Histórico (Medium 5/12 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="col-span-1 md:col-span-5 bg-white border border-slate-150 rounded-3xl p-8 flex flex-col justify-between shadow-sm min-h-[340px]"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-850 flex items-center justify-center shadow-inner">
                <UserCheck className="w-6 h-6 text-brand-dark" />
              </div>
              <h3 className="text-xl font-display font-bold text-slate-900 leading-tight">
                Perfil Profissional & Histórico Verificado
              </h3>
              <p className="text-slate-500 text-xs leading-relaxed">
                Cada profissional possui uma página de perfil rica detalhando
                turnos realizados com sucesso, tempo de serviço no aplicativo,
                assiduidade comprovada, notas de gerentes parceiros e
                certificados profissionais.
              </p>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 mt-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-dark text-white font-extrabold text-xs flex items-center justify-center">
                  AS
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">
                    Adriano Silva · Garçom
                  </p>
                  <p className="text-[10px] text-slate-500 font-semibold">
                    ★ 4.9 · 58 Turnos Concluídos
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Check-in por Localização (Medium 5/12 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="col-span-1 md:col-span-5 bg-white border border-slate-150 rounded-3xl p-8 flex flex-col justify-between shadow-sm min-h-[340px]"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-850 flex items-center justify-center shadow-inner">
                <MapPin className="w-6 h-6 text-brand-dark" />
              </div>
              <h3 className="text-xl font-display font-bold text-slate-900 leading-tight">
                Ponto Eletrônico Georreferenciado
              </h3>
              <p className="text-slate-500 text-xs leading-relaxed">
                Garanta que o profissional realmente compareceu ao turno e
                cumpriu as horas de forma exata. O check-in e check-out
                eletrônicos só podem ser efetuados via GPS nas proximidades
                delimitadas pelo restaurante.
              </p>
            </div>

            <div className="bg-emerald-50/50 p-3 rounded-2xl border border-emerald-100/60 text-[11px] text-slate-600 font-medium">
              ✓ Economize até 15% pagando apenas o tempo real de expediente
              trabalhado de forma justa e transparente.
            </div>
          </motion.div>

          {/* Card 4: Gamificação, Ranking & Pagamentos (Large 7/12 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="col-span-1 md:col-span-7 bg-white border border-slate-150 rounded-3xl p-8 md:p-10 flex flex-col justify-between shadow-sm min-h-[340px] relative overflow-hidden"
          >
            <div className="space-y-4 max-w-lg">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-brand-dark bg-brand-soft px-3 py-1 rounded-full border border-brand-light/10">
                <Sparkles className="w-3.5 h-3.5 text-brand-light" />
                Diaristas Altamente Engajados
              </span>
              <h3 className="text-2xl font-display font-bold text-slate-900 leading-tight">
                Gamificação e Recompensas Reais
              </h3>
              <p className="text-slate-500 text-xs leading-relaxed">
                Nosso ecossistema valoriza o bom profissional. Diaristas
                pontuais que mantém notas ★ 4.8+ sobem de nível no aplicativo,
                ganham prioridade nas melhores vagas, têm saques PIX liberados
                mais rápidos e recebem selos especiais de excelência.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-100">
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1">
                  <Award className="w-4 h-4 text-brand-light shrink-0" />{" "}
                  Ranking Regional
                </h4>
                <p className="text-[10px] text-slate-500">
                  Destaque os profissionais de elite.
                </p>
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500 shrink-0" />{" "}
                  Avaliações Reais
                </h4>
                <p className="text-[10px] text-slate-500">
                  Transparência bilateral sempre.
                </p>
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1">
                  <Coins className="w-4 h-4 text-emerald-600 shrink-0" /> PIX
                  Diário
                </h4>
                <p className="text-[10px] text-slate-500">
                  Liquidação unificada sem dor de cabeça.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
