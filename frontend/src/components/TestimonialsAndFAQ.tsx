import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { FaqItem } from "../types";

export default function TestimonialsAndFAQ() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const faqs: FaqItem[] = [
    {
      question:
        "Como a Escala.io ajuda na organização documental?",
      answer:
        "A plataforma mantém os dados do turno, os aceites e os registros operacionais organizados. Esses registros apoiam a gestão e a rastreabilidade, mas não eliminam riscos nem substituem a orientação jurídica e contábil adequada ao modelo de contratação do restaurante.",
    },
    {
      question:
        "Em quanto tempo uma vaga pode ser preenchida?",
      answer:
        "O prazo varia conforme função, localização, valor, antecedência e disponibilidade dos profissionais. A Escala.io concentra a divulgação e as candidaturas para que o gestor acompanhe o preenchimento sem fazer contatos individuais.",
    },
    {
      question: "Como funciona o controle de presença por geolocalização?",
      answer:
        "O registro de entrada e saída pode usar a localização do celular no endereço configurado para o estabelecimento. O gestor recebe data, horário e localização para conferir a presença e tratar eventuais divergências.",
    },
    {
      question: "Quais funções profissionais estão disponíveis na base?",
      answer:
        "A plataforma pode organizar perfis como cozinheiros, auxiliares de cozinha, copeiros, garçons, atendentes e outras funções de apoio. A disponibilidade de candidatos depende da região e do momento da publicação.",
    },
    {
      question: "Existe carência ou fidelidade na contratação dos planos?",
      answer:
        "Não! Todos os nossos planos normais operam no modelo SaaS sob demanda mensal (sem fidelidade ou multas de cancelamento). Você pode migrar de plano ou cancelar a assinatura a qualquer momento que achar conveniente.",
    },
  ];

  return (
    <section className="py-24 bg-white" id="depoimentos-e-faq">
      <div className="max-w-7xl mx-auto px-6">
        {/* DIRECT VALUE MESSAGE */}
        <div className="mb-16">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-dark bg-brand-soft px-3 py-1 rounded-full border border-brand-light/10 inline-block">
              Proposta Direcionada
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 tracking-tight">
              Não é venda genérica. É aderência operacional.
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              A Escala.io foi desenhada para operações de food service com
              demanda variável de extras, foco em previsibilidade de escala e
              conformidade trabalhista por turno.
            </p>
          </div>
        </div>

        {/* FAQ ACCORDION SECTOR */}
        <div
          className="max-w-3xl mx-auto border-t border-slate-100 pt-16"
          id="faq"
        >
          <div className="text-center max-w-xl mx-auto space-y-3 mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-dark bg-brand-soft px-3 py-1 rounded-full border border-brand-light/10 inline-block">
              Central de Dúvidas
            </span>
            <h2 className="text-2xl md:text-3xl font-display font-extrabold text-slate-900 tracking-tight">
              Perguntas frequentes
            </h2>
            <p className="text-slate-500 text-xs md:text-sm">
              Tudo o que você precisa saber para começar a usar a Escala.io com
              segurança na sua empresa.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-slate-50 border border-slate-150 rounded-2xl overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full text-left p-5 flex justify-between items-center gap-4 hover:bg-slate-100/50 transition-colors"
                    id={`faq-btn-${idx}`}
                  >
                    <span className="text-xs md:text-sm font-bold text-slate-900 pr-4">
                      {faq.question}
                    </span>
                    <span className="shrink-0 text-slate-500">
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-brand-dark" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div className="p-5 pt-0 text-xs md:text-sm text-slate-600 leading-relaxed border-t border-slate-200/50 bg-white">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
