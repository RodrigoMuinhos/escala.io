import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutDashboard,
  Briefcase,
  Calendar,
  Users,
  ClipboardCheck,
  MessageSquare,
  Wallet,
  BarChart3,
  Building,
  Settings,
  Plus,
  Search,
  Bell,
  CheckCircle2,
  X,
  Star,
  DollarSign,
  ChevronRight,
  TrendingUp,
  MapPin,
  Clock,
  ThumbsUp,
  Phone,
  SlidersHorizontal,
  ArrowRight,
  AlertCircle,
  FileText,
  UserCheck,
  Zap,
  Info
} from 'lucide-react';

interface PresentationSimulatorProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PresentationSimulator({ isOpen, onClose }: PresentationSimulatorProps) {
  const [activeMenu, setActiveMenu] = useState<
    'dashboard' | 'vagas' | 'escalas' | 'diaristas' | 'contratacoes' | 'avaliacoes' | 'mensagens' | 'financeiro' | 'relatorios' | 'empresa' | 'configuracoes'
  >('dashboard');
  
  // Toggle between staffing status and financial control
  const [isFinancialMode, setIsFinancialMode] = useState(false);
  
  // Interactive Simulation States
  const [showNotification, setShowNotification] = useState<string | null>(null);
  const [vagas, setVagas] = useState([
    { id: 1, cargo: 'Garçom', local: 'Aldeota, Fortaleza', cand: 8, status: 'Aberta', data: '13/05/2025', sal: 'R$ 180,00', exp: 'Min. 3 meses', selected: true },
    { id: 2, cargo: 'Aux. de Cozinha', local: 'Meireles, Fortaleza', cand: 5, status: 'Aberta', data: '14/05/2025', sal: 'R$ 160,00', exp: 'Min. 6 meses', selected: false },
    { id: 3, cargo: 'Barman', local: 'Cocó, Fortaleza', cand: 12, status: 'Aberta', data: '16/05/2025', sal: 'R$ 200,00', exp: 'Min. 6 meses', selected: false },
    { id: 4, cargo: 'Churrasqueiro', local: 'Eusébio, CE', cand: 3, status: 'Aberta', data: '17/05/2025', sal: 'R$ 220,00', exp: 'Min. 1 ano', selected: false },
    { id: 5, cargo: 'Garçom', local: 'Parangaba, Fortaleza', cand: 6, status: 'Aberta', data: '18/05/2025', sal: 'R$ 180,00', exp: 'Min. 3 meses', selected: false }
  ]);
  
  const [diaristas, setDiaristas] = useState([
    { id: '101', name: 'Lucas Ferreira', rating: 4.9, reviewCount: 128, location: 'Aldeota, Fortaleza', exp: '3 anos', specialty: 'Garçom', fee: 'R$ 180,00', status: 'Disponível', avatarBg: 'bg-indigo-600', docRg: 'Válido', docCpf: 'Válido', docRes: 'Válido' },
    { id: '102', name: 'Mariana Santos', rating: 4.8, reviewCount: 96, location: 'Meireles, Fortaleza', exp: '2 anos', specialty: 'Aux. de Cozinha', fee: 'R$ 160,00', status: 'Disponível', avatarBg: 'bg-emerald-600', docRg: 'Válido', docCpf: 'Válido', docRes: 'Válido' },
    { id: '103', name: 'Rafael Costa', rating: 4.7, reviewCount: 87, location: 'Cocó, Fortaleza', exp: '4 anos', specialty: 'Barman', fee: 'R$ 200,00', status: 'Trabalhando', avatarBg: 'bg-amber-600', docRg: 'Válido', docCpf: 'Válido', docRes: 'Válido' },
    { id: '104', name: 'Juliana Alves', rating: 4.9, reviewCount: 142, location: 'Aldeota, Fortaleza', exp: '3 anos', specialty: 'Garçom', fee: 'R$ 180,00', status: 'Disponível', avatarBg: 'bg-purple-600', docRg: 'Válido', docCpf: 'Válido', docRes: 'Válido' },
    { id: '105', name: 'Pedro Henrique', rating: 4.8, reviewCount: 56, location: 'Eusébio, CE', exp: '5 anos', specialty: 'Churrasqueiro', fee: 'R$ 220,00', status: 'Disponível', avatarBg: 'bg-teal-600', docRg: 'Válido', docCpf: 'Válido', docRes: 'Válido' }
  ]);
  const [selectedDiaristaId, setSelectedDiaristaId] = useState<string>('101');

  const [settings, setSettings] = useState({
    aprovacao: true,
    avaliacoes: true,
    multiplas: true,
    mensagens: true,
    cancelamento: false
  });

  const [contratacoes, setContratacoes] = useState([
    { id: 'c1', name: 'Lucas Ferreira', cargo: 'Garçom', data: 'Hoje', hora: '18:00 - 00:00', valor: 'R$ 180,00', status: 'Concluída', pago: false },
    { id: 'c2', name: 'Mariana Santos', cargo: 'Aux. de Cozinha', data: 'Hoje', hora: '09:00 - 17:00', valor: 'R$ 160,00', status: 'Concluída', pago: false },
    { id: 'c3', name: 'Rafael Costa', cargo: 'Barman', data: 'Ontem', hora: '19:00 - 03:00', valor: 'R$ 200,00', status: 'Concluída', pago: true },
    { id: 'c4', name: 'Juliana Alves', cargo: 'Garçom', data: 'Ontem', hora: '18:00 - 00:00', valor: 'R$ 180,00', status: 'Concluída', pago: true },
    { id: 'c5', name: 'Pedro Henrique', cargo: 'Churrasqueiro', data: 'Ontem', hora: '12:00 - 20:00', valor: 'R$ 220,00', status: 'Concluída', pago: true }
  ]);

  const [reviews, setReviews] = useState([
    { id: 'r1', name: 'Lucas Ferreira', specialty: 'Garçom', rating: 5, comment: 'Excelente postura técnica, atendeu as mesas do salão VIP com extrema agilidade e simpatia. Altamente recomendado.', date: 'Hoje' },
    { id: 'r2', name: 'Mariana Santos', specialty: 'Aux. de Cozinha', rating: 5, comment: 'Muito focada, higiênica e rápida na preparação de pratos quentes. Ajudou a manter o fluxo excelente em noite lotada.', date: 'Ontem' },
    { id: 'r3', name: 'Juliana Alves', specialty: 'Garçom', rating: 5, comment: 'Excelente pontualidade e dedicação nas mesas externas. Resolveu um atrito com cliente de forma muito cortês.', date: '11/05/2026' },
    { id: 'r4', name: 'Pedro Henrique', specialty: 'Churrasqueiro', rating: 5, comment: 'Grelhou os cortes nobres perfeitamente, ambiente de churrasqueira limpo do início ao fim.', date: '09/05/2026' }
  ]);

  const [chatContacts, setChatContacts] = useState([
    { id: 'Lucas', name: 'Lucas Ferreira', specialty: 'Garçom', online: true, avatarBg: 'bg-indigo-600', unread: 1 },
    { id: 'Mariana', name: 'Mariana Santos', specialty: 'Aux. de Cozinha', online: true, avatarBg: 'bg-emerald-600', unread: 0 },
    { id: 'Rafael', name: 'Rafael Costa', specialty: 'Barman', online: false, avatarBg: 'bg-amber-600', unread: 0 }
  ]);

  const [activeContactId, setActiveContactId] = useState('Lucas');
  const [typedMessage, setTypedMessage] = useState('');
  const [messages, setMessages] = useState<Record<string, Array<{ sender: 'me' | 'them', text: string, time: string }>>>({
    Lucas: [
      { sender: 'them', text: 'Boa tarde, Carolina! Tudo bem? Vi que fui escalado para o turno de amanhã às 18:00.', time: '14:20' },
      { sender: 'me', text: 'Olá, Lucas! Tudo bem por aqui. Confirmado, precisamos de você no salão VIP amanhã. Contamos com sua pontualidade!', time: '14:30' },
      { sender: 'them', text: 'Com certeza! Já estou com o uniforme preto alinhado e chego 15 minutos antes para o briefing.', time: '14:32' }
    ],
    Mariana: [
      { sender: 'them', text: 'Oi, Carolina! Deixei a praça de sobremesas toda higienizada e organizada antes do checkout.', time: 'Ontem' },
      { sender: 'me', text: 'Excelente, Mariana! O trabalho na praça ontem foi impecável. Já liberamos seu PIX!', time: 'Ontem' }
    ],
    Rafael: [
      { sender: 'them', text: 'Olá! Qual o padrão de coqueteleira que vocês usam na bancada do Bistrô?', time: '09/05' },
      { sender: 'me', text: 'Usamos coqueteleira de 3 peças em inox de 750ml, temos 4 kits completos disponíveis para seu uso.', time: '09/05' }
    ]
  });

  const [newVacancyModal, setNewVacancyModal] = useState(false);
  const [newCargo, setNewCargo] = useState('');
  const [newLocal, setNewLocal] = useState('Aldeota, Fortaleza');
  const [newValor, setNewValor] = useState('R$ 180,00');

  const handleCreateVacancy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCargo) return;
    const newVacancy = {
      id: vagas.length + 1,
      cargo: newCargo,
      local: newLocal,
      cand: 0,
      status: 'Aberta',
      data: 'Hoje',
      sal: newValor,
      exp: 'Min. 3 meses',
      selected: false
    };
    setVagas([newVacancy, ...vagas]);
    setNewVacancyModal(false);
    setNewCargo('');
    triggerToast('Vaga de ' + newCargo + ' publicada com sucesso para toda a rede!');
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedMessage.trim()) return;
    setMessages(prev => ({
      ...prev,
      [activeContactId]: [
        ...prev[activeContactId],
        { sender: 'me', text: typedMessage.trim(), time: 'Agora' }
      ]
    }));
    setTypedMessage('');
    triggerToast('Mensagem enviada com sucesso!');
  };

  const handleToggleSetting = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
    triggerToast('Configuração de sistema atualizada!');
  };

  const triggerToast = (msg: string) => {
    setShowNotification(msg);
    setTimeout(() => {
      setShowNotification(null);
    }, 4000);
  };

  const handleSimulatePayment = (id: string) => {
    setContratacoes(prev => prev.map(c => c.id === id ? { ...c, pago: true } : c));
    triggerToast('Pagamento PIX de diária liquidado instantaneamente com sucesso!');
  };

  const handleSimulatePaymentAll = () => {
    setContratacoes(prev => prev.map(c => ({ ...c, pago: true })));
    triggerToast('Lote completo de diárias liquidado via PIX com sucesso!');
  };

  const selectedDiarista = diaristas.find(d => d.id === selectedDiaristaId) || diaristas[0];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-md z-50 flex flex-col overflow-hidden animate-fadeIn">
      {/* Simulation Info Toolbar */}
      <div className="bg-gradient-to-r from-brand-dark via-slate-900 to-slate-900 px-6 py-3.5 flex flex-wrap items-center justify-between border-b border-slate-800 text-white gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-accent bg-brand-light/10 px-2 py-0.5 rounded border border-brand-accent/20">
                Modo Demonstrativo
              </span>
              <h2 className="text-sm font-semibold tracking-tight">Simulador Escala Gestão (Bistrô Chef)</h2>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">Experimente em tempo real a interface que o seu restaurante utilizará para gerenciar profissionais parceiros e staff de apoio.</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right hidden md:block">
            <p className="text-[10px] text-slate-400 font-mono">Bistrô Chef Ltda</p>
            <p className="text-xs text-brand-accent font-semibold">Plano Profissional Ativo</p>
          </div>
          <button
            onClick={onClose}
            className="bg-rose-500/10 hover:bg-rose-500 hover:text-white text-rose-400 text-xs font-bold px-4 py-2 rounded-xl transition-all duration-200 border border-rose-500/20 flex items-center gap-1.5 shadow-md"
            id="exit-simulator-btn"
          >
            <X className="w-4 h-4" />
            Sair da Apresentação
          </button>
        </div>
      </div>

      {/* Main Sandbox Workspace Layout */}
      <div className="flex-1 flex overflow-hidden bg-slate-100">
        
        {/* Left Sidebar Menu (Identical to Screenshots) */}
        <aside className="w-64 bg-[#062C22] text-slate-200 p-5 border-r border-emerald-950/20 flex flex-col justify-between shrink-0 hidden lg:flex">
          <div className="space-y-6">
            <div className="flex items-center gap-2.5 px-2">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0">
                <svg className="w-9 h-9" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="20" cy="20" r="18" fill="#00a266" />
                  <circle cx="20" cy="20" r="12" fill="none" stroke="white" strokeWidth="2.5" />
                  <circle cx="20" cy="20" r="6" fill="white" />
                </svg>
              </div>
              <div>
                <span className="text-lg font-black text-white tracking-tight leading-none block">escala.io</span>
                <p className="text-[10px] text-emerald-400 font-medium tracking-wide uppercase mt-0.5">Painel da Empresa</p>
              </div>
            </div>

            <nav className="space-y-1 max-h-[50vh] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-emerald-800">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
                { id: 'vagas', label: 'Vagas', icon: Briefcase },
                { id: 'escalas', label: 'Escalas e Agenda', icon: Calendar },
                { id: 'diaristas', label: 'Profissionais', icon: Users },
                { id: 'contratacoes', label: 'Contratações', icon: ClipboardCheck },
                { id: 'avaliacoes', label: 'Avaliações', icon: Star },
                { id: 'mensagens', label: 'Mensagens', icon: MessageSquare, badge: '12' },
                { id: 'financeiro', label: 'Financeiro', icon: Wallet },
                { id: 'relatorios', label: 'Relatórios', icon: BarChart3 },
                { id: 'empresa', label: 'Minha Empresa', icon: Building },
                { id: 'configuracoes', label: 'Configurações', icon: Settings }
              ].map((item) => {
                const Icon = item.icon;
                const isActive = activeMenu === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveMenu(item.id as any)}
                    className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between cursor-pointer transition-all duration-150 ${
                      isActive 
                        ? 'bg-[#00a266] text-white shadow-md font-semibold' 
                        : 'hover:bg-white/5 hover:text-white text-emerald-100/70'
                    }`}
                    id={`sidebar-item-${item.id}`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-emerald-500/70'}`} />
                      <span>{item.label}</span>
                    </div>
                    {item.badge && (
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${isActive ? 'bg-white/20 text-white' : 'bg-emerald-950 text-emerald-400'}`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="space-y-4">
            {/* Plano Profissional Card */}
            <div className="bg-[#042018]/60 p-4 rounded-2xl border border-emerald-900/20">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  Plano Profissional
                </span>
              </div>
              <p className="text-[11px] text-slate-200 font-medium">Sua empresa está no plano Profissional.</p>
              <button 
                onClick={() => triggerToast('Acessando configurações do plano...')}
                className="w-full mt-3 py-2 bg-[#00a266] hover:bg-[#008c58] text-white font-extrabold rounded-xl text-[10px] transition-all"
              >
                Gerenciar plano
              </button>
            </div>

            {/* WhatsApp Support Section */}
            <div className="bg-[#042018]/40 p-4 rounded-2xl border border-emerald-900/20 flex items-center justify-between gap-2.5">
              <div className="space-y-0.5">
                <p className="text-[11px] font-black text-white">Precisa de ajuda?</p>
                <p className="text-[10px] text-slate-400 leading-snug">Fale com nosso suporte pelo WhatsApp.</p>
              </div>
              <a 
                href="https://wa.me/5585997254989" 
                target="_blank" 
                referrerPolicy="no-referrer"
                className="w-9 h-9 rounded-full bg-[#25d366] hover:bg-[#20ba5a] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform shrink-0"
              >
                <Phone className="w-4 h-4 text-white fill-white" />
              </a>
            </div>
          </div>
        </aside>

        {/* Workspace Central Content (Deep off-white aesthetic) */}
        <main className="flex-1 overflow-y-auto relative bg-[#f8fafc] flex flex-col min-h-0">
          
          {/* PERSISTENT GLOBAL HEADER BAR (Identical to mockup) */}
          <header className="sticky top-0 bg-[#f8fafc]/95 backdrop-blur-md z-20 px-6 py-4 border-b border-slate-200/60 flex items-center justify-between flex-wrap gap-4 shrink-0">
            {/* Left: Greeting depending on active tab */}
            <div>
              <h1 className="text-xl font-display font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
                {activeMenu === 'dashboard' && 'Olá, Carolina! 👋'}
                {activeMenu === 'vagas' && 'Gestão de Vagas 💼'}
                {activeMenu === 'escalas' && 'Escalas & Agenda 📅'}
                {activeMenu === 'diaristas' && 'Profissionais Homologados 👥'}
                {activeMenu === 'contratacoes' && 'Contratações e PIX ⚡'}
                {activeMenu === 'avaliacoes' && 'Avaliações de Desempenho ⭐'}
                {activeMenu === 'mensagens' && 'Mensagens do Suporte 💬'}
                {activeMenu === 'financeiro' && 'Fluxo Financeiro 💰'}
                {activeMenu === 'relatorios' && 'Relatórios Operacionais 📊'}
                {activeMenu === 'empresa' && 'Configurações de Filiais 🏢'}
                {activeMenu === 'configuracoes' && 'Configurações de Regras ⚙️'}
              </h1>
              <p className="text-slate-500 text-xs mt-0.5">
                {activeMenu === 'dashboard' && 'Aqui está o resumo da sua operação hoje.'}
                {activeMenu === 'vagas' && 'Acompanhe e publique novas escalas de profissionais.'}
                {activeMenu === 'escalas' && 'Visualize a cobertura operacional e furos evitados.'}
                {activeMenu === 'diaristas' && 'Consulte perfis com documentação e avaliações validadas.'}
                {activeMenu === 'contratacoes' && 'Efetue pagamentos instantâneos via lote PIX.'}
                {activeMenu === 'avaliacoes' && 'Veja o feedback de qualidade dos profissionais em tempo real.'}
                {activeMenu === 'mensagens' && 'Converse com seus profissionais cadastrados.'}
                {activeMenu === 'financeiro' && 'Demonstrativo de custos e retorno financeiro.'}
                {activeMenu === 'relatorios' && 'Gráficos de lucros, retorno e eficiência operacional.'}
                {activeMenu === 'empresa' && 'Gerencie unidades e gestores da rede.'}
                {activeMenu === 'configuracoes' && 'Defina parâmetros operacionais e regras de contratação.'}
              </p>
            </div>

            {/* Right: Search, Notification Bell, User profile, and Context actions */}
            <div className="flex items-center gap-4">
              {/* Context Actions (Nova Vaga / Agendar Escala) shown directly in header for quick access */}
              {activeMenu === 'dashboard' && (
                <div className="flex items-center gap-2 mr-2">
                  <button 
                    onClick={() => setNewVacancyModal(true)}
                    className="bg-[#091a16] hover:bg-slate-800 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-md flex items-center gap-2 transition-all cursor-pointer"
                    id="dashboard-new-vacancy-btn"
                  >
                    <Plus className="w-4 h-4 text-[#00a266] shrink-0" />
                    <span>Nova vaga</span>
                  </button>
                  <button 
                    onClick={() => setActiveMenu('escalas')}
                    className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-bold px-4 py-2 rounded-xl shadow-sm transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>Agendar escala</span>
                  </button>
                </div>
              )}

              {/* Search input bar */}
              <div className="relative hidden md:block">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input 
                  type="text" 
                  placeholder="Buscar profissionais, vagas..." 
                  className="bg-white border border-slate-200 rounded-xl pl-9 pr-12 py-2 text-xs focus:outline-none focus:border-emerald-500 w-60 shadow-sm"
                  onClick={() => triggerToast('Pesquisa rápida ativada!')}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 bg-slate-100 text-[10px] text-slate-400 font-mono px-1.5 py-0.5 rounded border border-slate-200">
                  ⌘ K
                </span>
              </div>

              {/* Notification Bell with red badge */}
              <button 
                onClick={() => triggerToast('Acessando central de notificações...')}
                className="relative p-2 text-slate-500 hover:text-slate-900 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all shadow-sm"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white rounded-full text-[9px] font-black flex items-center justify-center">
                  8
                </span>
              </button>

              {/* User profile with dropdown */}
              <div 
                onClick={() => triggerToast('Acessando perfil de Carolina M.')}
                className="flex items-center gap-2.5 bg-white border border-slate-200 rounded-xl px-3 py-1.5 hover:bg-slate-50 transition-all cursor-pointer shadow-sm"
              >
                <div className="text-right hidden sm:block">
                  <p className="text-[11px] font-extrabold text-slate-900 leading-none">Bistrô Chef</p>
                  <p className="text-[9px] text-slate-400 mt-0.5 leading-none">Carolina M.</p>
                </div>
                {/* Beautiful chef avatar */}
                <div className="w-8 h-8 rounded-full overflow-hidden bg-emerald-100 border border-emerald-200 flex items-center justify-center text-xs font-bold text-emerald-800">
                  <img 
                    src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=120" 
                    alt="Carolina M." 
                    className="w-full h-full object-cover" 
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as any).style.display = 'none';
                    }}
                  />
                  <span>CM</span>
                </div>
              </div>
            </div>
          </header>

          <div className="flex-1 p-6 md:p-8">
            <AnimatePresence mode="wait">
              {/* 1. INTERACTIVE DASHBOARD SCREEN */}
              {activeMenu === 'dashboard' && (
                <motion.div
                  key="dashboard"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-6"
                >
                  {/* Interactive Presentation View Switcher (M&A / Investor vs Operation) */}
                  <div className="bg-emerald-50/70 p-1.5 rounded-2xl border border-emerald-200/50 flex items-center justify-between flex-wrap gap-4">
                    <div className="flex items-center gap-2.5 pl-2.5 py-1">
                      <span className="flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00a266] opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00a266]"></span>
                      </span>
                      <p className="text-xs font-black text-[#042018]">Ambiente Demonstrativo Interativo</p>
                    </div>
                    <div className="bg-white rounded-xl border border-emerald-200 p-0.5 flex">
                      <button
                        onClick={() => {
                          setIsFinancialMode(false);
                          triggerToast('Modo de Visualização: Painel Operacional Ativo');
                        }}
                        className={`px-4 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                          !isFinancialMode 
                            ? 'bg-[#00a266] text-white shadow-sm' 
                            : 'text-slate-500 hover:text-slate-900 bg-transparent'
                        }`}
                      >
                        Visão Operacional (Bistrô)
                      </button>
                      <button
                        onClick={() => {
                          setIsFinancialMode(true);
                          triggerToast('Modo de Visualização: Custos e pagamentos da operação');
                        }}
                        className={`px-4 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                          isFinancialMode 
                            ? 'bg-[#00a266] text-white shadow-sm' 
                            : 'text-slate-500 hover:text-slate-900 bg-transparent'
                        }`}
                      >
                        Visão Financeira (Custos)
                      </button>
                    </div>
                  </div>

                  {/* Dynamic KPI Metrics Row (Changes based on selected mode) */}
                  {!isFinancialMode ? (
                    /* High Fidelity Platform KPIs (Carolina M. Bistro View) */
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                      {/* KPI 1 */}
                      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#00a266] flex items-center justify-center shrink-0">
                          <Users className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Diaristas ativos</p>
                          <p className="text-2xl font-black text-slate-900 tracking-tight mt-0.5">28</p>
                          <span className="text-[10px] text-emerald-500 font-bold flex items-center gap-0.5 mt-0.5">
                            <TrendingUp className="w-3.5 h-3.5" /> +12% vs mês passado
                          </span>
                        </div>
                      </div>

                      {/* KPI 2 */}
                      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                          <Briefcase className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Vagas publicadas</p>
                          <p className="text-2xl font-black text-slate-900 tracking-tight mt-0.5">14</p>
                          <span className="text-[10px] text-emerald-500 font-bold flex items-center gap-0.5 mt-0.5">
                            <TrendingUp className="w-3.5 h-3.5" /> +7% vs mês passado
                          </span>
                        </div>
                      </div>

                      {/* KPI 3 */}
                      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                          <ClipboardCheck className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Diárias concluídas</p>
                          <p className="text-2xl font-black text-slate-900 tracking-tight mt-0.5">142</p>
                          <span className="text-[10px] text-emerald-500 font-bold flex items-center gap-0.5 mt-0.5">
                            <TrendingUp className="w-3.5 h-3.5" /> +18% vs mês passado
                          </span>
                        </div>
                      </div>

                      {/* KPI 4 */}
                      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                          <DollarSign className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Gasto com diárias</p>
                          <p className="text-2xl font-black text-slate-900 tracking-tight mt-0.5">R$ 18.730,50</p>
                          <span className="text-[10px] text-emerald-500 font-bold flex items-center gap-0.5 mt-0.5">
                            <TrendingUp className="w-3.5 h-3.5 rotate-180" /> -8% vs mês passado
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Financial indicators used in the restaurant operation */
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                      {/* KPI 1 */}
                      <div className="bg-[#091a16] p-5 rounded-2xl border border-emerald-950 shadow-lg flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-[#00a266]/20 text-[#00a266] flex items-center justify-center shrink-0">
                          <Zap className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">Gasto com extras no mês</p>
                          <p className="text-2xl font-black text-white tracking-tight mt-0.5">R$ 18.730,50</p>
                          <span className="text-[10px] text-emerald-400 font-medium block mt-0.5">
                            142 diárias concluídas
                          </span>
                        </div>
                      </div>

                      {/* KPI 2 */}
                      <div className="bg-[#091a16] p-5 rounded-2xl border border-emerald-950 shadow-lg flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-[#00a266]/20 text-[#00a266] flex items-center justify-center shrink-0">
                          <ThumbsUp className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">Custo médio por diária</p>
                          <p className="text-2xl font-black text-white tracking-tight mt-0.5">R$ 131,90</p>
                          <span className="text-[10px] text-emerald-400 font-medium block mt-0.5">
                            Considerando os turnos concluídos
                          </span>
                        </div>
                      </div>

                      {/* KPI 3 */}
                      <div className="bg-[#091a16] p-5 rounded-2xl border border-emerald-950 shadow-lg flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-[#00a266]/20 text-[#00a266] flex items-center justify-center shrink-0">
                          <AlertCircle className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">Pagamentos pendentes</p>
                          <p className="text-2xl font-black text-white tracking-tight mt-0.5">R$ 2.460,00</p>
                          <span className="text-[10px] text-emerald-400 font-medium block mt-0.5">
                            18 diárias aguardando liberação
                          </span>
                        </div>
                      </div>

                      {/* KPI 4 */}
                      <div className="bg-[#091a16] p-5 rounded-2xl border border-emerald-950 shadow-lg flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-[#00a266]/20 text-[#00a266] flex items-center justify-center shrink-0">
                          <TrendingUp className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">Orçamento disponível</p>
                          <p className="text-2xl font-black text-white tracking-tight mt-0.5">R$ 5.269,50</p>
                          <span className="text-[10px] text-emerald-400 font-medium block mt-0.5">
                            22% do limite mensal restante
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Dashboard Chart and Recent Activities Row */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Visual Chart Graphic (100% Custom high-fidelity bezier line chart) */}
                    <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
                      <div className="flex justify-between items-center flex-wrap gap-2">
                        <div>
                          <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider">Visão geral</h3>
                          <p className="text-sm font-extrabold text-slate-800 mt-0.5">Fluxo de Escalas Atendidas nos Últimos 7 Dias</p>
                        </div>
                        <div className="flex items-center gap-4 text-xs font-bold text-slate-500">
                          <span className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#00a266]" /> Diárias concluídas
                          </span>
                          <span className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#cbd5e1]" /> Vagas publicadas
                          </span>
                        </div>
                      </div>

                      {/* Vector line chart illustration */}
                      <div className="pt-4 h-64 w-full relative">
                        {/* Custom SVG line chart */}
                        <svg className="w-full h-48 overflow-visible" viewBox="0 0 700 200" preserveAspectRatio="none">
                          <defs>
                            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#00a266" stopOpacity="0.2"/>
                              <stop offset="100%" stopColor="#00a266" stopOpacity="0.0"/>
                            </linearGradient>
                          </defs>

                          {/* Grid lines */}
                          <line x1="0" y1="40" x2="700" y2="40" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4 4" />
                          <line x1="0" y1="80" x2="700" y2="80" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4 4" />
                          <line x1="0" y1="120" x2="700" y2="120" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4 4" />
                          <line x1="0" y1="160" x2="700" y2="160" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4 4" />

                          {/* SVG Path for Vagas (grey line) */}
                          <path 
                            d="M 50 140 Q 150 110 250 130 T 450 150 T 650 120" 
                            fill="none" 
                            stroke="#cbd5e1" 
                            strokeWidth="2.5" 
                            strokeLinecap="round"
                          />

                          {/* SVG Path and Gradient Area for Diárias (green line) */}
                          <path 
                            d="M 50 110 Q 150 60 250 90 T 450 70 T 650 45" 
                            fill="none" 
                            stroke="#00a266" 
                            strokeWidth="3.5" 
                            strokeLinecap="round"
                          />
                          <path 
                            d="M 50 110 Q 150 60 250 90 T 450 70 T 650 45 L 650 200 L 50 200 Z" 
                            fill="url(#chartGradient)" 
                          />

                          {/* Data point indicators */}
                          <circle cx="250" cy="90" r="5" fill="#00a266" stroke="white" strokeWidth="1.5" />
                          <circle cx="450" cy="70" r="5" fill="#00a266" stroke="white" strokeWidth="1.5" />
                          <circle cx="650" cy="45" r="6" fill="#00a266" stroke="white" strokeWidth="2" />
                        </svg>

                        {/* Chart labels bottom */}
                        <div className="absolute bottom-0 inset-x-0 flex justify-between text-[10px] text-slate-400 font-bold px-4">
                          <span>06 Mai</span>
                          <span>07 Mai</span>
                          <span>08 Mai</span>
                          <span>09 Mai</span>
                          <span>10 Mai</span>
                          <span>11 Mai</span>
                          <span>12 Mai (Hoje)</span>
                        </div>
                      </div>
                    </div>

                    {/* Contratações Recentes & Notificações Column */}
                    <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider">Contratações Recentes</h3>
                          <button onClick={() => setActiveMenu('contratacoes')} className="text-[10px] text-[#00a266] font-extrabold hover:underline">Ver todas</button>
                        </div>

                        <div className="space-y-3">
                          {[
                            { name: 'Lucas Ferreira', specialty: 'Garçom', time: 'Hoje, 12:30', status: 'Confirmado', avatarBg: 'bg-indigo-600' },
                            { name: 'Mariana Santos', specialty: 'Aux. de Cozinha', time: 'Hoje, 11:08', status: 'Confirmado', avatarBg: 'bg-emerald-600' },
                            { name: 'Rafael Costa', specialty: 'Barman', time: 'Ontem, 22:15', status: 'Em andamento', avatarBg: 'bg-amber-600' },
                            { name: 'Juliana Alves', specialty: 'Garçom', time: 'Ontem, 18:40', status: 'Concluído', avatarBg: 'bg-purple-600' },
                            { name: 'Pedro Henrique', specialty: 'Churrasqueiro', time: 'Ontem, 16:22', status: 'Concluído', avatarBg: 'bg-teal-600' }
                          ].map((hire, index) => (
                            <div key={index} className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                              <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-full ${hire.avatarBg} text-white flex items-center justify-center font-bold text-[10px]`}>
                                  {hire.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div>
                                  <p className="text-xs font-extrabold text-slate-900 leading-none">{hire.name}</p>
                                  <p className="text-[10px] text-slate-400 mt-1 leading-none">{hire.specialty} · {hire.time}</p>
                                </div>
                              </div>
                              <span className={`px-2 py-0.5 rounded-full text-[9px] font-black ${
                                hire.status === 'Confirmado' ? 'bg-emerald-500 text-white' :
                                hire.status === 'Em andamento' ? 'bg-indigo-500 text-white' :
                                'bg-emerald-100 text-emerald-800 border border-emerald-200'
                              }`}>
                                {hire.status}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Row 3 - Vagas Abertas & Escala do Dia */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Vagas Abertas Table list */}
                    <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
                      <div className="flex justify-between items-center">
                        <h3 className="text-sm font-black text-slate-900">Vagas Abertas</h3>
                        <button onClick={() => setActiveMenu('vagas')} className="text-xs font-black text-[#00a266] hover:underline flex items-center gap-1">
                          Ver todas as vagas <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead>
                            <tr className="border-b border-slate-100 text-slate-400 font-extrabold uppercase text-[9px] tracking-wider">
                              <th className="py-2.5">Cargo / Setor</th>
                              <th className="py-2.5">Data & Turno</th>
                              <th className="py-2.5">Candidatos</th>
                              <th className="py-2.5 text-right">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {vagas.slice(0, 4).map((job) => (
                              <tr key={job.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="py-3">
                                  <p className="font-extrabold text-slate-900">{job.cargo}</p>
                                  <p className="text-[10px] text-slate-400 mt-0.5">{job.local}</p>
                                </td>
                                <td className="py-3 text-slate-600 font-medium">
                                  {job.data}
                                  <p className="text-[10px] text-slate-400 mt-0.5">18:00 - 00:00</p>
                                </td>
                                <td className="py-3 font-bold text-slate-900">
                                  {job.cand} inscritos
                                </td>
                                <td className="py-3 text-right">
                                  <span className="px-2 py-0.5 rounded-full text-[9px] font-black bg-emerald-500/10 text-emerald-600">
                                    Aberta
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Escala de Hoje Card with live Check-ins */}
                    <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
                      <div className="flex justify-between items-center">
                        <h3 className="text-sm font-black text-slate-900">Escala do Dia de Hoje</h3>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-emerald-500/10 text-emerald-600">
                          3/3 Coberturas Ativas
                        </span>
                      </div>

                      <div className="space-y-3">
                        {[
                          { time: '18:00 - 00:00', role: 'Garçom Extra', name: 'Lucas Ferreira', checkin: '✓ Check-in 17:54 (Presencial GPS)', status: 'Trabalhando' },
                          { time: '09:00 - 17:00', role: 'Auxiliar de Cozinha', name: 'Mariana Santos', checkin: '✓ Checkout 17:00 (Aprovado)', status: 'Finalizado' },
                          { time: '19:00 - 03:00', role: 'Bartender Freelancer', name: 'Rafael Costa', checkin: 'Aguardando início de turno', status: 'Confirmado' }
                        ].map((item, idx) => (
                          <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between text-xs hover:border-slate-300 transition-all">
                            <div className="flex items-center gap-3">
                              <span className="text-[9px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-black">{item.time}</span>
                              <div>
                                <p className="font-extrabold text-slate-900 leading-none">{item.name}</p>
                                <p className="text-[10px] text-slate-400 mt-1.5 leading-none">{item.role}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <span className={`px-2 py-0.5 rounded text-[9px] font-black ${
                                item.status === 'Trabalhando' ? 'bg-indigo-500 text-white' :
                                item.status === 'Finalizado' ? 'bg-emerald-500 text-white' :
                                'bg-amber-500 text-white'
                              }`}>
                                {item.status}
                              </span>
                              <p className="text-[9px] text-slate-400 mt-1 font-semibold">{item.checkin}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="pt-2 flex justify-between items-center text-[11px] font-bold text-[#042018]">
                        <span>Profissionais na escala de hoje:</span>
                        <span>7 profissionais / 7 escalas</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

            {/* 2. GESTÃO DE VAGAS TAB */}
            {activeMenu === 'vagas' && (
              <motion.div
                key="vagas"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-center flex-wrap gap-4">
                  <div>
                    <h1 className="text-2xl font-display font-extrabold text-slate-900 tracking-tight">Gerenciamento de Vagas</h1>
                    <p className="text-slate-500 text-xs mt-0.5">Gerencie suas vagas abertas e encontre os melhores talentos.</p>
                  </div>
                  <button 
                    onClick={() => setNewVacancyModal(true)}
                    className="bg-brand-dark hover:bg-slate-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-md flex items-center gap-2 transition-all"
                  >
                    <Plus className="w-4 h-4 text-brand-accent" />
                    Publicar Nova Vaga
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Vagas ativas</span>
                    <h3 className="text-2xl font-black text-slate-900 mt-1">18</h3>
                    <p className="text-[9px] text-slate-500 mt-0.5">de 25 vagas disponíveis</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Candidaturas</span>
                    <h3 className="text-2xl font-black text-slate-900 mt-1">142</h3>
                    <p className="text-[9px] text-slate-500 mt-0.5">este mês (+24%)</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Contratações</span>
                    <h3 className="text-2xl font-black text-slate-900 mt-1">56</h3>
                    <p className="text-[9px] text-slate-500 mt-0.5">este mês (+18%)</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Tempo médio</span>
                    <h3 className="text-2xl font-black text-emerald-500 mt-1">3.2 dias</h3>
                    <p className="text-[9px] text-slate-500 mt-0.5">para preenchimento</p>
                  </div>
                </div>

                {/* Vacancy table interactive */}
                <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-slate-100 flex flex-wrap justify-between items-center bg-slate-50 gap-4">
                    <span className="text-xs font-bold text-slate-700">Lista completa de vagas</span>
                    <div className="flex gap-2">
                      <div className="relative">
                        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input type="text" placeholder="Buscar vaga..." className="bg-white border border-slate-200 text-xs rounded-lg pl-8 pr-3 py-1.5 focus:outline-none focus:border-brand-dark max-w-[200px]" />
                      </div>
                      <button className="bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-bold">
                        <SlidersHorizontal className="w-3.5 h-3.5" /> Filtros
                      </button>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-50 text-slate-500 font-bold border-b border-slate-100">
                          <th className="p-4">Cargo / Função</th>
                          <th className="p-4">Localização</th>
                          <th className="p-4">Candidatos</th>
                          <th className="p-4">Data de Criação</th>
                          <th className="p-4">Remuneração Média</th>
                          <th className="p-4">Status</th>
                          <th className="p-4 text-center">Ações</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {vagas.map((row) => (
                          <tr key={row.id} className="hover:bg-slate-50">
                            <td className="p-4 font-bold text-slate-900">{row.cargo}</td>
                            <td className="p-4 text-slate-600">{row.local}</td>
                            <td className="p-4 font-bold text-brand-dark">{row.cand} inscritos</td>
                            <td className="p-4 text-slate-400">{row.data}</td>
                            <td className="p-4 font-medium text-slate-800">{row.sal}</td>
                            <td className="p-4">
                              <span className={`px-2 py-1 rounded text-[10px] font-bold ${
                                row.status === 'Ativa' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-slate-200 text-slate-500'
                              }`}>
                                {row.status}
                              </span>
                            </td>
                            <td className="p-4 text-center">
                              <div className="flex justify-center gap-2">
                                <button 
                                  onClick={() => triggerToast('Editando vaga ' + row.cargo)}
                                  className="px-2 py-1 bg-slate-100 hover:bg-slate-200 rounded font-bold text-slate-600"
                                >
                                  Editar
                                </button>
                                <button 
                                  onClick={() => triggerToast('Exibindo candidatos inscritos')}
                                  className="px-2 py-1 bg-brand-dark text-white rounded font-bold hover:bg-slate-800"
                                >
                                  Ver candidatos ({row.cand})
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 3. ESCALAS & AGENDA TAB */}
            {activeMenu === 'escalas' && (
              <motion.div
                key="escalas"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                <div>
                  <h1 className="text-2xl font-display font-extrabold text-slate-900 tracking-tight">Escalas e Agenda</h1>
                  <p className="text-slate-500 text-xs mt-0.5">Organize as escalas da sua equipe de profissionais e visualize a cobertura por dia.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Cobertura da semana</span>
                    <h3 className="text-2xl font-black text-emerald-500 mt-1">92%</h3>
                    <p className="text-[9px] text-slate-500 mt-0.5">Meta operacional de 90%</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Escalas publicadas</span>
                    <h3 className="text-2xl font-black text-slate-900 mt-1">14</h3>
                    <p className="text-[9px] text-slate-500 mt-0.5">de 16 necessárias</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Profissionais escalados</span>
                    <h3 className="text-2xl font-black text-slate-900 mt-1">38</h3>
                    <p className="text-[9px] text-slate-500 mt-0.5">de 42 cadastrados</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Horas totais</span>
                    <h3 className="text-2xl font-black text-slate-900 mt-1">312h</h3>
                    <p className="text-[9px] text-slate-500 mt-0.5">planejado para a semana</p>
                  </div>
                </div>

                {/* Calendar Grid Representation */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm space-y-4">
                  <div className="flex justify-between items-center text-xs border-b border-slate-100 pb-4 flex-wrap gap-4">
                    <span className="font-bold text-slate-700 text-sm">Escala Semanal de Equipe (12 a 18 de Maio, 2026)</span>
                    <div className="flex gap-2">
                      <button className="px-3 py-1 bg-slate-100 rounded text-slate-600 font-bold">Anterior</button>
                      <button className="px-3 py-1 bg-slate-100 rounded text-slate-600 font-bold">Hoje</button>
                      <button className="px-3 py-1 bg-slate-100 rounded text-slate-600 font-bold">Próximo</button>
                    </div>
                  </div>

                  <div className="overflow-x-auto pt-2">
                    <div className="min-w-[800px] space-y-4">
                      {/* Weekday columns */}
                      <div className="grid grid-cols-8 gap-4 font-bold text-slate-500 text-center text-xs">
                        <div className="text-left">Função / Profissional</div>
                        {['Seg 12/05', 'Ter 13/05', 'Qua 14/05', 'Qui 15/05', 'Sex 16/05', 'Sáb 17/05', 'Dom 18/05'].map((day, idx) => (
                          <div key={idx} className="bg-slate-50 py-2 rounded border border-slate-100">{day}</div>
                        ))}
                      </div>

                      {/* Mockup Shifts */}
                      {[
                        { role: 'GARÇOM (8)', shifts: ['—', '18h - 00h', '18h - 00h', '18h - 00h', '18h - 00h', '18h - 00h', '18h - 00h'], names: ['Lucas F.', 'Rafael C.', 'João V.', 'Fernando L.'] },
                        { role: 'AUX. DE COZINHA (6)', shifts: ['09h - 17h', '09h - 17h', '09h - 17h', '09h - 17h', '09h - 17h', '—', '—'], names: ['Mariana S.', 'Juliana A.', 'Beatriz L.'] },
                        { role: 'BARMAN (4)', shifts: ['19h - 03h', '19h - 03h', '—', '19h - 03h', '—', '19h - 03h', '19h - 03h'], names: ['Pedro H.', 'Gabriel S.'] },
                        { role: 'RECEPCIONISTA (2)', shifts: ['17h - 01h', '17h - 01h', '17h - 01h', '17h - 01h', '17h - 01h', '17h - 01h', '—'], names: ['Fernanda R.'] }
                      ].map((item, rowIdx) => (
                        <div key={rowIdx} className="border-b border-slate-100 pb-2">
                          <div className="grid grid-cols-8 gap-4 items-center text-xs">
                            <div className="font-extrabold text-slate-800 text-left">
                              <span className="block text-[11px] font-sans tracking-tight text-brand-dark uppercase">{item.role}</span>
                              <span className="text-[10px] text-slate-400 block font-normal">{item.names.join(', ')}</span>
                            </div>
                            {item.shifts.map((shift, shiftIdx) => (
                              <div key={shiftIdx} className="text-center">
                                {shift === '—' ? (
                                  <span className="text-slate-300">—</span>
                                ) : (
                                  <div 
                                    onClick={() => triggerToast(`Visualizando turno: ${item.role} no dia ${shiftIdx + 12}/05 às ${shift}`)}
                                    className="bg-emerald-500 text-white font-bold p-1.5 rounded text-[10px] shadow-sm hover:scale-105 cursor-pointer transition-transform"
                                  >
                                    {shift}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 4. DIARISTAS TAB (Rich profiles and validation) */}
            {activeMenu === 'diaristas' && (
              <motion.div
                key="diaristas"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                <div>
                  <h1 className="text-2xl font-display font-extrabold text-slate-900 tracking-tight">Profissionais Parceiros</h1>
                  <p className="text-slate-500 text-xs mt-0.5">Gerencie e encontre os melhores profissionais qualificados para a sua equipe.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Diaristas cadastrados</span>
                    <h3 className="text-2xl font-black text-slate-900 mt-1">142</h3>
                    <p className="text-[9px] text-emerald-500 font-semibold mt-0.5">✓ +15% desde o mês passado</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Avaliação média</span>
                    <h3 className="text-2xl font-black text-slate-900 mt-1">4.8 / 5.0</h3>
                    <p className="text-[9px] text-slate-500 mt-0.5">★ ★ ★ ★ ★ Baseado em 842 avaliações</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Taxa de aceitação</span>
                    <h3 className="text-2xl font-black text-slate-900 mt-1">92%</h3>
                    <p className="text-[9px] text-emerald-500 font-semibold mt-0.5">✓ Alta assiduidade em feriados</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Ativos últimos 30 dias</span>
                    <h3 className="text-2xl font-black text-slate-900 mt-1">98</h3>
                    <p className="text-[9px] text-slate-500 mt-0.5">Frequência média constante</p>
                  </div>
                </div>

                {/* Master Detail Side by Side */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Left List of diaristas */}
                  <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden">
                    <div className="p-4 border-b border-slate-100 flex flex-wrap justify-between items-center bg-slate-50 gap-4">
                      <span className="text-xs font-bold text-slate-700">Profissionais mais próximos</span>
                      <div className="flex gap-2">
                        <input type="text" placeholder="Filtrar por nome..." className="bg-white border border-slate-200 text-xs rounded-lg px-3 py-1.5 focus:outline-none" />
                        <button className="bg-white border border-slate-200 text-xs px-3 py-1.5 rounded-lg font-bold text-slate-600">Especialidade</button>
                      </div>
                    </div>

                    <div className="divide-y divide-slate-100">
                      {diaristas.map((diarista) => (
                        <div 
                          key={diarista.id}
                          onClick={() => setSelectedDiaristaId(diarista.id)}
                          className={`p-4 flex items-center justify-between cursor-pointer transition-colors ${
                            selectedDiaristaId === diarista.id ? 'bg-brand-soft/35 border-l-4 border-brand-dark' : 'hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-full ${diarista.avatarBg} text-white font-extrabold flex items-center justify-center text-sm shadow-md shrink-0`}>
                              {diarista.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-slate-900 text-xs">{diarista.name}</span>
                                <span className="px-1.5 py-0.5 rounded text-[8px] bg-slate-100 text-slate-600 font-bold">{diarista.specialty}</span>
                              </div>
                              <p className="text-[10px] text-slate-400 flex items-center gap-1.5 mt-0.5">
                                <MapPin className="w-3 h-3" /> {diarista.location}
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-4 text-right">
                            <div>
                              <p className="text-xs font-bold text-slate-800 flex items-center gap-1 justify-end">
                                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                                {diarista.rating}
                              </p>
                              <p className="text-[9px] text-slate-400">{diarista.reviewCount} turnos</p>
                            </div>
                            <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                              diarista.status === 'Disponível' ? 'bg-emerald-500/15 text-emerald-600' : 
                              diarista.status === 'Trabalhando' ? 'bg-indigo-500/15 text-indigo-600' : 'bg-slate-100 text-slate-500'
                            }`}>
                              {diarista.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Detail Sidebar (Perfect matching to Screenshot detail list) */}
                  <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm space-y-6">
                    <div className="text-center pb-4 border-b border-slate-100">
                      <div className={`w-16 h-16 mx-auto rounded-full ${selectedDiarista.avatarBg} text-white font-extrabold flex items-center justify-center text-xl shadow-lg mb-3`}>
                        {selectedDiarista.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="flex items-center justify-center gap-1.5">
                        <h3 className="font-extrabold text-slate-900 text-base">{selectedDiarista.name}</h3>
                        <span className="w-2 h-2 rounded-full bg-emerald-500" title="Perfil verificado" />
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">{selectedDiarista.specialty}</p>
                      <div className="flex items-center justify-center gap-1 mt-2 bg-slate-50 py-1.5 px-3 rounded-full w-fit mx-auto border border-slate-150 text-xs">
                        <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                        <span className="font-bold text-slate-800">{selectedDiarista.rating}</span>
                        <span className="text-slate-400 text-[10px]">({selectedDiarista.reviewCount} avaliações)</span>
                      </div>
                    </div>

                    <div className="space-y-4 text-xs">
                      <h4 className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">Documentação & Validação</h4>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between items-center p-2.5 bg-slate-50 rounded-xl border border-slate-150">
                          <span className="text-slate-500 font-semibold flex items-center gap-1.5">
                            <FileText className="w-3.5 h-3.5 text-slate-400" /> Registro Geral (RG)
                          </span>
                          <span className="font-bold text-emerald-600">✓ {selectedDiarista.docRg}</span>
                        </div>
                        <div className="flex justify-between items-center p-2.5 bg-slate-50 rounded-xl border border-slate-150">
                          <span className="text-slate-500 font-semibold flex items-center gap-1.5">
                            <FileText className="w-3.5 h-3.5 text-slate-400" /> Cadastro de Pessoa Física (CPF)
                          </span>
                          <span className="font-bold text-emerald-600">✓ {selectedDiarista.docCpf}</span>
                        </div>
                        <div className="flex justify-between items-center p-2.5 bg-slate-50 rounded-xl border border-slate-150">
                          <span className="text-slate-500 font-semibold flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-slate-400" /> Comprovante de Residência
                          </span>
                          <span className={`font-bold ${selectedDiarista.docRes === 'Válido' ? 'text-emerald-600' : 'text-amber-500'}`}>
                            {selectedDiarista.docRes === 'Válido' ? '✓ Válido' : '⚠ Pendente'}
                          </span>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-100 space-y-3">
                        <h4 className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">Informações Adicionais</h4>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-slate-50 p-3 rounded-xl border border-slate-150">
                            <span className="text-[9px] text-slate-400 font-bold uppercase block">Experiência</span>
                            <span className="text-xs font-bold text-slate-800">{selectedDiarista.exp}</span>
                          </div>
                          <div className="bg-slate-50 p-3 rounded-xl border border-slate-150">
                            <span className="text-[9px] text-slate-400 font-bold uppercase block">Valor Diário</span>
                            <span className="text-xs font-bold text-slate-800">{selectedDiarista.fee}</span>
                          </div>
                        </div>

                        <div className="bg-slate-50 p-3 rounded-xl border border-slate-150">
                          <span className="text-[9px] text-slate-400 font-bold uppercase block">Localização</span>
                          <span className="text-[11px] text-slate-800 font-medium">{selectedDiarista.location}</span>
                        </div>
                      </div>

                      <button 
                        onClick={() => triggerToast(`Convocação para ${selectedDiarista.name} enviada!`)}
                        className="w-full mt-2 py-3 bg-brand-dark hover:bg-slate-800 text-white font-bold rounded-xl text-xs shadow-md transition-all flex items-center justify-center gap-2"
                      >
                        <UserCheck className="w-4 h-4 text-brand-accent animate-pulse" /> Convocação Direta
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 5. CONTRATAÇÕES & PIX TAB */}
            {activeMenu === 'contratacoes' && (
              <motion.div
                key="contratacoes"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-center flex-wrap gap-4">
                  <div>
                    <h1 className="text-2xl font-display font-extrabold text-slate-900 tracking-tight">Conciliação de Contratações</h1>
                    <p className="text-slate-500 text-xs mt-0.5">Veja seu histórico de contratações realizadas e efetue liquidações financeiras via PIX instantâneo.</p>
                  </div>
                  <button 
                    onClick={handleSimulatePaymentAll}
                    className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-xs font-extrabold px-5 py-3 rounded-xl shadow-lg flex items-center gap-2 transition-all"
                  >
                    <DollarSign className="w-4 h-4" /> Liquidar Diárias Pendentes (Lote PIX)
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Total contratado</span>
                    <h3 className="text-2xl font-black text-slate-900 mt-1">256</h3>
                    <p className="text-[9px] text-slate-500 mt-0.5">diárias registradas</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Profissionais únicos</span>
                    <h3 className="text-2xl font-black text-slate-900 mt-1">142</h3>
                    <p className="text-[9px] text-emerald-500 font-semibold mt-0.5">✓ Ótima recorrência</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Horas contratadas</span>
                    <h3 className="text-2xl font-black text-slate-900 mt-1">1.248h</h3>
                    <p className="text-[9px] text-slate-500 mt-0.5">este ano</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm bg-brand-soft border-brand-light/20">
                    <span className="text-[10px] text-brand-dark font-bold uppercase">Total pago (Mês)</span>
                    <h3 className="text-2xl font-black text-brand-dark mt-1">R$ 28.540,50</h3>
                    <p className="text-[9px] text-emerald-600 font-bold mt-0.5">✓ 100% conciliado via PIX</p>
                  </div>
                </div>

                {/* History table list */}
                <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-slate-100 flex flex-wrap justify-between items-center bg-slate-50">
                    <span className="text-xs font-bold text-slate-700">Fluxo de Pagamentos de Expediente</span>
                    <span className="text-[10px] text-indigo-600 font-bold bg-indigo-50 px-2.5 py-1 rounded">Integração Direta API PIX Ativa</span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-50 text-slate-500 font-bold border-b border-slate-100">
                          <th className="p-4">Profissional</th>
                          <th className="p-4">Cargo / Função</th>
                          <th className="p-4">Data</th>
                          <th className="p-4">Horário / Turno</th>
                          <th className="p-4">Valor Acertado</th>
                          <th className="p-4">Status de Presença</th>
                          <th className="p-4">Pagamento PIX</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {contratacoes.map((row) => (
                          <tr key={row.id} className="hover:bg-slate-50">
                            <td className="p-4 font-bold text-slate-900">{row.name}</td>
                            <td className="p-4 text-slate-600">{row.cargo}</td>
                            <td className="p-4 text-slate-400">{row.data}</td>
                            <td className="p-4 text-slate-500 font-mono">{row.hora}</td>
                            <td className="p-4 font-bold text-slate-900">{row.valor}</td>
                            <td className="p-4">
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-600">
                                {row.status}
                              </span>
                            </td>
                            <td className="p-4">
                              {row.pago ? (
                                <span className="text-emerald-600 font-extrabold flex items-center gap-1 text-[11px]">
                                  <CheckCircle2 className="w-4 h-4 text-emerald-500" /> ✓ Pago por Lote PIX
                                </span>
                              ) : (
                                <button 
                                  onClick={() => handleSimulatePayment(row.id)}
                                  className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-2.5 py-1 rounded shadow-sm text-[10px] transition-colors"
                                >
                                  Pagar Diária PIX
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 5.1. AVALIAÇÕES TAB */}
            {activeMenu === 'avaliacoes' && (
              <motion.div
                key="avaliacoes"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                <div>
                  <h1 className="text-2xl font-display font-extrabold text-slate-900 tracking-tight">Avaliações de Profissionais</h1>
                  <p className="text-slate-500 text-xs mt-0.5">Veja feedbacks detalhados deixados por gerentes de escala e avaliações gerais de desempenho.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Left Column: Overall Stats Card */}
                  <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm space-y-6">
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase block">Média Geral do Estabelecimento</span>
                      <div className="flex items-baseline gap-2 mt-2">
                        <span className="text-4xl font-black text-slate-900">4.89</span>
                        <span className="text-xs text-slate-500 font-semibold">de 5.0 estrelas</span>
                      </div>
                      <div className="flex gap-1 mt-2">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} className="w-5 h-5 text-amber-400 fill-amber-400" />
                        ))}
                      </div>
                      <p className="text-xs text-slate-500 mt-2">Baseado em 142 escalas concluídas no último ano.</p>
                    </div>

                    <div className="space-y-3 pt-6 border-t border-slate-100">
                      <h4 className="font-bold text-slate-900 text-xs">Métricas de Frequência & Postura</h4>
                      <div className="space-y-2">
                        <div>
                          <div className="flex justify-between text-[11px] mb-1">
                            <span className="text-slate-500 font-medium">Assiduidade (Pontualidade)</span>
                            <span className="text-slate-900 font-bold">99.2%</span>
                          </div>
                          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-emerald-500 h-full rounded-full" style={{ width: '99.2%' }} />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-[11px] mb-1">
                            <span className="text-slate-500 font-medium">Postura Técnica (Uniforme & Regras)</span>
                            <span className="text-slate-900 font-bold">98.5%</span>
                          </div>
                          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-emerald-500 h-full rounded-full" style={{ width: '98.5%' }} />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-[11px] mb-1">
                            <span className="text-slate-500 font-medium">Habilidade no Atendimento</span>
                            <span className="text-slate-900 font-bold">4.92 / 5</span>
                          </div>
                          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-brand-dark h-full rounded-full" style={{ width: '98.4%' }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Feed of reviews */}
                  <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm space-y-4">
                    <h3 className="text-sm font-extrabold text-slate-900 border-b border-slate-100 pb-3">Últimas Avaliações Registradas</h3>

                    <div className="space-y-4 max-h-[480px] overflow-y-auto pr-2">
                      {reviews.map((rev) => (
                        <div key={rev.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-150 space-y-2 hover:border-slate-300 transition-colors">
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-bold text-slate-900 text-xs">{rev.name}</h4>
                              <p className="text-[10px] text-slate-500 font-medium">{rev.specialty}</p>
                            </div>
                            <span className="text-[10px] text-slate-400 font-semibold">{rev.date}</span>
                          </div>

                          <div className="flex gap-1">
                            {Array.from({ length: rev.rating }).map((_, i) => (
                              <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                            ))}
                          </div>

                          <p className="text-xs text-slate-700 italic leading-relaxed">"{rev.comment}"</p>

                          <div className="flex gap-2 pt-2 justify-end">
                            <button
                              onClick={() => triggerToast(`Parabéns de escala enviado para ${rev.name}!`)}
                              className="text-[10px] font-bold text-brand-dark bg-white border border-slate-200 hover:bg-slate-50 py-1.5 px-3 rounded-xl transition-all"
                            >
                              Enviar Parabéns
                            </button>
                            <button
                              onClick={() => triggerToast(`Avaliação de ${rev.name} destacada com sucesso!`)}
                              className="text-[10px] font-bold text-white bg-brand-dark hover:bg-slate-800 py-1.5 px-3 rounded-xl transition-all"
                            >
                              Destacar Perfil
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 5.2. MENSAGENS TAB */}
            {activeMenu === 'mensagens' && (
              <motion.div
                key="mensagens"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[580px]"
              >
                {/* Left Column: Contacts list */}
                <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden flex flex-col">
                  <div className="p-4 border-b border-slate-100 bg-slate-50">
                    <h3 className="text-sm font-extrabold text-slate-900">Conversas Ativas</h3>
                    <p className="text-slate-500 text-[10px] mt-0.5">Fale diretamente com os profissionais da sua escala.</p>
                  </div>

                  <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
                    {chatContacts.map((contact) => (
                      <button
                        key={contact.id}
                        onClick={() => {
                          setActiveContactId(contact.id);
                          setChatContacts(prev => prev.map(c => c.id === contact.id ? { ...c, unread: 0 } : c));
                        }}
                        className={`w-full text-left p-4 transition-all flex items-center gap-3 ${
                          activeContactId === contact.id ? 'bg-emerald-50/50 border-r-4 border-brand-dark' : 'hover:bg-slate-50'
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-xl ${contact.avatarBg} text-white flex items-center justify-center font-bold text-sm relative shrink-0`}>
                          {contact.name.charAt(0)}
                          {contact.online && (
                            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-baseline">
                            <h4 className="font-bold text-slate-900 text-xs truncate">{contact.name}</h4>
                            {contact.unread > 0 && (
                              <span className="bg-brand-dark text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center shrink-0">
                                {contact.unread}
                              </span>
                            )}
                          </div>
                          <p className="text-[10px] text-slate-500 truncate mt-0.5">{contact.specialty}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Right Column: Chat History and input box */}
                <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden flex flex-col">
                  {/* Active Contact Header */}
                  {(() => {
                    const activeContact = chatContacts.find(c => c.id === activeContactId) || chatContacts[0];
                    return (
                      <>
                        <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`w-9 h-9 rounded-xl ${activeContact.avatarBg} text-white flex items-center justify-center font-bold text-xs shrink-0`}>
                              {activeContact.name.charAt(0)}
                            </div>
                            <div>
                              <h4 className="font-bold text-slate-900 text-xs">{activeContact.name}</h4>
                              <p className="text-[9px] text-emerald-600 font-bold flex items-center gap-1 mt-0.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse" />
                                {activeContact.online ? 'Online' : 'Offline'}
                              </p>
                            </div>
                          </div>

                          <div className="flex gap-2">
                            <button
                              onClick={() => triggerToast(`Iniciando chamada com ${activeContact.name} (Simulação)...`)}
                              className="p-2 text-slate-500 hover:text-slate-900 bg-white border border-slate-200 rounded-xl transition-all"
                            >
                              <Phone className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {/* Message log */}
                        <div className="flex-1 p-4 overflow-y-auto bg-slate-50/50 space-y-3 text-xs flex flex-col justify-end">
                          <div className="space-y-3 animate-slideIn">
                            {(messages[activeContactId] || []).map((msg, idx) => (
                              <div
                                key={idx}
                                className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                              >
                                <div className={`max-w-[70%] p-3 rounded-2xl ${
                                  msg.sender === 'me'
                                    ? 'bg-brand-dark text-white rounded-tr-none'
                                    : 'bg-white text-slate-800 border border-slate-150 rounded-tl-none'
                                }`}>
                                  <p className="leading-relaxed">{msg.text}</p>
                                  <span className={`text-[9px] block text-right mt-1 ${msg.sender === 'me' ? 'text-emerald-200/80' : 'text-slate-400'}`}>
                                    {msg.time}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Text form message input with auto-reply simulation */}
                        <form onSubmit={(e) => {
                          e.preventDefault();
                          if (!typedMessage.trim()) return;
                          const currentContact = activeContactId;
                          const userMsg = typedMessage.trim();
                          
                          // Append user's message
                          setMessages(prev => ({
                            ...prev,
                            [currentContact]: [
                              ...(prev[currentContact] || []),
                              { sender: 'me', text: userMsg, time: 'Agora' }
                            ]
                          }));
                          setTypedMessage('');
                          triggerToast('Mensagem enviada com sucesso!');

                          // Simulated Reply from professional
                          setTimeout(() => {
                            setMessages(prev => ({
                              ...prev,
                              [currentContact]: [
                                ...(prev[currentContact] || []),
                                { sender: 'them', text: 'Perfeito! Anotado aqui, obrigado pelo retorno rápido.', time: 'Agora' }
                              ]
                            }));
                            triggerToast(`${currentContact} enviou uma nova resposta.`);
                          }, 1500);

                        }} className="p-3.5 border-t border-slate-100 bg-white flex gap-2">
                          <input
                            type="text"
                            placeholder="Escreva uma mensagem..."
                            value={typedMessage}
                            onChange={(e) => setTypedMessage(e.target.value)}
                            className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-dark font-medium"
                          />
                          <button
                            type="submit"
                            className="bg-brand-dark hover:bg-slate-800 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition-all shadow-sm"
                          >
                            Enviar
                          </button>
                        </form>
                      </>
                    );
                  })()}
                </div>
              </motion.div>
            )}

            {/* 5.3. FINANCEIRO TAB */}
            {activeMenu === 'financeiro' && (
              <motion.div
                key="financeiro"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-center flex-wrap gap-4">
                  <div>
                    <h1 className="text-2xl font-display font-extrabold text-slate-900 tracking-tight">Fluxo Financeiro & Custos</h1>
                    <p className="text-slate-500 text-xs mt-0.5">Conciliação automática, faturamento consolidado e comprovantes de liquidação PIX.</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => triggerToast('Baixando extrato financeiro completo...')}
                      className="bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold px-4 py-2.5 rounded-xl border border-slate-200 flex items-center gap-1.5 transition-all shadow-sm"
                    >
                      <FileText className="w-4 h-4 text-slate-400" /> Exportar Planilha
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm">
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">Investimento Total Diárias</span>
                    <h3 className="text-2xl font-black text-slate-900 mt-1.5">R$ 18.730,50</h3>
                    <p className="text-[9px] text-slate-500 mt-1">Acumulado no mês corrente</p>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm">
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">Economia Estimada CLT</span>
                    <h3 className="text-2xl font-black text-emerald-600 mt-1.5">R$ 48.900,00</h3>
                    <p className="text-[9px] text-emerald-600 font-bold mt-1">★ Passivo trabalhista 100% mitigado</p>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm bg-brand-soft border-brand-light/10">
                    <span className="text-[10px] text-brand-dark font-bold uppercase block">Taxa de Intermediação</span>
                    <h3 className="text-2xl font-black text-brand-dark mt-1.5">0% (Isento)</h3>
                    <p className="text-[9px] text-emerald-700 font-extrabold mt-1">✓ Incluso na assinatura profissional</p>
                  </div>
                </div>

                {/* Ledger */}
                <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                    <span className="text-xs font-bold text-slate-700">Comprovantes & Faturas Recentes</span>
                    <span className="text-[10px] text-slate-500 font-semibold">Chave PIX Recebedor: contato@escala.io</span>
                  </div>

                  <div className="overflow-x-auto text-xs">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-50 text-slate-500 font-bold border-b border-slate-100">
                          <th className="p-4">Identificador PIX</th>
                          <th className="p-4">Beneficiário</th>
                          <th className="p-4">Data/Hora de Envio</th>
                          <th className="p-4">Valor Pago</th>
                          <th className="p-4">Banco de Origem</th>
                          <th className="p-4 text-right">Ação</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {[
                          { id: 'E-PIX983274298132', name: 'Lucas Ferreira', date: 'Hoje às 15:42', value: 'R$ 180,00', bank: 'Banco Cora' },
                          { id: 'E-PIX983274298115', name: 'Mariana Santos', date: 'Hoje às 11:20', value: 'R$ 160,00', bank: 'Banco Cora' },
                          { id: 'E-PIX983274298099', name: 'Rafael Costa', date: 'Ontem às 23:59', value: 'R$ 200,00', bank: 'Banco Cora' },
                          { id: 'E-PIX983274298087', name: 'Juliana Alves', date: 'Ontem às 18:30', value: 'R$ 180,00', bank: 'Banco Cora' }
                        ].map((invoice) => (
                          <tr key={invoice.id} className="hover:bg-slate-50 text-slate-600">
                            <td className="p-4 font-mono text-[10px] font-bold text-slate-400">{invoice.id}</td>
                            <td className="p-4 font-bold text-slate-900">{invoice.name}</td>
                            <td className="p-4 text-[11px]">{invoice.date}</td>
                            <td className="p-4 font-bold text-slate-900">{invoice.value}</td>
                            <td className="p-4 text-slate-500">{invoice.bank}</td>
                            <td className="p-4 text-right">
                              <button
                                onClick={() => triggerToast(`Comprovante ${invoice.id} baixado com sucesso!`)}
                                className="text-[10px] font-bold text-indigo-600 hover:underline"
                              >
                                Download PDF
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 5.4. RELATÓRIOS TAB */}
            {activeMenu === 'relatorios' && (
              <motion.div
                key="relatorios"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                <div>
                  <h1 className="text-2xl font-display font-extrabold text-slate-900 tracking-tight">Relatórios Analíticos</h1>
                  <p className="text-slate-500 text-xs mt-0.5">Indicadores chave de desempenho de escala, retenção de profissionais e inteligência operacional.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Bento 1: Circular Fill Rate */}
                  <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col items-center justify-center text-center space-y-4">
                    <span className="text-[10px] text-slate-400 font-bold uppercase block w-full text-left">Taxa de Cobertura de Escalas</span>
                    
                    <div className="relative w-36 h-36 flex items-center justify-center">
                      {/* SVG Circle Progress */}
                      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="40" stroke="#f1f5f9" strokeWidth="8" fill="transparent" />
                        <circle cx="50" cy="50" r="40" stroke="#00a266" strokeWidth="8" fill="transparent" strokeDasharray="251.2" strokeDashoffset="2" strokeLinecap="round" className="transition-all duration-1000" />
                      </svg>
                      <div className="absolute text-center">
                        <span className="text-3xl font-black text-slate-900">99.2%</span>
                        <span className="block text-[9px] text-emerald-600 font-bold mt-0.5">Meta Batida</span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-500 leading-relaxed max-w-[220px]">
                      Apenas 1 escala sem preenchimento imediato nos últimos 120 dias de operação.
                    </p>
                  </div>

                  {/* Bento 2: Funções Mais Solicitadas (Vertical Bars) */}
                  <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm space-y-4">
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">Distribuição de Escalas por Categoria</span>
                    
                    <div className="space-y-3.5 pt-2">
                      {[
                        { role: 'Garçom Extra', count: 112, percent: 80, color: 'bg-indigo-600' },
                        { role: 'Auxiliar de Cozinha', count: 85, percent: 60, color: 'bg-emerald-600' },
                        { role: 'Bartender / Copa', count: 42, percent: 30, color: 'bg-amber-500' },
                        { role: 'Limpeza e Sanitização', count: 17, percent: 12, color: 'bg-rose-500' }
                      ].map((bar) => (
                        <div key={bar.role} className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="font-bold text-slate-800">{bar.role}</span>
                            <span className="text-slate-500 font-medium">{bar.count} diárias</span>
                          </div>
                          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                            <div className={`h-full rounded-full ${bar.color}`} style={{ width: `${bar.percent}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bento 3: Economia de Tempo & Custos */}
                  <div className="lg:col-span-3 bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm space-y-4">
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">Retorno Direto s/ Investimento</span>
                    
                    <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl text-center space-y-2">
                      <h4 className="text-3xl font-black text-emerald-800">4.2x</h4>
                      <p className="text-xs text-emerald-800 font-bold">ROI em Relação a Agências</p>
                    </div>

                    <div className="text-[11px] text-slate-500 space-y-2 leading-snug">
                      <div className="flex justify-between border-b border-slate-100 pb-1.5">
                        <span>Minutos p/ Fechar Escala:</span>
                        <b className="text-slate-800">12 min</b>
                      </div>
                      <div className="flex justify-between border-b border-slate-100 pb-1.5">
                        <span>Fidelização Médio:</span>
                        <b className="text-slate-800">88.5%</b>
                      </div>
                      <div className="flex justify-between">
                        <span>Horas Salvas p/ Gestor:</span>
                        <b className="text-slate-800">22h / mês</b>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 5.5. EMPRESA TAB */}
            {activeMenu === 'empresa' && (
              <motion.div
                key="empresa"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                <div>
                  <h1 className="text-2xl font-display font-extrabold text-slate-900 tracking-tight">Minha Empresa & Unidades</h1>
                  <p className="text-slate-500 text-xs mt-0.5">Gerencie os dados do seu grupo gastronômico, suas filiais físicas e equipe administrativa de suporte.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Left block: Company Profile */}
                  <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm space-y-5">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-2xl bg-[#062C22] flex items-center justify-center text-white font-black text-2xl border border-emerald-900">
                        BC
                      </div>
                      <div>
                        <h3 className="text-base font-extrabold text-slate-900">Grupo Bistrô Chef Ltda</h3>
                        <p className="text-xs text-emerald-600 font-bold">CNPJ: 12.345.678/0001-90</p>
                        <p className="text-[10px] text-slate-500 mt-1">Fortaleza - Ceará, Brasil</p>
                      </div>
                    </div>

                    <div className="space-y-3.5 pt-4 border-t border-slate-100">
                      <h4 className="font-bold text-slate-900 text-xs">Unidades Cadastradas (3)</h4>
                      
                      <div className="space-y-2">
                        <div className="p-3 bg-slate-50 rounded-xl border border-slate-150 flex justify-between items-center">
                          <div>
                            <p className="text-xs font-bold text-slate-900">Bistrô Chef Aldeota (Sede)</p>
                            <p className="text-[10px] text-slate-500 mt-0.5">Rua Barbosa de Freitas, 1020</p>
                          </div>
                          <span className="bg-emerald-500/10 text-emerald-600 text-[10px] font-black px-2 py-0.5 rounded">Ativo</span>
                        </div>

                        <div className="p-3 bg-slate-50 rounded-xl border border-slate-150 flex justify-between items-center">
                          <div>
                            <p className="text-xs font-bold text-slate-900">Bistrô Chef Meireles</p>
                            <p className="text-[10px] text-slate-500 mt-0.5">Av. Beira Mar, 2200</p>
                          </div>
                          <span className="bg-emerald-500/10 text-emerald-600 text-[10px] font-black px-2 py-0.5 rounded">Ativo</span>
                        </div>

                        <div className="p-3 bg-slate-50 rounded-xl border border-slate-150 flex justify-between items-center">
                          <div>
                            <p className="text-xs font-bold text-slate-900">Bistrô Chef Cocó</p>
                            <p className="text-[10px] text-slate-500 mt-0.5">Av. Padre Antônio Tomás, 3500</p>
                          </div>
                          <span className="bg-emerald-500/10 text-emerald-600 text-[10px] font-black px-2 py-0.5 rounded">Ativo</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right block: Managers list */}
                  <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm space-y-4">
                    <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                      <h3 className="text-sm font-extrabold text-slate-900">Membros da Equipe & Gestores</h3>
                      <button
                        onClick={() => triggerToast('Link de convite gerado! Copie para enviar para novos gestores.')}
                        className="bg-brand-dark hover:bg-slate-800 text-white text-[10px] font-bold py-1.5 px-3 rounded-xl transition-all shadow-sm"
                      >
                        + Convidar Gestor
                      </button>
                    </div>

                    <div className="space-y-3">
                      {[
                        { name: 'Carolina M. (Você)', email: 'carolina@bistrochef.com.br', role: 'Chef Executiva / Sócio', avatarBg: 'bg-slate-900' },
                        { name: 'Fernando Silva', email: 'fernando@bistrochef.com.br', role: 'Gerente de Operações / Salão', avatarBg: 'bg-indigo-600' },
                        { name: 'Amanda Lima', email: 'amanda@bistrochef.com.br', role: 'Faturamento / Financeiro', avatarBg: 'bg-emerald-600' }
                      ].map((member) => (
                        <div key={member.email} className="p-3 bg-slate-50 rounded-xl border border-slate-150 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`w-9 h-9 rounded-xl ${member.avatarBg} text-white flex items-center justify-center font-bold text-xs`}>
                              {member.name.charAt(0)}
                            </div>
                            <div>
                              <p className="text-xs font-bold text-slate-900">{member.name}</p>
                              <p className="text-[10px] text-slate-500 mt-0.5">{member.email}</p>
                            </div>
                          </div>
                          <span className="text-[10px] text-slate-600 font-semibold bg-white border border-slate-150 px-2.5 py-1 rounded-xl">
                            {member.role}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 6. CONFIGURAÇÕES TAB */}
            {activeMenu === 'configuracoes' && (
              <motion.div
                key="configuracoes"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                <div>
                  <h1 className="text-2xl font-display font-extrabold text-slate-900 tracking-tight">Configurações do Sistema</h1>
                  <p className="text-slate-500 text-xs mt-0.5">Ajuste os parâmetros de seleção, regras de contratação e fluxos operacionais.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Left Column: Business rules toggles (Matches screenshot 1 card 3) */}
                  <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm space-y-6">
                    <h3 className="text-sm font-extrabold text-slate-900 border-b border-slate-100 pb-3">Regras de Contratação & Automação</h3>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-150">
                        <div>
                          <p className="text-xs font-bold text-slate-900">Aprovação Manual de Profissionais</p>
                          <p className="text-[10px] text-slate-500 mt-0.5">O gestor precisa aprovar manualmente cada profissional inscrito antes da escala iniciar.</p>
                        </div>
                        <button 
                          onClick={() => handleToggleSetting('aprovacao')}
                          className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 focus:outline-none ${
                            settings.aprovacao ? 'bg-brand-dark' : 'bg-slate-300'
                          }`}
                        >
                          <div className={`w-4 h-4 rounded-full bg-white transition-transform duration-200 transform ${
                            settings.aprovacao ? 'translate-x-6' : 'translate-x-0'
                          }`} />
                        </button>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-150">
                        <div>
                          <p className="text-xs font-bold text-slate-900">Avaliações Obrigatórias</p>
                          <p className="text-[10px] text-slate-500 mt-0.5">Exigir notas e feedbacks para profissionais antes de liberar novas convocações de escala.</p>
                        </div>
                        <button 
                          onClick={() => handleToggleSetting('avaliacoes')}
                          className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 focus:outline-none ${
                            settings.avaliacoes ? 'bg-brand-dark' : 'bg-slate-300'
                          }`}
                        >
                          <div className={`w-4 h-4 rounded-full bg-white transition-transform duration-200 transform ${
                            settings.avaliacoes ? 'translate-x-6' : 'translate-x-0'
                          }`} />
                        </button>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-150">
                        <div>
                          <p className="text-xs font-bold text-slate-900">Múltiplas Candidaturas</p>
                          <p className="text-[10px] text-slate-500 mt-0.5">Permitir que profissionais parceiros se candidatem a múltiplos turnos no mesmo dia para análise.</p>
                        </div>
                        <button 
                          onClick={() => handleToggleSetting('multiplas')}
                          className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 focus:outline-none ${
                            settings.multiplas ? 'bg-brand-dark' : 'bg-slate-300'
                          }`}
                        >
                          <div className={`w-4 h-4 rounded-full bg-white transition-transform duration-200 transform ${
                            settings.multiplas ? 'translate-x-6' : 'translate-x-0'
                          }`} />
                        </button>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-150">
                        <div>
                          <p className="text-xs font-bold text-slate-900">Mensagens Automáticas WhatsApp</p>
                          <p className="text-[10px] text-slate-500 mt-0.5">Disparar avisos e convocações de confirmação diretamente para o WhatsApp do profissional parceiro.</p>
                        </div>
                        <button 
                          onClick={() => handleToggleSetting('mensagens')}
                          className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 focus:outline-none ${
                            settings.mensagens ? 'bg-brand-dark' : 'bg-slate-300'
                          }`}
                        >
                          <div className={`w-4 h-4 rounded-full bg-white transition-transform duration-200 transform ${
                            settings.mensagens ? 'translate-x-6' : 'translate-x-0'
                          }`} />
                        </button>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-150">
                        <div>
                          <p className="text-xs font-bold text-slate-900">Cancelamento Permitido em Cima da Hora</p>
                          <p className="text-[10px] text-slate-500 mt-0.5">Permitir cancelamento sem taxa penal após preenchimento da escala (Não recomendado).</p>
                        </div>
                        <button 
                          onClick={() => handleToggleSetting('cancelamento')}
                          className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 focus:outline-none ${
                            settings.cancelamento ? 'bg-brand-dark' : 'bg-slate-300'
                          }`}
                        >
                          <div className={`w-4 h-4 rounded-full bg-white transition-transform duration-200 transform ${
                            settings.cancelamento ? 'translate-x-6' : 'translate-x-0'
                          }`} />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Company Info modification */}
                  <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm space-y-6">
                    <h3 className="text-sm font-extrabold text-slate-900 border-b border-slate-100 pb-3">Dados Corporativos</h3>
                    
                    <form onSubmit={(e) => { e.preventDefault(); triggerToast('Alterações salvas com sucesso!'); }} className="space-y-4 text-xs">
                      <div>
                        <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Nome da Empresa</label>
                        <input type="text" defaultValue="Bistrô Chef" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-brand-dark font-medium" />
                      </div>
                      
                      <div>
                        <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">E-mail Comercial</label>
                        <input type="email" defaultValue="contato@bistrochef.com.br" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-brand-dark font-medium" />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">CNPJ</label>
                          <input type="text" defaultValue="12.345.678/0001-90" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none font-medium" />
                        </div>
                        <div>
                          <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Telefone</label>
                          <input type="text" defaultValue="(85) 99725-4989" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none font-medium" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Segmento</label>
                        <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none font-medium">
                          <option>Restaurante</option>
                          <option>Bar / Pub</option>
                          <option>Buffet / Eventos</option>
                          <option>Hotelaria</option>
                        </select>
                      </div>

                      <button type="submit" className="w-full mt-4 py-3 bg-brand-dark hover:bg-slate-800 text-white font-bold rounded-xl shadow-md transition-all">
                        Salvar Alterações
                      </button>
                    </form>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Persistent Footer with Interactive hints */}
          <footer className="mt-8 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between text-[11px] text-slate-400 gap-4">
            <span>© 2026 Escala.io - Conectando profissionais e estabelecimentos com máxima transparência.</span>
            <div className="flex gap-4">
              <a href="#planos" onClick={onClose} className="hover:underline font-bold text-slate-500">Voltar aos planos</a>
              <span className="text-emerald-500 font-bold">✓ Ambiente Seguro Sandbox</span>
            </div>
          </footer>
        </div>
      </main>
    </div>

      {/* NEW VACANCY SIMULATION MODAL (Dialog box) */}
      <AnimatePresence>
        {newVacancyModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setNewVacancyModal(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl p-6 shadow-2xl relative w-full max-w-md z-10 space-y-4"
            >
              <button 
                onClick={() => setNewVacancyModal(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div>
                <h3 className="text-base font-display font-black text-slate-900 flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-brand-dark" /> Publicar Vaga (Simulação)
                </h3>
                <p className="text-slate-500 text-xs mt-1">Os profissionais registrados na plataforma receberão notificações em lote instantaneamente.</p>
              </div>

              <form onSubmit={handleCreateVacancy} className="space-y-3.5 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Cargo / Função Requerida</label>
                  <input 
                    type="text" 
                    placeholder="Ex: Garçom Extra, Auxiliar de Cozinha, Bartender" 
                    value={newCargo}
                    onChange={(e) => setNewCargo(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-brand-dark font-medium"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Local de Atuação</label>
                  <input 
                    type="text" 
                    value={newLocal}
                    onChange={(e) => setNewLocal(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-brand-dark font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Valor Oferecido (Média de Mercado)</label>
                  <input 
                    type="text" 
                    value={newValor}
                    onChange={(e) => setNewValor(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-brand-dark font-medium"
                  />
                </div>

                <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-200/50 flex gap-2 text-[10px] text-emerald-800 leading-normal">
                  <Info className="w-4 h-4 shrink-0 text-emerald-600 mt-0.5" />
                  <span>Esta vaga será enviada via WhatsApp e Push para todos os profissionais ativos da sua região em segundos após salvar.</span>
                </div>

                <button 
                  type="submit" 
                  className="w-full py-3 bg-brand-dark hover:bg-slate-800 text-white font-extrabold rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Zap className="w-4 h-4 text-brand-accent animate-pulse" /> Publicar Vaga para Rede
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* FLOATING SUCCESS TOAST NOTIFICATION */}
      <AnimatePresence>
        {showNotification && (
          <motion.div 
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white text-xs font-bold px-5 py-3 rounded-2xl shadow-2xl border border-slate-800 flex items-center gap-2.5 min-w-[280px]"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{showNotification}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
