import React from "react";
import { motion } from "motion/react";
import { AlertCircle, Clock3, MessageCircle, UserX, Wallet, ArrowRight } from "lucide-react";

const pains = [
  {
    icon: Clock3,
    title: "Horas procurando quem pode trabalhar",
    description: "O gerente interrompe a operação para ligar, mandar mensagens e conferir disponibilidade pessoa por pessoa.",
  },
  {
    icon: UserX,
    title: "Falta descoberta perto do turno",
    description: "Sem confirmação centralizada, uma desistência vira correria e sobrecarga para a equipe que compareceu.",
  },
  {
    icon: MessageCircle,
    title: "Decisões perdidas no WhatsApp",
    description: "Valor, horário, função e combinações ficam espalhados em conversas, sem uma visão confiável da escala.",
  },
  {
    icon: Wallet,
    title: "Pouca clareza sobre o custo real",
    description: "Planilhas manuais dificultam saber quanto foi previsto, realizado e pago por turno, função ou unidade.",
  },
];

const managementQuestions = [
  "Quantas horas a liderança gasta montando escalas por semana?",
  "Quantos turnos ficam sem profissional ou exigem substituição?",
  "Qual é o custo de freelancers por unidade e por função?",
  "Quem confirmou, chegou, concluiu o turno e recebeu?",
];

export default function Problem() {
  return (
    <section className="py-24 bg-white border-y border-slate-100" id="problema">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs font-bold uppercase tracking-wider text-red-600 bg-red-50 px-3 py-1 rounded-full border border-red-100 inline-flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5" /> A rotina hoje
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 tracking-tight">
              Sua equipe precisa cuidar do restaurante, não perseguir confirmações.
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Quando a gestão de extras acontece em mensagens e planilhas, o restaurante perde tempo, histórico e previsibilidade justamente nos turnos mais importantes.
            </p>

            <div className="bg-brand-dark text-white rounded-3xl p-6 mt-8">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-accent mb-4">O que o gestor passa a enxergar</p>
              <div className="space-y-3">
                {managementQuestions.map((question) => (
                  <div key={question} className="flex gap-3 text-sm text-slate-200">
                    <ArrowRight className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" />
                    <span>{question}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {pains.map((pain, index) => (
              <motion.article
                key={pain.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className="rounded-3xl border border-slate-200 bg-slate-50 p-6 min-h-[210px]"
              >
                <div className="w-11 h-11 rounded-2xl bg-white border border-slate-200 flex items-center justify-center mb-5 text-brand-dark">
                  <pain.icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-slate-900 mb-2">{pain.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{pain.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
