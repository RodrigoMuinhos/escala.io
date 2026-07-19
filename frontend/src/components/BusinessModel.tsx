import React from 'react';
import { motion } from 'motion/react';
import { Check, HelpCircle, Sparkles, Building2, UserCheck, ShieldCheck } from 'lucide-react';

interface BusinessModelProps {
  onOpenDemo: () => void;
}

export default function BusinessModel({ onOpenDemo }: BusinessModelProps) {
  const plans = [
    {
      name: 'Plano Lite',
      price: 'R$ 99,99',
      period: 'por mês/unidade',
      description: 'Ideal para pequenos estabelecimentos e cafés iniciando a organização de staff sob demanda.',
      features: [
        'Até 10 turnos extras alocados/mês',
        'Cadastro ilimitado de profissionais parceiros',
        'Check-in digital por geolocalização',
        'Assinatura eletrônica básica de termos',
        'Histórico básico de escalas',
        'Suporte padrão por e-mail'
      ],
      recommended: true
    },
    {
      name: 'Plano Pro',
      price: 'R$ 199,99',
      period: 'por mês/unidade',
      description: 'Perfeito para restaurantes, bares e buffets com escalas semanais regulares.',
      features: [
        'Turnos extras ilimitados',
        'Convocação rápida automatizada',
        'Gestão de escalas em grade inteligente',
        'Painel visual de escalas semanais',
        'Avaliações & histórico profissional completo',
        'Selo de prioridade de convocação',
        'Relatórios operacionais & financeiros',
        'Suporte via WhatsApp prioritário'
      ],
      recommended: false
    },
    {
      name: 'Plano Redes',
      price: 'Sob Consulta',
      period: 'multi-filiais & grandes grupos',
      description: 'Customizado para redes de alimentação, hotéis de luxo, eventos de larga escala e dark kitchens.',
      features: [
        'Múltiplas filiais centralizadas',
        'Faturamento mensal unificado',
        'Integração nativa via API pública',
        'Termos jurídicos customizados',
        'Dashboards dedicados de Business Intelligence',
        'SLA de atendimento de 1h',
        'Gerente de conta dedicado'
      ],
      recommended: false
    }
  ];

  const comparisonFeatures = [
    { name: 'Turnos extras inclusos', starter: 'Até 10/mês', pro: 'Ilimitados', enterprise: 'Ilimitados + Multi-filial' },
    { name: 'Check-in por Geolocalização', starter: '✓', pro: '✓ (Avançado)', enterprise: '✓ (Avançado + Logs)' },
    { name: 'Convocação automatizada de staff', starter: '—', pro: '✓', enterprise: '✓' },
    { name: 'Exportação de relatórios (Excel/CSV)', starter: '—', pro: '✓', enterprise: '✓' },
    { name: 'Gerente de Conta Dedicado', starter: '—', pro: '—', enterprise: '✓' },
    { name: 'Suporte', starter: 'E-mail (24h)', pro: 'WhatsApp (Prioritário)', enterprise: 'SLA Dedicado (1h)' }
  ];

  return (
    <section className="py-24 bg-slate-50 border-y border-slate-100" id="planos">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-dark bg-brand-soft px-3 py-1 rounded-full border border-brand-light/10 inline-block">
            Modelo de Negócios
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 tracking-tight">
            Planos sob medida para o seu tamanho.
          </h2>
          <p className="text-slate-500 text-base">
            Sem pegadinhas ou cobranças ocultas. Escolha o plano ideal para a sua estrutura e comece hoje mesmo.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto mb-16">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`rounded-3xl p-8 flex flex-col justify-between relative shadow-sm hover:shadow-xl transition-all duration-300 ${
                plan.recommended
                  ? 'bg-white border-2 border-brand-dark ring-4 ring-brand-light/10 scale-102 z-10'
                  : 'bg-white border border-slate-200/60'
              }`}
            >
              {plan.recommended && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 bg-brand-dark text-brand-accent text-[10px] font-extrabold uppercase px-3 py-1 rounded-full tracking-wider shadow-md">
                  <Sparkles className="w-3 h-3 text-brand-light animate-pulse" /> Mais Escolhido
                </span>
              )}

              <div>
                <h3 className="text-lg font-display font-bold text-slate-900">{plan.name}</h3>
                <p className="text-xs text-slate-500 mt-2 min-h-[40px]">{plan.description}</p>

                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className="text-3xl font-display font-black text-slate-900">
                    {plan.price}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">{plan.period}</span>
                </div>

                {/* Features checklist */}
                <div className="mt-8 space-y-3">
                  {plan.features.map((feat) => (
                    <div key={feat} className="flex gap-2.5 items-start text-xs text-slate-600 font-medium">
                      <div className="w-4 h-4 rounded-full bg-brand-soft text-brand-dark flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </div>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <button
                  onClick={onOpenDemo}
                  className={`w-full py-3.5 rounded-2xl text-xs font-bold transition-all ${
                    plan.recommended
                      ? 'bg-brand-dark hover:bg-brand-dark-soft text-white shadow-md'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                  id={`pricing-btn-${idx}`}
                >
                  {plan.name === 'Plano Redes' ? 'Conversar com Especialista' : 'Iniciar teste gratuito'}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Technical Comparison Matrix */}
        <div className="max-w-4xl mx-auto hidden lg:block bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="p-6 bg-slate-50 border-b border-slate-150">
            <h4 className="text-sm font-bold text-slate-900">Tabela Comparativa de Recursos</h4>
          </div>
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-100/50 text-slate-600 font-bold border-b border-slate-150">
                <th className="p-4">Recurso</th>
                <th className="p-4">Lite</th>
                <th className="p-4">Pro</th>
                <th className="p-4">Redes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-600 font-medium">
              {comparisonFeatures.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50">
                  <td className="p-4 font-bold text-slate-900">{row.name}</td>
                  <td className="p-4">{row.starter}</td>
                  <td className="p-4 font-semibold text-brand-dark">{row.pro}</td>
                  <td className="p-4 text-teal-600">{row.enterprise}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </section>
  );
}
