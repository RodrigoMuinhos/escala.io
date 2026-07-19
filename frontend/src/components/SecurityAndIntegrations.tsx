import React from 'react';
import { motion } from 'motion/react';
import {
  ShieldCheck,
  Lock,
  Key,
  Database,
  Users,
  CheckCircle2,
  Workflow,
  Globe,
  Smartphone,
  MapPin,
  Calendar,
  Layers,
  Sparkles
} from 'lucide-react';

export default function SecurityAndIntegrations() {
  const securityItems = [
    { title: 'Conformidade LGPD', desc: 'Consentimentos explícitos e tratamento de dados de acordo com a Lei Geral de Proteção de Dados.', icon: ShieldCheck },
    { title: 'Dados Criptografados', desc: 'Segurança ponta a ponta com criptografia AES-256 em repouso e SSL/TLS em trânsito.', icon: Lock },
    { title: 'Controle de Acesso (MFA)', desc: 'Autenticação multifator e perfis de permissões personalizadas para gerentes e diretores.', icon: Key },
    { title: 'Backups & Auditoria', desc: 'Cópias de segurança diárias automáticas e logs completos de alterações operacionais.', icon: Database }
  ];

  const integrations = [
    { name: 'WhatsApp', desc: 'Envio de convocações', status: 'Nativo', color: 'text-emerald-500 bg-emerald-50' },
    { name: 'Google Calendar', desc: 'Sincronia de escalas', status: 'Nativo', color: 'text-blue-500 bg-blue-50' },
    { name: 'Google Maps', desc: 'Cálculo de geofencing', status: 'Nativo', color: 'text-red-500 bg-red-50' },
    { name: 'PIX Bancário', desc: 'Liquidação instantânea', status: 'Integrado', color: 'text-teal-500 bg-teal-50' },
    { name: 'Mercado Pago', desc: 'Processamento de diárias', status: 'Integrado', color: 'text-sky-500 bg-sky-50' },
    { name: 'Sistemas ERP', desc: 'Conciliação automática', status: 'API Rest', color: 'text-indigo-500 bg-indigo-50' },
    { name: 'Webhooks & API', desc: 'Gatilhos em tempo real', status: 'Webhook', color: 'text-purple-500 bg-purple-50' }
  ];

  return (
    <section className="py-24 bg-white border-b border-slate-100" id="seguranca">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Security Details */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-red-500 bg-red-50 px-3 py-1 rounded-full border border-red-100 inline-block">
                Segurança Corporativa
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 tracking-tight">
                Privacidade e segurança em primeiro lugar.
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                Nossa infraestrutura SaaS segue rígidos padrões internacionais de conformidade e governança. Blindamos sua operação contra contingências trabalhistas e vazamentos de dados.
              </p>
            </div>

            {/* Security checklist grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {securityItems.map((item, idx) => (
                <div key={idx} className="p-5 rounded-2xl border border-slate-100 bg-slate-50 flex gap-4 items-start">
                  <div className="w-9 h-9 rounded-xl bg-brand-dark text-white flex items-center justify-center shrink-0 shadow-sm">
                    <item.icon className="w-5 h-5 text-brand-accent" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{item.title}</h4>
                    <p className="text-slate-500 text-[11px] leading-relaxed mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Native Integrations Mockup */}
          <div className="lg:col-span-6 bg-slate-50 p-6 md:p-8 rounded-3xl border border-slate-150 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-soft rounded-full filter blur-3xl opacity-60 -z-10" />

            <div className="mb-6">
              <span className="text-[10px] bg-brand-soft text-brand-dark px-2.5 py-1 rounded-full font-bold uppercase tracking-wider flex items-center gap-1 w-max">
                <Sparkles className="w-3.5 h-3.5 text-brand-light animate-pulse" />
                Sincronia Sem Esforço
              </span>
              <h3 className="text-xl font-display font-extrabold text-slate-900 mt-2">Conectado aos seus sistemas favoritos</h3>
              <p className="text-xs text-slate-500">A Escala.io se integra de forma transparente aos ERPs do mercado e plataformas de pagamento.</p>
            </div>

            {/* Grid of connected logos/icons */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {integrations.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-white rounded-2xl border border-slate-150 shadow-sm flex flex-col justify-between h-28 hover:shadow-md hover:border-brand-dark/10 transition-all duration-300 group"
                >
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold text-slate-900 group-hover:text-brand-dark transition-colors">{item.name}</span>
                    <span className="text-[8px] bg-slate-100 text-slate-500 font-bold px-1.5 py-0.5 rounded uppercase">
                      {item.status}
                    </span>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 leading-tight">{item.desc}</p>
                    <span className="text-[9px] text-emerald-500 font-bold flex items-center gap-1 mt-1.5">
                      <span className="w-1 h-1 rounded-full bg-emerald-500 animate-ping" />
                      Ativo
                    </span>
                  </div>
                </div>
              ))}

              {/* Special Custom API Card */}
              <div className="p-4 bg-brand-dark text-white rounded-2xl flex flex-col justify-between h-28 col-span-2 md:col-span-1 border border-brand-dark">
                <div className="flex justify-between items-start">
                  <span className="text-xs font-bold">API Pública</span>
                  <span className="text-[8px] bg-brand-light/20 text-brand-accent font-bold px-1.5 py-0.5 rounded uppercase">V2 PRO</span>
                </div>
                <div>
                  <p className="text-[9px] text-brand-soft/80">Documentação Swagger para sua equipe técnica.</p>
                  <span className="text-[9px] text-brand-accent font-semibold flex items-center gap-1 mt-1.5">
                    ✓ REST JSON
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
