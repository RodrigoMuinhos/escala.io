import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Laptop,
  Maximize2,
  Calendar,
  Users2,
  TrendingUp,
  FileText,
  DollarSign,
  PlusCircle,
  Clock,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  CheckCircle,
  HelpCircle,
  Search,
  Bell,
  Eye,
  Settings
} from 'lucide-react';

interface CompanyPlatformProps {
  onOpenSimulator: () => void;
}

export default function CompanyPlatform({ onOpenSimulator }: CompanyPlatformProps) {
  const [activeTab, setActiveTab] = useState('vagas');
  const [zoomModal, setZoomModal] = useState<string | null>(null);

  // Tabs structure with corresponding layout data
  const tabs = [
    { id: 'vagas', label: 'Gestão de Vagas' },
    { id: 'agenda', label: 'Escalas & Equipe' },
    { id: 'financeiro', label: 'Financeiro & PIX' },
    { id: 'relatorios', label: 'Relatórios & BI' }
  ];

  return (
    <section className="py-24 bg-slate-50 border-y border-slate-100 relative" id="plataforma">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-dark bg-brand-soft px-3 py-1 rounded-full border border-brand-light/10 inline-block">
            Painel da Empresa
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 tracking-tight">
            Controle total da sua operação na ponta dos dedos.
          </h2>
          <p className="text-slate-500 text-base">
            Uma plataforma SaaS robusta, de alta performance e design impecável. Perfeita para gerentes de restaurantes ou diretores de redes de alimentação.
          </p>
        </div>

        {/* Tab selector bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-brand-dark text-white shadow-md'
                  : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200/60'
              }`}
              id={`tab-btn-${tab.id}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Full Desktop Mockup Frame */}
        <div className="relative bg-white rounded-3xl border border-slate-200/80 shadow-2xl overflow-hidden aspect-[16/10] max-w-5xl mx-auto">
          {/* Header Bar */}
          <div className="bg-slate-900 px-6 py-3 flex items-center justify-between border-b border-slate-800 shrink-0">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 shrink-0">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <span className="text-xs text-slate-400 font-mono pl-3 border-l border-slate-800">
                Escala.io Business Suite
              </span>
            </div>

            <div className="flex items-center gap-4 text-slate-400">
              <span className="text-xs bg-slate-800 text-slate-200 px-2.5 py-1 rounded-full font-semibold flex items-center gap-1.5 border border-slate-700">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Coco Bambu - Filial Moema
              </span>
              <Maximize2
                className="w-4 h-4 cursor-pointer hover:text-white transition-colors"
                onClick={() => setZoomModal(activeTab)}
                id="dashboard-maximize-icon"
              />
            </div>
          </div>

          {/* Browser Inner Layout */}
          <div className="flex h-[calc(100%-49px)]">
            {/* Sidebar Left */}
            <div className="w-48 bg-slate-900 text-slate-300 p-4 border-r border-slate-850 hidden md:flex flex-col justify-between shrink-0">
              <div className="space-y-6">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-brand-light flex items-center justify-center text-slate-900 font-bold text-sm">
                    E
                  </div>
                  <span className="text-sm font-bold text-white tracking-tight">Escala.io</span>
                </div>

                <div className="space-y-1.5">
                  {[
                    { label: 'Visão Geral', active: false },
                    { label: 'Vagas & Escalas', active: activeTab === 'vagas' || activeTab === 'agenda' },
                    { label: 'Profissionais', active: false },
                    { label: 'Financeiro & PIX', active: activeTab === 'financeiro' },
                    { label: 'Relatórios & BI', active: activeTab === 'relatorios' },
                    { label: 'Configurações', active: false }
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between cursor-pointer transition-colors ${
                        item.active ? 'bg-slate-800 text-brand-accent' : 'hover:bg-slate-800/50 hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-800/40 p-3 rounded-xl border border-slate-800 flex flex-col space-y-1">
                <span className="text-[10px] text-slate-500 font-bold uppercase">Suporte Dedicado</span>
                <span className="text-[11px] font-semibold text-white">Rodrigo Muinhos</span>
                <span className="text-[9px] text-brand-accent">✓ Gerente de Conta</span>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 bg-slate-50 p-6 overflow-y-auto relative min-w-0">
              {/* Inner screen overlay overlay button for hover zoom hint */}
              <div className="absolute top-4 right-4 z-10">
                <button
                  onClick={() => setZoomModal(activeTab)}
                  className="bg-brand-dark/90 hover:bg-brand-dark text-white text-[11px] font-bold px-3 py-1.5 rounded-lg shadow-md flex items-center gap-1 transition-all"
                  id="dashboard-zoom-btn"
                >
                  <Eye className="w-3.5 h-3.5 text-brand-accent" />
                  Ampliar Tela
                </button>
              </div>

              <AnimatePresence mode="wait">
                {/* 1. GESTÃO DE VAGAS TAB */}
                {activeTab === 'vagas' && (
                  <motion.div
                    key="vagas"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-lg font-display font-bold text-slate-900">Vagas e Oportunidades</h3>
                      <p className="text-slate-500 text-xs">Crie, duplique e monitore o preenchimento de diaristas em tempo real.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-white p-4 rounded-xl border border-slate-100 flex items-center gap-3 shadow-sm">
                        <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">14</div>
                        <div>
                          <p className="text-[10px] text-slate-500 font-semibold uppercase">Vagas Publicadas</p>
                          <p className="text-sm font-bold text-slate-900">12 Confirmadas</p>
                        </div>
                      </div>
                      <div className="bg-white p-4 rounded-xl border border-slate-100 flex items-center gap-3 shadow-sm">
                        <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center font-bold">2</div>
                        <div>
                          <p className="text-[10px] text-slate-500 font-semibold uppercase">Pendentes Seleção</p>
                          <p className="text-sm font-bold text-slate-900">18 Candidatos</p>
                        </div>
                      </div>
                      <div className="bg-white p-4 rounded-xl border border-slate-100 flex items-center gap-3 shadow-sm bg-brand-dark text-white">
                        <div className="w-10 h-10 rounded-lg bg-brand-light/20 text-brand-accent flex items-center justify-center font-bold">94%</div>
                        <div>
                          <p className="text-[10px] text-brand-accent font-semibold uppercase">Taxa de Ocupação</p>
                          <p className="text-sm font-bold">Média histórica alta</p>
                        </div>
                      </div>
                    </div>

                    {/* Table of Job vacancy scales */}
                    <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
                      <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                        <span className="text-xs font-bold text-slate-700">Lista de Vagas Recentes</span>
                        <button className="bg-brand-dark text-white text-[10px] font-bold px-2.5 py-1 rounded flex items-center gap-1 shadow-sm">
                          <PlusCircle className="w-3 h-3 text-brand-accent" /> Publicar Vaga
                        </button>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse text-xs">
                          <thead>
                            <tr className="bg-slate-100/50 text-slate-500 border-b border-slate-100 font-bold">
                              <th className="p-3">Função</th>
                              <th className="p-3">Data & Turno</th>
                              <th className="p-3">Candidatos</th>
                              <th className="p-3">Profissional Alocado</th>
                              <th className="p-3">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-50">
                            {[
                              { cargo: 'Garçom Extra (Salão)', data: 'Hoje às 18h', cand: '8 candidatos', profissional: 'Marcos R. Santos', status: 'Confirmado', sColor: 'bg-emerald-500 text-white' },
                              { cargo: 'Cozinheiro Líder', data: 'Amanhã às 11h', cand: '4 candidatos', profissional: 'Ana Paula Lima', status: 'Confirmado', sColor: 'bg-emerald-500 text-white' },
                              { cargo: 'Auxiliar de Cozinha', data: '19/07 às 17h', cand: '6 candidatos', profissional: 'Aguardando seleção', status: '2 pendentes', sColor: 'bg-amber-500 text-white' },
                              { cargo: 'Bartender', data: '20/07 às 19h', cand: '2 candidatos', profissional: 'Guilherme Castro', status: 'Em seleção', sColor: 'bg-brand-dark text-white' }
                            ].map((row, idx) => (
                              <tr key={idx} className="hover:bg-slate-50/50">
                                <td className="p-3 font-semibold text-slate-900">{row.cargo}</td>
                                <td className="p-3 text-slate-600">{row.data}</td>
                                <td className="p-3 text-slate-500 font-semibold">{row.cand}</td>
                                <td className="p-3 font-medium text-slate-700">{row.profissional}</td>
                                <td className="p-3">
                                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${row.sColor}`}>
                                    {row.status}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 2. ESCALAS & EQUIPE TAB */}
                {activeTab === 'agenda' && (
                  <motion.div
                    key="agenda"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-lg font-display font-bold text-slate-900">Grade Visual de Escalas</h3>
                      <p className="text-slate-500 text-xs">Acompanhe a assiduidade e a cobertura dos turnos de forma integrada.</p>
                    </div>

                    <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-4">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-slate-700">Escala Semanal (18/07 - 24/07)</span>
                        <span className="text-brand-light font-bold">100% Preenchido nos finais de semana</span>
                      </div>

                      {/* Weekday Visual grid */}
                      <div className="grid grid-cols-7 gap-3 text-center">
                        {['Sex', 'Sáb', 'Dom', 'Seg', 'Ter', 'Qua', 'Qui'].map((day, idx) => {
                          const isWeekend = idx < 3; // Mocking Sex Sáb Dom
                          return (
                            <div key={idx} className="bg-slate-50 p-3 rounded-lg border border-slate-150">
                              <span className={`text-[11px] font-bold ${isWeekend ? 'text-brand-dark' : 'text-slate-400'}`}>{day}</span>
                              <div className="mt-2 space-y-1">
                                <div className="bg-emerald-500 text-white text-[9px] py-0.5 rounded font-bold">2 G.</div>
                                <div className="bg-teal-600 text-white text-[9px] py-0.5 rounded font-bold">1 C.</div>
                                {isWeekend && <div className="bg-cyan-600 text-white text-[9px] py-0.5 rounded font-bold">1 B.</div>}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Check-in Logs */}
                      <div className="space-y-2 pt-2">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Acompanhamento de Presença Hoje</span>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 flex items-center justify-between text-xs">
                            <div className="flex items-center gap-2">
                              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
                              <span className="font-semibold text-slate-900">Marcos Santos (Salão)</span>
                            </div>
                            <span className="text-slate-500 font-mono">Check-in às 17:54 (Presencial)</span>
                          </div>
                          <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 flex items-center justify-between text-xs">
                            <div className="flex items-center gap-2">
                              <span className="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0 animate-pulse" />
                              <span className="font-semibold text-slate-900">Ana Paula Lima (Cozinha)</span>
                            </div>
                            <span className="text-slate-400 italic">Check-in pendente (Escala 19h)</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 3. FINANCEIRO & PIX TAB */}
                {activeTab === 'financeiro' && (
                  <motion.div
                    key="financeiro"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-lg font-display font-bold text-slate-900">Liquidação de Diárias via PIX</h3>
                      <p className="text-slate-500 text-xs">Pague todas as diárias do expediente de uma só vez, com segurança corporativa.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex flex-col justify-between">
                        <span className="text-[10px] text-slate-400 font-bold uppercase">A Pagar Hoje</span>
                        <h2 className="text-2xl font-bold text-slate-900 mt-2">R$ 510,00</h2>
                        <span className="text-[9px] text-slate-500 mt-1">Refere-se a 3 turnos concluídos</span>
                      </div>
                      <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex flex-col justify-between bg-brand-soft border-brand-light/20">
                        <span className="text-[10px] text-brand-dark font-bold uppercase">Pago este Mês</span>
                        <h2 className="text-2xl font-bold text-brand-dark mt-2">R$ 14.850,00</h2>
                        <span className="text-[9px] text-emerald-600 font-bold mt-1">✓ Sem falhas ou atrasos</span>
                      </div>
                      <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex flex-col justify-between">
                        <span className="text-[10px] text-slate-400 font-bold uppercase">Economia de Encargos</span>
                        <h2 className="text-2xl font-bold text-emerald-500 mt-2">R$ 6.200,00</h2>
                        <span className="text-[9px] text-slate-500 mt-1">Economizados comparado ao CLT extra</span>
                      </div>
                    </div>

                    <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm space-y-4">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-slate-700">Lote de Pagamentos em Aberto (18/07)</span>
                        <button className="bg-emerald-500 hover:bg-emerald-600 text-slate-900 text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-md">
                          <CheckCircle className="w-4 h-4" />
                          Liquidar Lote Completo (R$ 510)
                        </button>
                      </div>

                      {/* Visual list of batch details */}
                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg border border-slate-100">
                          <div>
                            <p className="font-semibold text-slate-900">Guilherme R. Santos (Bartender)</p>
                            <span className="text-[9px] text-slate-400">Banco Itaú · Chave PIX: guilherme@email.com</span>
                          </div>
                          <span className="font-bold text-slate-800">R$ 180,00</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg border border-slate-100">
                          <div>
                            <p className="font-semibold text-slate-900">Mariana P. Leite (Cozinha)</p>
                            <span className="text-[9px] text-slate-400">Banco Inter · Chave PIX: CPF ***.421.***-**</span>
                          </div>
                          <span className="font-bold text-slate-800">R$ 150,00</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg border border-slate-100">
                          <div>
                            <p className="font-semibold text-slate-900">Marcos R. Santos (Garçom)</p>
                            <span className="text-[9px] text-slate-400">Nubank · Chave PIX: celular (11) 98***-****</span>
                          </div>
                          <span className="font-bold text-slate-800">R$ 180,00</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 4. RELATÓRIOS & BI TAB */}
                {activeTab === 'relatorios' && (
                  <motion.div
                    key="relatorios"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-lg font-display font-bold text-slate-900">Análise de Desempenho & BI</h3>
                      <p className="text-slate-500 text-xs">Dados e inteligência para otimizar os custos de sua equipe extra.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm space-y-4">
                        <span className="text-xs font-bold text-slate-800">Distribuição de Gastos por Função</span>
                        <div className="space-y-3 pt-2">
                          {[
                            { label: 'Garçons (Salão)', perc: 45, valor: 'R$ 6.680', color: 'bg-brand-dark' },
                            { label: 'Cozinha', perc: 30, valor: 'R$ 4.450', color: 'bg-teal-600' },
                            { label: 'Barmans', perc: 15, valor: 'R$ 2.220', color: 'bg-emerald-500' },
                            { label: 'Higienização / Copa', perc: 10, valor: 'R$ 1.480', color: 'bg-slate-400' }
                          ].map((item, idx) => (
                            <div key={idx} className="space-y-1">
                              <div className="flex justify-between text-xs text-slate-600">
                                <span className="font-semibold">{item.label}</span>
                                <span className="font-mono">{item.valor} ({item.perc}%)</span>
                              </div>
                              <div className="h-2 w-full bg-slate-100 rounded-full">
                                <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.perc}%` }} />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex flex-col justify-between">
                        <span className="text-xs font-bold text-slate-800">KPIs de Recrutamento</span>
                        
                        <div className="space-y-4 py-4">
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-slate-500 font-semibold">Tempo médio de contratação</span>
                            <span className="font-bold text-emerald-600">11 minutos</span>
                          </div>
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-slate-500 font-semibold">Taxa de retenção/recorrência</span>
                            <span className="font-bold text-brand-dark">82%</span>
                          </div>
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-slate-500 font-semibold">Satisfação média do restaurante</span>
                            <span className="font-bold text-yellow-500">★ 4.93 / 5.0</span>
                          </div>
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-slate-500 font-semibold">NPS dos Diaristas</span>
                            <span className="font-bold text-slate-900">89 (Excelente)</span>
                          </div>
                        </div>

                        <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-[11px] text-slate-500 leading-normal">
                          ✓ A alta retenção (82%) indica que os mesmos profissionais de alta qualidade atendem o seu estabelecimento regularmente, minimizando tempos de treinamento de salão.
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Interactive Sandbox CTA Banner */}
        <div className="mt-12 bg-gradient-to-r from-brand-dark to-slate-900 text-white rounded-3xl p-8 max-w-5xl mx-auto shadow-xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-accent bg-brand-light/10 px-2.5 py-1 rounded-full border border-brand-accent/20">
              Teste em Tempo Real
            </span>
            <h3 className="text-xl font-display font-black tracking-tight">Quer simular uma operação real no Desktop?</h3>
            <p className="text-slate-300 text-sm max-w-xl">
              Clique no botão ao lado para abrir o nosso simulador administrativo interativo completo com dados fictícios de um restaurante real (Bistrô Chef). Publique vagas, faça escalas e simule pagamentos PIX!
            </p>
          </div>
          <button
            onClick={onOpenSimulator}
            className="bg-brand-light hover:bg-brand-accent text-slate-900 font-extrabold text-sm px-6 py-4 rounded-xl shadow-lg transition-all hover:scale-[1.02] flex items-center gap-2 whitespace-nowrap cursor-pointer"
            id="platform-cta-simulator-btn"
          >
            <Laptop className="w-5 h-5 text-slate-900" />
            Abrir Simulador de Gestão
          </button>
        </div>
      </div>

      {/* Dynamic Lightbox Zoom Modal for dashboards */}
      <AnimatePresence>
        {zoomModal && (
          <div id="zoom-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setZoomModal(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-5xl bg-white rounded-3xl overflow-hidden shadow-2xl z-10 p-6 md:p-8"
            >
              <button
                onClick={() => setZoomModal(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                id="close-zoom-btn"
              >
                fechar
              </button>

              <div className="mb-4">
                <span className="text-xs bg-brand-soft text-brand-dark px-3 py-1 rounded-full font-bold">Zoom de Detalhes da Plataforma</span>
                <h3 className="text-xl font-display font-extrabold text-slate-900 mt-2">
                  {tabs.find((t) => t.id === zoomModal)?.label} - Painel Administrativo Completo
                </h3>
              </div>

              {/* Duplicate actual panel into the zoomed state */}
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/60 max-h-[70vh] overflow-y-auto">
                {zoomModal === 'vagas' && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-white p-4 rounded-xl border border-slate-150 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">14</div>
                        <div>
                          <p className="text-[10px] text-slate-500 font-semibold uppercase">Vagas Publicadas</p>
                          <p className="text-sm font-bold text-slate-900">12 Confirmadas</p>
                        </div>
                      </div>
                      <div className="bg-white p-4 rounded-xl border border-slate-150 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center font-bold">2</div>
                        <div>
                          <p className="text-[10px] text-slate-500 font-semibold uppercase">Pendentes Seleção</p>
                          <p className="text-sm font-bold text-slate-900">18 Candidatos</p>
                        </div>
                      </div>
                      <div className="bg-white p-4 rounded-xl border border-slate-150 flex items-center gap-3 bg-brand-dark text-white">
                        <div className="w-10 h-10 rounded-lg bg-brand-light/20 text-brand-accent flex items-center justify-center font-bold">94%</div>
                        <div>
                          <p className="text-[10px] text-brand-accent font-semibold uppercase">Taxa de Ocupação</p>
                          <p className="text-sm font-bold">Média histórica alta</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white rounded-xl border border-slate-150 shadow-sm overflow-hidden">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-slate-100 text-slate-500 font-bold">
                            <th className="p-4">Função</th>
                            <th className="p-4">Data & Turno</th>
                            <th className="p-4">Candidatos</th>
                            <th className="p-4">Profissional Alocado</th>
                            <th className="p-4">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {[
                            { cargo: 'Garçom Extra (Salão)', data: 'Hoje às 18h', cand: '8 candidatos', profissional: 'Marcos R. Santos', status: 'Confirmado', sColor: 'bg-emerald-500 text-white' },
                            { cargo: 'Cozinheiro Líder', data: 'Amanhã às 11h', cand: '4 candidatos', profissional: 'Ana Paula Lima', status: 'Confirmado', sColor: 'bg-emerald-500 text-white' },
                            { cargo: 'Auxiliar de Cozinha', data: '19/07 às 17h', cand: '6 candidatos', profissional: 'Aguardando seleção', status: '2 pendentes', sColor: 'bg-amber-500 text-white' },
                            { cargo: 'Bartender', data: '20/07 às 19h', cand: '2 candidatos', profissional: 'Guilherme Castro', status: 'Em seleção', sColor: 'bg-brand-dark text-white' }
                          ].map((row, idx) => (
                            <tr key={idx} className="hover:bg-slate-50">
                              <td className="p-4 font-bold text-slate-900">{row.cargo}</td>
                              <td className="p-4 text-slate-600">{row.data}</td>
                              <td className="p-4 text-slate-500 font-semibold">{row.cand}</td>
                              <td className="p-4 font-semibold text-slate-700">{row.profissional}</td>
                              <td className="p-4">
                                <span className={`px-2 py-1 rounded text-[10px] font-bold ${row.sColor}`}>
                                  {row.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {zoomModal === 'agenda' && (
                  <div className="space-y-6">
                    <div className="bg-white p-6 rounded-xl border border-slate-150 space-y-4">
                      <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                        <span>Escala Semanal de Diaristas (Visualização Expandida)</span>
                        <span className="text-brand-light">Status: Equipe de Fim de Semana Alocada</span>
                      </div>
                      <div className="grid grid-cols-7 gap-3 text-center">
                        {['Sex', 'Sáb', 'Dom', 'Seg', 'Ter', 'Qua', 'Qui'].map((day, idx) => (
                          <div key={idx} className="bg-slate-100 p-4 rounded-xl border border-slate-200">
                            <span className="text-xs font-extrabold text-slate-800">{day}</span>
                            <div className="mt-3 space-y-1.5">
                              <div className="bg-emerald-500 text-white text-[10px] py-1 rounded font-bold">2 Garçons</div>
                              <div className="bg-teal-600 text-white text-[10px] py-1 rounded font-bold">1 Cozinheiro</div>
                              <div className="bg-cyan-600 text-white text-[10px] py-1 rounded font-bold">1 Bartender</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {zoomModal === 'financeiro' && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="bg-white p-5 rounded-xl border border-slate-150">
                        <span className="text-[10px] text-slate-400 font-bold uppercase">A Pagar Hoje</span>
                        <h2 className="text-2xl font-bold text-slate-900 mt-2">R$ 510,00</h2>
                      </div>
                      <div className="bg-white p-5 rounded-xl border border-slate-150 bg-brand-soft">
                        <span className="text-[10px] text-brand-dark font-bold uppercase">Pago este Mês</span>
                        <h2 className="text-2xl font-bold text-brand-dark mt-2">R$ 14.850,00</h2>
                      </div>
                      <div className="bg-white p-5 rounded-xl border border-slate-150">
                        <span className="text-[10px] text-slate-400 font-bold uppercase">Economia Gerada</span>
                        <h2 className="text-2xl font-bold text-emerald-500 mt-2">R$ 6.200,00</h2>
                      </div>
                    </div>
                  </div>
                )}

                {zoomModal === 'relatorios' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white p-5 rounded-xl border border-slate-150 space-y-4">
                      <span className="text-xs font-bold text-slate-800">Distribuição de Gastos por Função</span>
                      <div className="space-y-3 pt-2">
                        {[
                          { label: 'Garçons (Salão)', perc: 45, valor: 'R$ 6.680', color: 'bg-brand-dark' },
                          { label: 'Cozinha', perc: 30, valor: 'R$ 4.450', color: 'bg-teal-600' },
                          { label: 'Barmans', perc: 15, valor: 'R$ 2.220', color: 'bg-emerald-500' },
                          { label: 'Higienização / Copa', perc: 10, valor: 'R$ 1.480', color: 'bg-slate-400' }
                        ].map((item, idx) => (
                          <div key={idx} className="space-y-1">
                            <div className="flex justify-between text-xs text-slate-600">
                              <span className="font-semibold">{item.label}</span>
                              <span className="font-mono">{item.valor} ({item.perc}%)</span>
                            </div>
                            <div className="h-2 w-full bg-slate-100 rounded-full">
                              <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.perc}%` }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
