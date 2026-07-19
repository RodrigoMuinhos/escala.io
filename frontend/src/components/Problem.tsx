import React, { useState } from "react";
import { motion } from "motion/react";
import {
  XCircle,
  AlertTriangle,
  Clock,
  DollarSign,
  FileSpreadsheet,
  Users,
  ShieldAlert,
  ArrowRight,
  Sparkles,
  Building2,
  TrendingUp,
  Coins,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

export default function Problem() {
  // Simulator state: default é R$ 14.000 como referência de operação média
  const [monthlySpend, setMonthlySpend] = useState(14000);

  const problems = [
    {
      icon: Users,
      title: "Gargalo de Recrutamento",
      description:
        "Encontrar garçons, cozinheiros e auxiliares em picos de demanda costuma consumir horas da liderança e impactar a capacidade de atendimento.",
      color: "border-brand-soft bg-brand-soft text-brand-light",
    },
    {
      icon: ShieldAlert,
      title: "Absenteísmo Crítico (No-Show)",
      description:
        "Faltas de última hora ainda são frequentes em operações sem processo estruturado, pressionando a equipe fixa e o nível de serviço.",
      color: "border-red-100 bg-red-50 text-red-600",
    },
    {
      icon: FileSpreadsheet,
      title: "Falta de Rastreabilidade Operacional",
      description:
        "Gestão distribuída entre mensagens e planilhas manuais aumenta retrabalho, falhas de comunicação e inconsistência de dados.",
      color: "border-blue-100 bg-blue-50 text-blue-600",
    },
    {
      icon: DollarSign,
      title: "Passivo Trabalhista & Compliance",
      description:
        "Pagamentos recorrentes sem documentação adequada elevam exposição jurídica e dificultam auditorias trabalhistas.",
      color: "border-amber-100 bg-amber-50 text-amber-600",
    },
  ];

  // Dynamic calculations based on user's monthly extra workers' payroll
  const yearlySpend = monthlySpend * 12;
  const valFaltas = Math.round(yearlySpend * 0.06);
  const valTempo = Math.round(yearlySpend * 0.04);
  const valAgencias = Math.round(yearlySpend * 0.05);
  const valCLT = Math.round(yearlySpend * 0.08);
  const totalInvisibleLoss = valFaltas + valTempo + valAgencias + valCLT;

  const chartData = [
    { name: "Faltas / Absenteísmo", valor: valFaltas, color: "#EF4444" },
    { name: "Tempo Admin. de Escala", valor: valTempo, color: "#042E22" },
    { name: "Intermediação Emergencial", valor: valAgencias, color: "#F44B7E" },
    { name: "Risco Trabalhista Potencial", valor: valCLT, color: "#F59E0B" },
  ];

  return (
    <section
      className="py-24 bg-white border-y border-slate-100 relative"
      id="problema"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Column: Problem List & Interactive Simulator */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-red-500 bg-red-50 px-3 py-1 rounded-full border border-red-100 inline-block">
                O Problema no Food Service
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 tracking-tight">
                Os custos ocultos da gestão de diaristas informal.
              </h2>
              <p className="text-slate-600 text-base">
                O modelo atual de contratação de profissionais extras em bares e
                restaurantes é ineficiente e gera prejuízos diários silenciosos.
                Faça a simulação e descubra a perda anual do seu negócio.
              </p>
            </div>

            {/* INTERACTIVE SLIDER SECTION */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/70 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-700 flex items-center gap-1">
                  <Coins className="w-4 h-4 text-brand-light" />
                  Sua Folha Mensal de Extras:
                </span>
                <span className="text-lg font-display font-extrabold text-slate-900">
                  R$ {monthlySpend.toLocaleString("pt-BR")}{" "}
                  <span className="text-xs font-normal text-slate-500">
                    /mês
                  </span>
                </span>
              </div>

              {/* Range Slider */}
              <input
                type="range"
                min="2000"
                max="50000"
                step="1000"
                value={monthlySpend}
                onChange={(e) => setMonthlySpend(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-light focus:outline-none"
              />

              {/* Preset Buttons */}
              <div className="flex flex-wrap gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setMonthlySpend(4000)}
                  className={`text-[10px] font-bold px-3 py-1.5 rounded-full border transition-all ${
                    monthlySpend === 4000
                      ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  Pequeno Bistrô (R$ 4k)
                </button>
                <button
                  type="button"
                  onClick={() => setMonthlySpend(14000)}
                  className={`text-[10px] font-bold px-3 py-1.5 rounded-full border transition-all flex items-center gap-1 ${
                    monthlySpend === 14000
                      ? "bg-brand-dark text-brand-accent border-brand-dark shadow-md"
                      : "bg-white text-brand-dark border-brand-light/30 hover:bg-brand-soft"
                  }`}
                >
                  <Sparkles className="w-3 h-3 text-brand-light" />
                  Operação Média (R$ 14k)
                </button>
                <button
                  type="button"
                  onClick={() => setMonthlySpend(35000)}
                  className={`text-[10px] font-bold px-3 py-1.5 rounded-full border transition-all ${
                    monthlySpend === 35000
                      ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  Grande Rede (R$ 35k)
                </button>
              </div>

              {/* Quick Info Callout */}
              {monthlySpend === 14000 && (
                <div className="p-3 bg-brand-soft border border-brand-light/20 rounded-xl text-[11px] text-brand-dark leading-relaxed flex items-start gap-2 animate-fadeIn">
                  <div className="w-5 h-5 rounded-full bg-brand-light text-white flex items-center justify-center shrink-0 text-[10px] font-bold">
                    ✓
                  </div>
                  <div>
                    <strong>Referência de mercado:</strong> operações com folha
                    extra em torno de <strong>R$ 14.000/mês</strong> costumam
                    identificar redução de ineficiências na faixa de{" "}
                    <strong>12% a 22%</strong> ao adotar processos digitais e
                    padronizados.
                  </div>
                </div>
              )}
            </div>

            {/* Static Grid of problems */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {problems.map((prob, idx) => (
                <div
                  key={prob.title}
                  className="p-4 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
                >
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center ${prob.color} mb-3`}
                  >
                    <prob.icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-xs font-bold text-slate-900 mb-1">
                    {prob.title}
                  </h3>
                  <p className="text-slate-500 text-[11px] leading-relaxed">
                    {prob.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Inefficiencies interactive chart */}
          <div className="lg:col-span-6 bg-slate-50 p-6 md:p-8 rounded-3xl border border-slate-150 flex flex-col justify-between shadow-sm relative overflow-hidden">
            {/* Soft backdrop blur decoration with brand colors */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-soft rounded-full filter blur-3xl opacity-40 -z-10" />

            <div className="mb-6">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h4 className="text-base font-display font-bold text-slate-900 flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-brand-light" /> Perdas
                    Anuais Estimadas
                  </h4>
                  <p className="text-xs text-slate-500">
                    Com base em uma folha mensal de R${" "}
                    {monthlySpend.toLocaleString("pt-BR")}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xl md:text-2xl font-extrabold text-red-600 font-display block whitespace-nowrap">
                    R$ {totalInvisibleLoss.toLocaleString("pt-BR")}
                  </span>
                  <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">
                    Desperdício Anual
                  </p>
                </div>
              </div>
            </div>

            {/* Recharts BarChart container */}
            <div className="h-64 w-full mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chartData}
                  margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#e2e8f0"
                  />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: "#64748b", fontSize: 9, fontWeight: 600 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tickFormatter={(val) => `R$ ${val / 1000}k`}
                    tick={{ fill: "#64748b", fontSize: 9 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: "rgba(4, 46, 34, 0.03)" }}
                    formatter={(value: any) => [
                      `R$ ${value.toLocaleString("pt-BR")}`,
                      "Prejuízo Estimado",
                    ]}
                    contentStyle={{
                      backgroundColor: "#ffffff",
                      borderRadius: "12px",
                      border: "1px solid #f1f5f9",
                    }}
                  />
                  <Bar dataKey="valor" radius={[6, 6, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Dynamic summary callout based on spend */}
            <div className="mt-6 bg-white p-4 rounded-xl border border-slate-150 text-[11px] text-slate-600 leading-normal flex items-start gap-2.5">
              <div className="w-5 h-5 rounded-full bg-brand-soft text-brand-dark flex items-center justify-center shrink-0 font-bold text-xs mt-0.5">
                ✓
              </div>
              <div>
                Em vez de absorver essa perda estimada de{" "}
                <strong className="text-slate-900">
                  R$ {totalInvisibleLoss.toLocaleString("pt-BR")} ao ano
                </strong>
                , a digitalização da escala pode reduzir boa parte desses custos
                com previsibilidade operacional.
              </div>
            </div>

            {/* Legal / Compliance Reminder */}
            <div className="mt-4 pt-4 border-t border-slate-200/60 flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <p className="text-[10px] font-bold text-slate-900">
                  Atenção ao Risco Trabalhista (CLT)
                </p>
                <p className="text-[10px] text-slate-500 leading-relaxed">
                  Diaristas recorrentes sem contrato digital aumentam o risco de
                  questionamentos sobre vínculo empregatício. A emissão de termo
                  de diária individual por turno ajuda na conformidade
                  documental.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
