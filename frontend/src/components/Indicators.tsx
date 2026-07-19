import React from 'react';
import { motion } from 'motion/react';
import {
  TrendingUp,
  Clock,
  ThumbsUp,
  Award,
  Users,
  Building2,
  CalendarCheck,
  ShieldCheck,
  Zap,
  Coins
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

export default function Indicators() {
  // Monthly growth data for the chart (Hiring volume)
  const growthData = [
    { mes: 'Jan', diárias: 12400 },
    { mes: 'Fev', diárias: 16800 },
    { mes: 'Mar', diárias: 21500 },
    { mes: 'Abr', diárias: 24200 },
    { mes: 'Mai', diárias: 28900 },
    { mes: 'Jun', diárias: 34500 }
  ];

  const mainKPIs = [
    { title: 'Tempo de Atendimento Rápido', value: '11 min', sub: 'Encontre profissionais num piscar de olhos', icon: Clock, color: 'text-emerald-500 bg-emerald-50 border-emerald-100' },
    { title: 'Diaristas Recorrentes', value: '85.4%', sub: 'Fidelização de bons profissionais na sua rede', icon: TrendingUp, color: 'text-brand-dark bg-brand-soft border-brand-light/10' },
    { title: 'Redução de Faltas e Custos', value: '72%', sub: 'Substituição automática e instantânea', icon: ThumbsUp, color: 'text-teal-600 bg-teal-50 border-teal-100' },
    { title: 'Proteção Jurídica Garantida', value: '100% Seguro', sub: 'Contratos automáticos assinados por aplicativo', icon: Award, color: 'text-amber-500 bg-amber-50 border-amber-100' }
  ];

  const statCounters = [
    { label: 'Aumento no Lucro Médio', val: '+14.2%', icon: Building2 },
    { label: 'Escalas Sempre Preenchidas', val: '99.2%', icon: Users },
    { label: 'Controle de Presença Seguro', val: '100% GPS', icon: CalendarCheck },
    { label: 'Retorno Garantido', val: '4.2x Economia', icon: ShieldCheck },
    { label: 'Repasses PIX Simples', val: 'R$ 32M+', icon: Coins }
  ];

  return (
    <section className="py-24 bg-white border-b border-slate-100" id="indicadores">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Copy & Large Stats Dashboard */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-light bg-brand-soft px-3 py-1 rounded-full border border-brand-light/10 inline-block">
                Economia Real & Segurança Garantida
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 tracking-tight">
                Mais lucro no seu bolso e zero risco trabalhista.
              </h2>
              <p className="text-slate-600 text-base">
                Nossos números provam a eficiência de gerenciar profissionais extras pelo nosso aplicativo. Garantimos contratos em conformidade com a lei e redução imediata de custos com equipe para restaurantes, bares e eventos em todo o país.
              </p>
            </div>

            {/* Static Counters Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-4">
              {statCounters.slice(0, 4).map((stat, idx) => (
                <div key={idx} className="space-y-1 p-4 bg-slate-50 border border-slate-100 rounded-2xl">
                  <div className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-slate-600 mb-2">
                    <stat.icon className="w-4 h-4 text-brand-dark" />
                  </div>
                  <div className="text-xl font-display font-extrabold text-slate-900">{stat.val}</div>
                  <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide">{stat.label}</div>
                </div>
              ))}
              {/* Special wide cell for Repassados via PIX */}
              <div className="col-span-2 md:col-span-2 space-y-1 p-4 bg-brand-dark text-white rounded-2xl flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-bold text-brand-accent uppercase tracking-wide">Liquidação Instantânea</div>
                  <div className="text-2xl font-display font-black tracking-tight">{statCounters[4].val}</div>
                  <div className="text-[9px] text-brand-soft/80">Processamento em lote via PIX API com auditoria em tempo real</div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-brand-light/20 flex items-center justify-center text-brand-accent">
                  <Coins className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Chart and Main KPIs */}
          <div className="lg:col-span-7 bg-slate-50 p-6 md:p-8 rounded-3xl border border-slate-150 flex flex-col justify-between">
            <div className="mb-6 flex flex-wrap justify-between items-start gap-4">
              <div>
                <h3 className="text-lg font-display font-bold text-slate-900 flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-brand-light" /> Crescimento de Escalas Aceitas
                </h3>
                <p className="text-xs text-slate-500">Volume de turnos cumpridos com sucesso na plataforma por mês.</p>
              </div>
              <span className="text-xs font-mono font-bold text-brand-dark bg-brand-soft border border-brand-light/10 px-2.5 py-1 rounded-full">
                100% Digitalizados
              </span>
            </div>

            {/* Recharts Area Chart for Volume */}
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={growthData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorDiarias" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis
                    dataKey="mes"
                    tick={{ fill: '#64748b', fontSize: 10 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tickFormatter={(val) => `${val / 1000}k`}
                    tick={{ fill: '#64748b', fontSize: 10 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ stroke: '#10B981', strokeWidth: 1 }}
                    formatter={(value: any) => [`${value.toLocaleString()} diárias`, 'Volume Mensal']}
                    contentStyle={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #f1f5f9' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="diárias"
                    stroke="#0B3D2E"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorDiarias)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Small main KPIs grid at the bottom */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 pt-6 border-t border-slate-200/60">
              {mainKPIs.map((kpi, idx) => (
                <div key={idx} className="flex gap-3 items-start">
                  <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${kpi.color}`}>
                    <kpi.icon className="w-4 h-4 animate-pulse" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900 leading-tight">{kpi.value}</div>
                    <p className="text-[10px] font-bold text-slate-800">{kpi.title}</p>
                    <p className="text-[9px] text-slate-500 leading-none mt-0.5">{kpi.sub}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
