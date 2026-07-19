import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Smartphone,
  Sparkles,
  Search,
  CalendarDays,
  Coins,
  User,
  Star,
  Award,
  ShieldCheck,
  MessageSquare,
  MapPin,
  CheckCircle,
  FileCheck,
  Clock,
  ChevronRight,
  ArrowLeft,
  QrCode,
  Send,
  SlidersHorizontal,
  Trophy,
  Bell,
  Heart,
  Share2,
  Lock,
  ThumbsUp,
  AlertCircle,
  Check,
  Zap,
  Info
} from 'lucide-react';

// Custom high-fidelity brand Logo component
const EscalaLogo = ({ className = "w-28 h-12", dark = false }) => (
  <svg className={className} viewBox="0 0 160 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(10, 0)">
      <path d="M50 20 H90 C98.3 20 105 26.7 105 35 C105 37.8 102.8 40 100 40 H50" stroke={dark ? "#042E22" : "white"} strokeWidth="10" strokeLinecap="round" />
      <path d="M55 40 H95" stroke="#F44B7E" strokeWidth="10" strokeLinecap="round" />
      <path d="M50 60 H90 C98.3 60 105 53.3 105 45 C105 42.2 102.8 40 100 40" stroke={dark ? "#042E22" : "white"} strokeWidth="10" strokeLinecap="round" />
      <circle cx="35" cy="40" r="5" fill="#F44B7E" />
      <circle cx="35" cy="55" r="5" fill={dark ? "#042E22" : "white"} />
    </g>
  </svg>
);

// High-fidelity static data to save tokens and maintain extreme realism
interface Vacancy {
  id: string;
  role: string;
  company: string;
  rating: number;
  reviews: number;
  payout: number;
  date: string;
  hours: string;
  distance: string;
  benefits: string[];
  requirements: string[];
  details: string;
  address: string;
}

const INITIAL_VACANCIES: Vacancy[] = [
  {
    id: 'v1',
    role: 'Garçom(a)',
    company: 'Varanda Grill',
    rating: 4.8,
    reviews: 127,
    payout: 180.00,
    date: 'Hoje, 18/05',
    hours: '18:00 às 00:00',
    distance: '2,4 km',
    benefits: ['Refeição no local', 'Vale transporte', 'Bonificações'],
    requirements: ['Experiência mínima de 6 meses', 'Idade mínima de 18 anos', 'Uniforme preto (calça e camisa)'],
    details: 'Buscamos profissional comunicativo, ágil e com boa postura para atuar no atendimento de salão, anotação de pedidos e suporte às mesas.',
    address: 'Rua das Palmeiras, 123 - Vila Madalena, São Paulo - SP'
  },
  {
    id: 'v2',
    role: 'Ajudante de Cozinha',
    company: 'Bistrô Chef',
    rating: 4.9,
    reviews: 84,
    payout: 160.00,
    date: 'Amanhã, 19/05',
    hours: '12:00 às 20:00',
    distance: '1,8 km',
    benefits: ['Refeição no local', 'Uniforme fornecido'],
    requirements: ['Agilidade e organização', 'Boas Práticas de Manipulação de Alimentos'],
    details: 'Suporte ao chefe de cozinha, pré-preparo de ingredientes, higienização de utensílios e organização da praça de trabalho.',
    address: 'Av. dos Pinheiros, 456 - Pinheiros, São Paulo - SP'
  },
  {
    id: 'v3',
    role: 'Atendente de Caixa',
    company: 'Terrazza Italiana',
    rating: 4.7,
    reviews: 95,
    payout: 170.00,
    date: 'Seg, 20/05',
    hours: '17:00 às 23:00',
    distance: '3,1 km',
    benefits: ['Vale transporte incluso', 'Jantar no local'],
    requirements: ['Simpatia', 'Facilidade com sistemas de PDV'],
    details: 'Operação de caixa registradora, processamento de pagamentos, atendimento cortês aos clientes e fechamento de turno.',
    address: 'Alameda Santos, 789 - Cerqueira César, São Paulo - SP'
  },
  {
    id: 'v4',
    role: 'Staff para Eventos',
    company: 'Eventos Premium',
    rating: 5.0,
    reviews: 210,
    payout: 200.00,
    date: 'Sáb, 24/05',
    hours: '15:00 às 23:00',
    distance: '5,6 km',
    benefits: ['Alimentação no local', 'Translado de volta incluso'],
    requirements: ['Excelente comunicação', 'Traje social completo'],
    details: 'Recepção de convidados de alto padrão, credenciamento, apoio organizacional e distribuição de brindes corporativos.',
    address: 'Av. das Nações Unidas, 12901 - Brooklin, São Paulo - SP'
  }
];

export default function ProfessionalApp() {
  // Simulator navigation and interaction state
  const [activeScreen, setActiveScreen] = useState('splash');
  const [onboardingStep, setOnboardingStep] = useState(0);
  const [selectedVacancy, setSelectedVacancy] = useState<Vacancy | null>(null);
  const [activeTab, setActiveTab] = useState('inicio'); // inicio, vagas, agenda, carteira, perfil
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('todas'); // todas, hoje, perto, fds
  
  // Interactive mock server-like state
  const [vacancies, setVacancies] = useState<Vacancy[]>(INITIAL_VACANCIES);
  const [appliedVacancyIds, setAppliedVacancyIds] = useState<string[]>([]);
  const [agendaFilter, setAgendaFilter] = useState<'confirmadas' | 'pendentes' | 'concluidas'>('confirmadas');
  const [walletBalance, setWalletBalance] = useState(1256.80);
  const [walletTotalMonth, setWalletTotalMonth] = useState(3480.50);
  const [transactions, setTransactions] = useState([
    { id: 't1', title: 'Pagamento recebido', company: 'Bistrô Chef', date: '15/05 · 14:10', value: 160.00, type: 'payout' },
    { id: 't2', title: 'Saque via PIX', company: 'Banco Inter', date: '14/05 · 12:45', value: -500.00, type: 'withdrawal' },
    { id: 't3', title: 'Pagamento recebido', company: 'Terrazza Italiana', date: '13/05 · 19:21', value: 170.00, type: 'payout' },
    { id: 't4', title: 'Taxa de serviço', company: 'Escala.io', date: '13/05 · 19:20', value: -9.90, type: 'fee' }
  ]);

  // Check-in and work shift states
  const [isShiftActive, setIsShiftActive] = useState(false);
  const [shiftSeconds, setShiftSeconds] = useState(0);
  const [showToast, setShowToast] = useState<{ show: boolean; msg: string; type: 'success' | 'info' }>({ show: false, msg: '', type: 'success' });
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { sender: 'company', text: 'Olá, Mariana! Tudo certo? Confirmamos sua diária como Garçom(a) amanhã no Varanda Grill das 18h às 00h. Pode nos confirmar presença?', time: '10:30' },
    { sender: 'user', text: 'Olá! Tudo certo sim 😊 Confirmo minha presença!', time: '10:31' },
    { sender: 'company', text: 'Ótimo! Endereço do evento: Rua das Palmeiras, 123. Referência: Próximo ao supermercado Pão de Açúcar.', time: '10:32' },
    { sender: 'user', text: 'Perfeito! Já salvei aqui. Até amanhã!', time: '10:33' }
  ]);

  // Auto-triggering timer for running shift
  useEffect(() => {
    let interval: any;
    if (isShiftActive) {
      interval = setInterval(() => {
        setShiftSeconds(prev => prev + 1);
      }, 1000);
    } else {
      setShiftSeconds(0);
    }
    return () => clearInterval(interval);
  }, [isShiftActive]);

  // Toast helper
  const triggerToast = (msg: string, type: 'success' | 'info' = 'success') => {
    setShowToast({ show: true, msg, type });
    setTimeout(() => {
      setShowToast(prev => ({ ...prev, show: false }));
    }, 3000);
  };

  // Interaction handlers
  const handleApply = (vacancy: Vacancy) => {
    if (appliedVacancyIds.includes(vacancy.id)) return;
    setAppliedVacancyIds(prev => [...prev, vacancy.id]);
    triggerToast(`Candidatura enviada para ${vacancy.company}!`);
    
    // Add to agenda as pending or confirmed depending on app logic
    setTimeout(() => {
      setActiveTab('agenda');
      setAgendaFilter('confirmadas');
      setActiveScreen('app');
    }, 1200);
  };

  const handleWithdrawal = () => {
    if (walletBalance <= 0) {
      triggerToast('Você não possui saldo disponível para saque.', 'info');
      return;
    }
    const amountToWithdraw = walletBalance;
    setWalletBalance(0);
    setTransactions(prev => [
      { id: Date.now().toString(), title: 'Saque Instantâneo PIX', company: 'Conta Pessoal', date: 'Hoje · Agora', value: -amountToWithdraw, type: 'withdrawal' },
      ...prev
    ]);
    triggerToast('PIX transferido! R$ ' + amountToWithdraw.toFixed(2) + ' enviado para sua conta.', 'success');
  };

  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setChatMessages(prev => [...prev, { sender: 'user', text: chatInput, time: timeStr }]);
    setChatInput('');
    
    // Auto-respond from company after 1.5 seconds for extreme feel of live app
    setTimeout(() => {
      setChatMessages(prev => [...prev, { 
        sender: 'company', 
        text: 'Obrigado por avisar! Nosso gerente de turno já recebeu sua mensagem e estará te esperando.', 
        time: timeStr 
      }]);
    }, 1500);
  };

  const toggleShift = () => {
    if (!isShiftActive) {
      setIsShiftActive(true);
      triggerToast('Jornada iniciada com sucesso! GPS ativo.', 'success');
    } else {
      setIsShiftActive(false);
      // Payout simulated after shift completion
      setWalletBalance(prev => prev + 180.00);
      setWalletTotalMonth(prev => prev + 180.00);
      setTransactions(prev => [
        { id: Date.now().toString(), title: 'Diária Liquidada', company: 'Varanda Grill', date: 'Hoje · Agora', value: 180.00, type: 'payout' },
        ...prev
      ]);
      triggerToast('Jornada finalizada! R$ 180,00 adicionados à sua carteira.', 'success');
      setActiveTab('carteira');
    }
  };

  const formatTime = (totalSec: number) => {
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  // Onboarding messages
  const onboardingSlides = [
    {
      title: 'Encontre diárias perto de você',
      desc: 'Descubra vagas imediatas em restaurantes, bares e eventos bem avaliados de forma totalmente geolocalizada.',
      color: 'bg-emerald-950'
    },
    {
      title: 'Construa sua reputação',
      desc: 'Cada turno concluído é uma oportunidade de receber nota 5 estrelas, acumular conquistas e subir no ranking.',
      color: 'bg-brand-dark-soft'
    },
    {
      title: 'Receba seus pagamentos rápidos',
      desc: 'Terminou o turno? O restaurante libera e você saca o dinheiro via PIX instantâneo direto no seu bolso.',
      color: 'bg-brand-dark'
    }
  ];

  return (
    <section className="py-20 bg-slate-50 relative overflow-hidden" id="aplicativo-profissional">
      {/* Decorative vector meshes */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-brand-soft rounded-full filter blur-3xl opacity-50 -z-10" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-emerald-50 rounded-full filter blur-3xl opacity-50 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-light bg-brand-soft px-3 py-1 rounded-full border border-brand-light/10 inline-block">
            Simulador Mobile Interativo
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-black text-slate-900 tracking-tight">
            Experimente o aplicativo do profissional
          </h2>
          <p className="text-slate-600 text-lg">
            Colocamos o profissional parceiro no centro da operação. Navegue pelo fluxo real do aplicativo do trabalhador através do simulador de iPhone abaixo.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT COLUMN: GUIDED DEMO PATHS & EXPLANATORY ACCORDION */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl space-y-6">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-brand-soft rounded-xl text-brand-light">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Guia de Demonstração</h3>
                  <p className="text-xs text-slate-500">Clique nos atalhos abaixo para saltar direto para qualquer tela do aplicativo:</p>
                </div>
              </div>

              {/* Grid of quick simulation entry points */}
              <div className="grid grid-cols-2 sm:grid-cols-2 gap-3">
                <button
                  onClick={() => { setActiveScreen('splash'); }}
                  className={`p-3 text-left rounded-xl border text-xs font-semibold transition-all flex items-center gap-2 ${
                    activeScreen === 'splash' ? 'border-brand-light bg-brand-soft text-brand-dark' : 'border-slate-150 bg-slate-50 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <Smartphone className="w-4 h-4 shrink-0 text-brand-light" />
                  <span>1. Splash Screen</span>
                </button>

                <button
                  onClick={() => { setActiveScreen('login'); }}
                  className={`p-3 text-left rounded-xl border text-xs font-semibold transition-all flex items-center gap-2 ${
                    activeScreen === 'login' ? 'border-brand-light bg-brand-soft text-brand-dark' : 'border-slate-150 bg-slate-50 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <Lock className="w-4 h-4 shrink-0 text-brand-light" />
                  <span>2. Login & FaceID</span>
                </button>

                <button
                  onClick={() => { setActiveScreen('onboarding'); setOnboardingStep(0); }}
                  className={`p-3 text-left rounded-xl border text-xs font-semibold transition-all flex items-center gap-2 ${
                    activeScreen === 'onboarding' ? 'border-brand-light bg-brand-soft text-brand-dark' : 'border-slate-150 bg-slate-50 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <Sparkles className="w-4 h-4 shrink-0 text-brand-light" />
                  <span>3. Onboarding</span>
                </button>

                <button
                  onClick={() => { setActiveScreen('app'); setActiveTab('inicio'); setSelectedVacancy(null); }}
                  className={`p-3 text-left rounded-xl border text-xs font-semibold transition-all flex items-center gap-2 ${
                    activeScreen === 'app' && activeTab === 'inicio' && !selectedVacancy ? 'border-brand-light bg-brand-soft text-brand-dark' : 'border-slate-150 bg-slate-50 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <Search className="w-4 h-4 shrink-0 text-brand-light" />
                  <span>4. Feed de Vagas</span>
                </button>

                <button
                  onClick={() => { setActiveScreen('app'); setActiveTab('agenda'); }}
                  className={`p-3 text-left rounded-xl border text-xs font-semibold transition-all flex items-center gap-2 ${
                    activeScreen === 'app' && activeTab === 'agenda' ? 'border-brand-light bg-brand-soft text-brand-dark' : 'border-slate-150 bg-slate-50 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <CalendarDays className="w-4 h-4 shrink-0 text-brand-light" />
                  <span>5. Agenda & Check-in</span>
                </button>

                <button
                  onClick={() => { setActiveScreen('app'); setActiveTab('carteira'); }}
                  className={`p-3 text-left rounded-xl border text-xs font-semibold transition-all flex items-center gap-2 ${
                    activeScreen === 'app' && activeTab === 'carteira' ? 'border-brand-light bg-brand-soft text-brand-dark' : 'border-slate-150 bg-slate-50 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <Coins className="w-4 h-4 shrink-0 text-brand-light" />
                  <span>6. Carteira & Saques</span>
                </button>

                <button
                  onClick={() => { setActiveScreen('app'); setActiveTab('perfil'); }}
                  className={`p-3 text-left rounded-xl border text-xs font-semibold transition-all flex items-center gap-2 ${
                    activeScreen === 'app' && activeTab === 'perfil' ? 'border-brand-light bg-brand-soft text-brand-dark' : 'border-slate-150 bg-slate-50 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <User className="w-4 h-4 shrink-0 text-brand-light" />
                  <span>7. Perfil & Conquistas</span>
                </button>

                <button
                  onClick={() => { setActiveScreen('chat'); }}
                  className={`p-3 text-left rounded-xl border text-xs font-semibold transition-all flex items-center gap-2 ${
                    activeScreen === 'chat' ? 'border-brand-light bg-brand-soft text-brand-dark' : 'border-slate-150 bg-slate-50 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <MessageSquare className="w-4 h-4 shrink-0 text-brand-light" />
                  <span>8. Chat Suporte</span>
                </button>
              </div>

              {/* Informative card explaining value prop */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-xs text-slate-600 space-y-2.5">
                <p className="font-bold text-slate-800 flex items-center gap-1">
                  <Info className="w-4 h-4 text-emerald-600" />
                  Por que o aplicativo atrai os melhores?
                </p>
                <p className="leading-relaxed">
                  Para os profissionais autônomos e staff extra, a informalidade gera insegurança. Com a <strong>Escala.app</strong>, cada turno conta com contrato digital de assinatura automática, seguro de acidentes pessoais integrado por turno, pagamento imediato e sistema de ranqueamento que recompensa pontualidade.
                </p>
              </div>
            </div>

            {/* Feature details bento lists */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-5 bg-white rounded-2xl border border-slate-100 shadow-sm space-y-2">
                <ShieldCheck className="w-6 h-6 text-emerald-600" />
                <h4 className="font-bold text-slate-900 text-sm">Segurança Jurídica</h4>
                <p className="text-xs text-slate-500 leading-relaxed">Contrato digital em blockchain validado no início do turno elimina qualquer vínculo empregatício.</p>
              </div>
              <div className="p-5 bg-white rounded-2xl border border-slate-100 shadow-sm space-y-2">
                <Coins className="w-6 h-6 text-brand-light" />
                <h4 className="font-bold text-slate-900 text-sm">PIX Automático</h4>
                <p className="text-xs text-slate-500 leading-relaxed">Liberação de caixa instantânea pelo restaurante direto para a carteira digital integrada.</p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: THE HIGH-FIDELITY iPHONE INTERACTIVE SIMULATOR */}
          <div className="lg:col-span-6 flex justify-center">
            {/* iPhone Chassis frame with notch, glass shine and shadows */}
            <div className="relative w-[340px] h-[690px] bg-slate-950 rounded-[50px] p-3.5 shadow-2xl border-[6px] border-slate-800 ring-8 ring-slate-900 flex flex-col overflow-hidden">
              
              {/* iPhone Dynamic Island Speaker Notch */}
              <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-40 flex items-center justify-between px-3">
                <span className="w-2.5 h-2.5 rounded-full bg-neutral-900 border border-neutral-800" />
                <span className="w-12 h-1 bg-neutral-900 rounded-full" />
                <span className="w-2 h-2 rounded-full bg-slate-900" />
              </div>

              {/* iPhone Status Bar */}
              <div className="w-full bg-transparent px-6 pt-1 pb-2 flex justify-between items-center text-[11px] font-semibold font-mono z-30 shrink-0 text-slate-300">
                <span>9:41</span>
                <div className="flex items-center gap-1.5">
                  <span className="text-[9px]">5G</span>
                  <div className="w-5 h-2.5 border border-slate-300 rounded-sm p-0.5 flex items-center">
                    <div className="w-3.5 h-full bg-slate-300 rounded-2xs" />
                  </div>
                </div>
              </div>

              {/* Active Toast Notification (in-app animation overlay) */}
              <AnimatePresence>
                {showToast.show && (
                  <motion.div
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 10 }}
                    exit={{ opacity: 0, y: -50 }}
                    className="absolute top-10 left-4 right-4 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2 text-xs border border-white/10"
                  >
                    {showToast.type === 'success' ? (
                      <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    ) : (
                      <Info className="w-4 h-4 text-brand-light shrink-0" />
                    )}
                    <span className="font-medium leading-tight">{showToast.msg}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* SCREEN CONTENT FRAME */}
              <div className="flex-1 bg-white rounded-[38px] overflow-hidden flex flex-col relative text-slate-900 select-none">
                
                <AnimatePresence mode="wait">
                  {/* SPLASH SCREEN */}
                  {activeScreen === 'splash' && (
                    <motion.div
                      key="splash-screen"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-brand-dark flex flex-col justify-between p-6 text-white"
                    >
                      {/* Abstract green vector circles in background */}
                      <div className="absolute top-10 right-0 w-40 h-40 bg-brand-dark-soft rounded-full filter blur-xl opacity-40 -z-10" />
                      <div className="absolute bottom-10 left-0 w-32 h-32 bg-brand-dark-soft rounded-full filter blur-xl opacity-30 -z-10" />

                      <div /> {/* Spacer */}
                      <div className="text-center space-y-4">
                        <EscalaLogo />
                        <h1 className="text-white font-display font-medium text-xl leading-snug max-w-xs mx-auto">
                          Sua próxima escala, <br />
                          <span className="text-brand-light font-black">novas oportunidades</span>.
                        </h1>
                      </div>
                      
                      <div className="space-y-6 text-center">
                        <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">
                          Conectamos talentos <br />a grandes equipes
                        </p>
                        
                        {/* Progress line indicator */}
                        <div className="w-20 h-1 bg-white/25 mx-auto rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: '100%' }}
                            transition={{ duration: 2.5 }}
                            onAnimationComplete={() => setActiveScreen('login')}
                            className="h-full bg-brand-light"
                          />
                        </div>

                        <button 
                          onClick={() => setActiveScreen('login')}
                          className="text-xs text-brand-light hover:text-white font-bold tracking-wide"
                        >
                          Pular carregamento
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* LOGIN SCREEN */}
                  {activeScreen === 'login' && (
                    <motion.div
                      key="login-screen"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-white flex flex-col p-6 justify-between overflow-y-auto"
                    >
                      <div className="text-center pt-4 space-y-3">
                        <EscalaLogo dark />
                        <p className="text-xs text-slate-500 max-w-[200px] mx-auto">
                          Sua próxima escala, novas oportunidades.
                        </p>
                      </div>

                      <div className="space-y-4 my-auto">
                        {/* Social logins */}
                        <button 
                          onClick={() => setActiveScreen('onboarding')} 
                          className="w-full py-2.5 px-4 bg-slate-900 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors cursor-pointer"
                        >
                          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                            <path d="M12.24 10.285V13.4h6.887C18.2 15.614 15.645 18 12.24 18c-3.86 0-7-3.14-7-7s3.14-7 7-7c1.7 0 3.3.61 4.5 1.74l2.42-2.42C17.445 1.625 14.945 1 12.24 1c-5.5 0-10 4.5-10 10s4.5 10 10 10c5.13 0 9.74-3.69 9.74-9.715 0-.6-.05-1.18-.14-1.714l-9.6 1e-5z" />
                          </svg>
                          Entrar com o Google
                        </button>
                        
                        <button 
                          onClick={() => setActiveScreen('onboarding')} 
                          className="w-full py-2.5 px-4 bg-white text-slate-900 border border-slate-200 rounded-xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-.96.04-2.13.64-2.82 1.45-.6.68-1.12 1.82-.98 2.93.12.02.14.02.16.02.93 0 2.0-.53 2.65-1.34z" />
                          </svg>
                          Entrar com a Apple
                        </button>

                        <div className="relative flex py-2 items-center">
                          <div className="flex-grow border-t border-slate-200"></div>
                          <span className="flex-shrink mx-4 text-[10px] text-slate-400 font-bold uppercase">ou continue com</span>
                          <div className="flex-grow border-t border-slate-200"></div>
                        </div>

                        {/* Traditional Input form */}
                        <div className="space-y-2.5 text-left">
                          <label className="text-[10px] text-slate-400 font-bold block uppercase">CPF ou E-mail</label>
                          <input 
                            type="text" 
                            placeholder="000.000.000-00" 
                            className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:border-brand-light"
                            defaultValue="123.456.789-00"
                          />
                          <label className="text-[10px] text-slate-400 font-bold block uppercase">Senha</label>
                          <input 
                            type="password" 
                            placeholder="Sua senha secreta" 
                            className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:border-brand-light"
                            defaultValue="password123"
                          />
                        </div>

                        <div className="text-right">
                          <button onClick={() => triggerToast('Link de recuperação enviado.', 'info')} className="text-[10px] text-brand-light font-bold">
                            Esqueci minha senha
                          </button>
                        </div>

                        <button 
                          onClick={() => setActiveScreen('onboarding')}
                          className="w-full py-2.5 bg-brand-light hover:bg-brand-accent text-white font-bold rounded-xl text-xs shadow-md shadow-brand-light/20 transition-all cursor-pointer"
                        >
                          Entrar
                        </button>
                      </div>

                      <div className="space-y-4 pt-2">
                        {/* Biometrics */}
                        <div className="grid grid-cols-2 gap-2">
                          <button 
                            onClick={() => { setActiveScreen('onboarding'); triggerToast('Acesso via FaceID autorizado!'); }}
                            className="p-2 border border-slate-200 rounded-xl text-[10px] font-bold flex items-center justify-center gap-1.5 hover:bg-slate-50 cursor-pointer"
                          >
                            <User className="w-3.5 h-3.5 text-slate-500" /> Face ID
                          </button>
                          <button 
                            onClick={() => { setActiveScreen('onboarding'); triggerToast('Acesso via Biometria autorizado!'); }}
                            className="p-2 border border-slate-200 rounded-xl text-[10px] font-bold flex items-center justify-center gap-1.5 hover:bg-slate-50 cursor-pointer"
                          >
                            <ShieldCheck className="w-3.5 h-3.5 text-slate-500" /> Biometria
                          </button>
                        </div>

                        <div className="text-center">
                          <span className="text-[10px] text-slate-400 font-semibold">Ainda não tem conta? </span>
                          <button onClick={() => setActiveScreen('onboarding')} className="text-[10px] text-brand-light font-bold">
                            Criar minha conta
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* ONBOARDING CAROUSEL */}
                  {activeScreen === 'onboarding' && (
                    <motion.div
                      key="onboarding-screen"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-white flex flex-col justify-between p-6 overflow-y-auto"
                    >
                      <div className="flex justify-between items-center">
                        <EscalaLogo dark className="w-20 h-10" />
                        <span className="text-xs text-slate-400 font-bold font-mono">
                          {onboardingStep + 1} / 3
                        </span>
                      </div>

                      {/* Animated slide content */}
                      <div className="space-y-6 my-auto text-center">
                        {/* Image mock box */}
                        <div className={`aspect-video w-full rounded-2xl ${onboardingSlides[onboardingStep].color} flex items-center justify-center p-6 text-white relative overflow-hidden shadow-lg`}>
                          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
                          
                          {onboardingStep === 0 && (
                            <div className="text-center space-y-2">
                              <MapPin className="w-10 h-10 text-brand-light mx-auto animate-bounce" />
                              <div className="bg-white/10 text-[9px] px-2 py-1 rounded-full border border-white/15">
                                Varanda Grill (2.4 km) - R$ 180
                              </div>
                            </div>
                          )}

                          {onboardingStep === 1 && (
                            <div className="text-center space-y-2">
                              <Trophy className="w-10 h-10 text-yellow-400 mx-auto fill-yellow-400 animate-pulse" />
                              <div className="bg-white/10 text-[9px] px-2.5 py-1 rounded-full border border-white/15 font-bold flex items-center gap-1">
                                <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                                Nível Ouro (4.9 Estrelas)
                              </div>
                            </div>
                          )}

                          {onboardingStep === 2 && (
                            <div className="text-center space-y-2">
                              <Coins className="w-10 h-10 text-emerald-400 mx-auto animate-pulse" />
                              <div className="bg-emerald-500 text-slate-900 text-[9px] px-2.5 py-1 rounded-full font-black uppercase">
                                Saque via PIX Liberado
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="space-y-2 text-center">
                          <h2 className="font-display font-black text-lg text-slate-900 leading-tight">
                            {onboardingSlides[onboardingStep].title}
                          </h2>
                          <p className="text-xs text-slate-500 leading-relaxed max-w-xs mx-auto">
                            {onboardingSlides[onboardingStep].desc}
                          </p>
                        </div>

                        {/* Slider indicator dots */}
                        <div className="flex justify-center gap-1.5">
                          {[0, 1, 2].map((i) => (
                            <span 
                              key={i} 
                              className={`h-1.5 rounded-full transition-all duration-350 ${
                                onboardingStep === i ? 'w-5 bg-brand-light' : 'w-1.5 bg-slate-200'
                              }`} 
                            />
                          ))}
                        </div>
                      </div>

                      <div className="flex justify-between items-center pt-2">
                        <button 
                          onClick={() => { setActiveScreen('app'); setActiveTab('inicio'); }}
                          className="text-xs text-slate-400 font-bold hover:text-slate-900"
                        >
                          Pular
                        </button>
                        
                        <button
                          onClick={() => {
                            if (onboardingStep < 2) {
                              setOnboardingStep(prev => prev + 1);
                            } else {
                              setActiveScreen('app');
                              setActiveTab('inicio');
                            }
                          }}
                          className="px-5 py-2 bg-brand-light hover:bg-brand-accent text-white font-bold rounded-xl text-xs shadow-md shadow-brand-light/10 flex items-center gap-1.5 cursor-pointer"
                        >
                          <span>{onboardingStep === 2 ? 'Começar' : 'Próximo'}</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* APP ROOT SYSTEM */}
                  {activeScreen === 'app' && (
                    <motion.div
                      key="app-main"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-slate-50 flex flex-col justify-between"
                    >
                      {/* SUB-SCREEN CONTROLLER */}
                      <div className="flex-1 flex flex-col overflow-y-auto">
                        
                        {/* SCREEN 4.1: INÍCIO (FEED) */}
                        {activeTab === 'inicio' && !selectedVacancy && (
                          <div className="flex-grow flex flex-col p-4 space-y-4">
                            {/* Header Greeting */}
                            <div className="flex justify-between items-center">
                              <div>
                                <h3 className="font-display font-black text-slate-900 text-lg">Olá, Mariana! 👋</h3>
                                <p className="text-[10px] text-slate-500">Pronta para sua próxima escala?</p>
                              </div>
                              <button onClick={() => triggerToast('Nenhuma notificação nova no momento.', 'info')} className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 relative">
                                <Bell className="w-4 h-4" />
                                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-light rounded-full" />
                              </button>
                            </div>

                            {/* MAPA RADAR DE OPORTUNIDADES EM TEMPO REAL */}
                            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-3 text-white overflow-hidden relative shadow-xs">
                              <div className="flex justify-between items-center mb-2">
                                <span className="text-[9px] font-black tracking-wider uppercase text-emerald-400 bg-emerald-500/15 px-2 py-0.5 rounded-full border border-emerald-500/20 flex items-center gap-1.5">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                                  Radar de Empregos Ativo
                                </span>
                                <span className="text-[8px] text-slate-400 font-bold">São Paulo, SP</span>
                              </div>
                              
                              {/* Abstract Map Canvas Mockup */}
                              <div className="h-28 bg-slate-950 rounded-xl relative border border-slate-800/80 overflow-hidden flex items-center justify-center">
                                {/* Grid Background */}
                                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:12px_12px]" />
                                
                                {/* Radial Sonar Ring Animation */}
                                <div className="absolute w-24 h-24 border-2 border-emerald-500/10 rounded-full animate-ping opacity-60 pointer-events-none" />
                                <div className="absolute w-12 h-12 border-2 border-emerald-500/20 rounded-full animate-pulse opacity-40 pointer-events-none" />
                                
                                {/* Abstract Road Lines (Minimal SVG) */}
                                <svg className="absolute inset-0 w-full h-full text-slate-800/30" stroke="currentColor" strokeWidth="1.5" fill="none">
                                  <path d="M-10,40 L300,50 M80,-10 L70,150 M140,-10 L150,150 M-10,90 L300,100" />
                                  <circle cx="80" cy="45" r="2" className="text-emerald-500" fill="currentColor" />
                                  <circle cx="145" cy="95" r="2" className="text-emerald-500" fill="currentColor" />
                                </svg>

                                {/* Interactive pulsing map pins */}
                                {vacancies.map((v, idx) => {
                                  // assign mock coordinates for the 3 sample jobs
                                  const coords = [
                                    { x: '25%', y: '35%' },
                                    { x: '55%', y: '65%' },
                                    { x: '75%', y: '25%' }
                                  ];
                                  const pos = coords[idx % coords.length];
                                  return (
                                    <button
                                      key={v.id}
                                      onClick={() => setSelectedVacancy(v)}
                                      className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                                      style={{ left: pos.x, top: pos.y }}
                                    >
                                      <span className="absolute -inset-1.5 rounded-full bg-emerald-400/30 animate-ping" />
                                      <div className="relative bg-emerald-500 text-white font-black text-[6px] px-1.5 py-0.5 rounded-md shadow-lg border border-emerald-400/30 flex items-center gap-0.5 group-hover:bg-brand-light transition-all">
                                        📍 R$ {v.payout.toFixed(0)}
                                      </div>
                                    </button>
                                  );
                                })}

                                {/* Center locator for user */}
                                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                                  <span className="absolute -inset-2 rounded-full bg-brand-light/30 animate-pulse" />
                                  <div className="w-3 h-3 rounded-full bg-brand-light border-2 border-white shadow-md" />
                                </div>
                              </div>
                              <p className="text-[8px] text-slate-400 font-bold leading-none mt-2 text-center">Toque nos pins verdes do mapa para ver os detalhes da diária e se candidatar imediatamente!</p>
                            </div>

                            {/* Search bar input placeholder */}
                            <div className="relative">
                              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                              <input 
                                type="text"
                                placeholder="Buscar restaurante ou cargo..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-slate-100 hover:bg-slate-150/70 py-2.5 pl-10 pr-4 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-brand-light"
                              />
                            </div>

                            {/* Filter Pills */}
                            <div className="flex gap-1.5 overflow-x-auto pb-1 max-w-full">
                              {[
                                { id: 'todas', label: 'Todas as vagas' },
                                { id: 'perto', label: 'Perto de mim' },
                                { id: 'hoje', label: 'Para Hoje' },
                                { id: 'fds', label: 'Finais de semana' }
                              ].map((pill) => (
                                <button
                                  key={pill.id}
                                  onClick={() => setSelectedFilter(pill.id)}
                                  className={`px-3 py-1.5 rounded-full text-[10px] font-bold shrink-0 transition-colors ${
                                    selectedFilter === pill.id
                                      ? 'bg-brand-dark text-white'
                                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                                  }`}
                                >
                                  {pill.label}
                                </button>
                              ))}
                            </div>

                            {/* Vacancy Feed list */}
                            <div className="space-y-3">
                              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex justify-between">
                                <span>Vagas disponíveis</span>
                                <span className="text-brand-light font-bold">Mais recentes</span>
                              </h4>

                              {vacancies
                                .filter(v => {
                                  // filter by search query
                                  if (searchQuery && !v.role.toLowerCase().includes(searchQuery.toLowerCase()) && !v.company.toLowerCase().includes(searchQuery.toLowerCase())) {
                                    return false;
                                  }
                                  // filter by pills
                                  if (selectedFilter === 'hoje') return v.date.includes('Hoje');
                                  if (selectedFilter === 'perto') return parseFloat(v.distance) < 2.5;
                                  if (selectedFilter === 'fds') return v.date.includes('Sáb') || v.date.includes('Dom');
                                  return true;
                                })
                                .map((vacancy) => {
                                  const isApplied = appliedVacancyIds.includes(vacancy.id);
                                  return (
                                    <div 
                                      key={vacancy.id}
                                      className="bg-white p-4 rounded-2xl border border-slate-150 shadow-sm space-y-3 text-left hover:border-slate-300 transition-all cursor-pointer relative"
                                    >
                                      {isApplied && (
                                        <div className="absolute top-3 right-3 bg-emerald-500 text-white text-[8px] font-black uppercase px-1.5 py-0.5 rounded">
                                          Candidatado
                                        </div>
                                      )}
                                      <div className="flex justify-between items-start">
                                        <div>
                                          <div className="flex items-center gap-1">
                                            <span className="font-display font-black text-slate-900 text-sm">{vacancy.role}</span>
                                            <span className="text-[10px] text-slate-400 font-medium">({vacancy.company})</span>
                                          </div>
                                          <div className="flex items-center gap-1.5 text-[9px] text-slate-500 mt-0.5">
                                            <span className="flex items-center gap-0.5 font-bold text-yellow-600">
                                              ★ {vacancy.rating}
                                            </span>
                                            <span>·</span>
                                            <span>{vacancy.distance} de você</span>
                                          </div>
                                        </div>
                                        <div className="text-right">
                                          <p className="text-xs font-black text-brand-light">R$ {vacancy.payout.toFixed(2)}</p>
                                          <span className="text-[8px] text-slate-400 block font-semibold">por diária</span>
                                        </div>
                                      </div>

                                      <div className="bg-slate-50 p-2.5 rounded-xl text-[10px] text-slate-600 space-y-0.5 font-semibold">
                                        <p>📅 {vacancy.date} · {vacancy.hours}</p>
                                        <p className="text-slate-400 text-[9px] font-normal">{vacancy.address}</p>
                                      </div>

                                      <div className="flex gap-1">
                                        {vacancy.benefits.slice(0, 2).map((b, i) => (
                                          <span key={i} className="text-[8px] bg-brand-soft text-brand-light px-2 py-0.5 rounded font-bold">
                                            {b}
                                          </span>
                                        ))}
                                      </div>

                                      <div className="grid grid-cols-2 gap-2 pt-1">
                                        <button 
                                          onClick={() => setSelectedVacancy(vacancy)}
                                          className="py-1.5 bg-brand-dark hover:bg-slate-800 text-white font-bold rounded-lg text-[10px] text-center"
                                        >
                                          Ver detalhes
                                        </button>
                                        <button 
                                          onClick={() => handleApply(vacancy)}
                                          disabled={isApplied}
                                          className={`py-1.5 rounded-lg text-[10px] font-bold text-center transition-colors ${
                                            isApplied 
                                              ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                                              : 'bg-brand-light hover:bg-brand-accent text-white'
                                          }`}
                                        >
                                          {isApplied ? 'Enviado' : 'Quero esta vaga'}
                                        </button>
                                      </div>
                                    </div>
                                  );
                                })}
                            </div>
                          </div>
                        )}

                        {/* SCREEN 4.2: VACANCY DETAIL VIEW */}
                        {selectedVacancy && (
                          <div className="flex-grow flex flex-col">
                            {/* Cover photo placeholder */}
                            <div className="h-28 bg-brand-dark text-white p-4 relative flex flex-col justify-between shrink-0">
                              <div className="absolute inset-0 bg-cover bg-center opacity-30 bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80')]"></div>
                              <button 
                                onClick={() => setSelectedVacancy(null)}
                                className="w-8 h-8 rounded-full bg-black/40 flex items-center justify-center text-white backdrop-blur-xs hover:bg-black/60 relative z-10"
                              >
                                <ArrowLeft className="w-4 h-4" />
                              </button>
                              <div className="relative z-10 flex justify-between items-end">
                                <div>
                                  <span className="text-[8px] bg-brand-light font-black uppercase tracking-wider px-1.5 py-0.5 rounded">Destaque</span>
                                  <h3 className="font-display font-black text-sm mt-0.5">{selectedVacancy.role}</h3>
                                  <p className="text-[10px] text-slate-300">{selectedVacancy.company}</p>
                                </div>
                                <div className="text-right">
                                  <p className="text-sm font-black text-brand-light">R$ {selectedVacancy.payout.toFixed(2)}</p>
                                  <span className="text-[7px] text-slate-300 block font-semibold">líquido</span>
                                </div>
                              </div>
                            </div>

                            {/* Detailed text */}
                            <div className="p-4 space-y-4 text-left flex-1 bg-white overflow-y-auto">
                              
                              <div className="grid grid-cols-3 gap-2 text-center">
                                <div className="p-1.5 bg-slate-50 rounded-lg">
                                  <span className="text-[8px] text-slate-400 block uppercase font-bold">Distância</span>
                                  <p className="text-xs font-black text-slate-800">{selectedVacancy.distance}</p>
                                </div>
                                <div className="p-1.5 bg-slate-50 rounded-lg">
                                  <span className="text-[8px] text-slate-400 block uppercase font-bold">Avaliação</span>
                                  <p className="text-xs font-black text-yellow-600 flex justify-center items-center gap-0.5">
                                    ★ {selectedVacancy.rating}
                                  </p>
                                </div>
                                <div className="p-1.5 bg-slate-50 rounded-lg">
                                  <span className="text-[8px] text-slate-400 block uppercase font-bold">Vagas</span>
                                  <p className="text-xs font-black text-slate-800">3 ativas</p>
                                </div>
                              </div>

                              <div className="space-y-1.5">
                                <h4 className="text-[10px] font-bold text-slate-800 uppercase tracking-wider">Sobre a vaga</h4>
                                <p className="text-[10px] text-slate-500 leading-relaxed">
                                  {selectedVacancy.details}
                                </p>
                              </div>

                              <div className="space-y-1.5">
                                <h4 className="text-[10px] font-bold text-slate-800 uppercase tracking-wider">Requisitos</h4>
                                <ul className="text-[10px] text-slate-500 space-y-1">
                                  {selectedVacancy.requirements.map((req, i) => (
                                    <li key={i} className="flex items-start gap-1">
                                      <span className="text-brand-light font-bold">✓</span>
                                      <span>{req}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div className="space-y-1.5">
                                <h4 className="text-[10px] font-bold text-slate-800 uppercase tracking-wider">O que oferecemos</h4>
                                <div className="flex flex-wrap gap-1">
                                  {selectedVacancy.benefits.map((ben, i) => (
                                    <span key={i} className="text-[8px] bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full font-bold border border-emerald-100">
                                      {ben}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              <div className="pt-2">
                                <button
                                  onClick={() => handleApply(selectedVacancy)}
                                  disabled={appliedVacancyIds.includes(selectedVacancy.id)}
                                  className={`w-full py-2.5 rounded-xl text-xs font-black uppercase tracking-wider shadow-md transition-all cursor-pointer ${
                                    appliedVacancyIds.includes(selectedVacancy.id)
                                      ? 'bg-slate-100 text-slate-400 shadow-none cursor-not-allowed'
                                      : 'bg-brand-light hover:bg-brand-accent text-white shadow-brand-light/10'
                                  }`}
                                >
                                  {appliedVacancyIds.includes(selectedVacancy.id) ? 'Candidatura enviada!' : 'Quero esta vaga'}
                                </button>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* SCREEN 4.3: AGENDA (CALENDAR) */}
                        {activeTab === 'agenda' && (
                          <div className="flex-grow flex flex-col p-4 space-y-4">
                            <div>
                              <h3 className="font-display font-black text-slate-900 text-lg">Minha Agenda</h3>
                              <p className="text-[10px] text-slate-500">Organize suas diárias e compromissos</p>
                            </div>

                            {/* Simulated horizontal dates scrollbar */}
                            <div className="flex gap-2 justify-between py-1.5 px-2 bg-white rounded-2xl border border-slate-150">
                              {[
                                { day: 'SEG', num: 13 },
                                { day: 'TER', num: 14 },
                                { day: 'QUA', num: 15 },
                                { day: 'QUI', num: 16, active: true },
                                { day: 'SEX', num: 17 },
                                { day: 'SÁB', num: 18 },
                                { day: 'DOM', num: 19 }
                              ].map((d, i) => (
                                <div 
                                  key={i} 
                                  className={`flex flex-col items-center p-1.5 rounded-xl w-8 transition-colors ${
                                    d.active ? 'bg-brand-dark text-white font-bold' : 'text-slate-400'
                                  }`}
                                >
                                  <span className="text-[7px] block uppercase font-black">{d.day}</span>
                                  <span className="text-xs">{d.num}</span>
                                </div>
                              ))}
                            </div>

                            {/* Filter sub-tabs */}
                            <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl shrink-0">
                              {[
                                { id: 'confirmadas', label: 'Confirmadas' },
                                { id: 'pendentes', label: 'Pendentes' },
                                { id: 'concluidas', label: 'Histórico' }
                              ].map((tab) => (
                                <button
                                  key={tab.id}
                                  onClick={() => setAgendaFilter(tab.id as any)}
                                  className={`py-1.5 rounded-lg text-[9px] font-bold text-center transition-colors cursor-pointer ${
                                    agendaFilter === tab.id
                                      ? 'bg-white text-brand-dark shadow-xs'
                                      : 'text-slate-500 hover:text-slate-900'
                                  }`}
                                >
                                  {tab.label}
                                </button>
                              ))}
                            </div>

                            {/* List filtered agenda */}
                            <div className="space-y-3 text-left">
                              
                              {agendaFilter === 'confirmadas' && (
                                <>
                                  {/* Item 1: active/today shift */}
                                  <div className="bg-white p-4 rounded-2xl border-l-4 border-emerald-500 shadow-sm space-y-3 relative">
                                    <div className="flex justify-between items-start">
                                      <span className="text-[8px] bg-emerald-500 text-white font-black px-1.5 py-0.5 rounded uppercase tracking-wider">
                                        Hoje
                                      </span>
                                      <span className="text-xs font-black text-slate-800">R$ 180,00</span>
                                    </div>
                                    <div>
                                      <h4 className="font-bold text-slate-900 text-xs">Garçom(a) - Varanda Grill</h4>
                                      <p className="text-[9px] text-slate-400 mt-0.5">📅 Hoje às 18:00 · Moema, SP</p>
                                    </div>
                                    <div className="pt-1 flex gap-2">
                                      <button 
                                        onClick={() => setActiveScreen('checkin')}
                                        className="flex-1 py-2 bg-brand-light hover:bg-brand-accent text-white font-black rounded-lg text-[10px] text-center flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                                      >
                                        <QrCode className="w-3.5 h-3.5" />
                                        <span>Registrar Entrada (Check-In)</span>
                                      </button>
                                    </div>
                                  </div>

                                  {/* Item 2: future shift */}
                                  <div className="bg-white p-4 rounded-2xl border border-slate-150 shadow-xs space-y-2.5">
                                    <div className="flex justify-between items-start">
                                      <span className="text-[8px] bg-brand-dark text-white font-bold px-1.5 py-0.5 rounded uppercase">
                                        Confirmado
                                      </span>
                                      <span className="text-xs font-bold text-slate-800">R$ 160,00</span>
                                    </div>
                                    <div>
                                      <h4 className="font-bold text-slate-900 text-xs">Ajudante de Cozinha - Bistrô Chef</h4>
                                      <p className="text-[9px] text-slate-400">📅 Amanhã às 12:00 · Pinheiros, SP</p>
                                    </div>
                                  </div>
                                </>
                              )}

                              {agendaFilter === 'pendentes' && (
                                <div className="bg-white p-4 rounded-2xl border-l-4 border-yellow-500 shadow-sm space-y-3">
                                  <div className="flex justify-between items-start">
                                    <span className="text-[8px] bg-yellow-500 text-slate-900 font-black px-1.5 py-0.5 rounded uppercase">
                                      Pendente
                                    </span>
                                    <span className="text-xs font-black text-slate-800">R$ 200,00</span>
                                  </div>
                                  <div>
                                    <h4 className="font-bold text-slate-900 text-xs">Staff para Eventos - Eventos Premium</h4>
                                    <p className="text-[9px] text-slate-400 mt-0.5">📅 Sáb, 24/05 às 15:00 · Brooklin, SP</p>
                                  </div>
                                  <div className="grid grid-cols-2 gap-2 pt-1">
                                    <button 
                                      onClick={() => {
                                        triggerToast('Convite recusado com sucesso.', 'info');
                                      }}
                                      className="py-1.5 border border-slate-200 text-slate-600 font-bold rounded-lg text-[9px] text-center"
                                    >
                                      Recusar
                                    </button>
                                    <button 
                                      onClick={() => {
                                        setAgendaFilter('confirmadas');
                                        triggerToast('Turno aceito e adicionado à agenda!', 'success');
                                      }}
                                      className="py-1.5 bg-brand-light text-white font-bold rounded-lg text-[9px] text-center"
                                    >
                                      Aceitar Turno
                                    </button>
                                  </div>
                                </div>
                              )}

                              {agendaFilter === 'concluidas' && (
                                <div className="space-y-2">
                                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-150 space-y-1 opacity-75">
                                    <div className="flex justify-between text-[9px]">
                                      <span className="text-slate-400 font-bold">14/05/2026</span>
                                      <span className="text-emerald-600 font-bold">R$ 150,00</span>
                                    </div>
                                    <p className="text-xs font-bold text-slate-800">Madero Steakhouse (Garçom)</p>
                                    <span className="text-[8px] text-emerald-600 font-semibold block">★ 5.0 Avaliado pelo gerente</span>
                                  </div>
                                </div>
                              )}

                            </div>
                          </div>
                        )}

                        {/* SCREEN 4.4: CARTEIRA (WALLET) */}
                        {activeTab === 'carteira' && (
                          <div className="flex-grow flex flex-col p-4 space-y-4">
                            <div>
                              <h3 className="font-display font-black text-slate-900 text-lg font-black">Minha Carteira</h3>
                              <p className="text-[10px] text-slate-500">Seus repasses e pagamentos digitais</p>
                            </div>

                            {/* Wallet green card visual */}
                            <div className="bg-gradient-to-br from-brand-dark to-brand-dark-soft p-5 rounded-2xl text-white shadow-md text-left space-y-4 relative overflow-hidden">
                              <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full filter blur-md pointer-events-none" />
                              
                              <div className="space-y-1">
                                <span className="text-[8px] text-brand-accent uppercase tracking-widest font-black">Saldo Disponível</span>
                                <h2 className="text-2xl font-display font-black text-brand-soft">R$ {walletBalance.toFixed(2)}</h2>
                              </div>

                              <div className="flex justify-between items-center pt-2 border-t border-white/10 text-[9px]">
                                <div>
                                  <span className="text-slate-300 block">Este mês</span>
                                  <span className="font-bold text-white">R$ {walletTotalMonth.toFixed(2)}</span>
                                </div>
                                <div className="text-right">
                                  <span className="text-slate-300 block">Próximo repasse</span>
                                  <span className="font-bold text-emerald-400">Sexta-feira</span>
                                </div>
                              </div>
                            </div>

                            {/* Wallet action pills */}
                            <div className="grid grid-cols-2 gap-2">
                              <button 
                                onClick={handleWithdrawal}
                                className="p-3 bg-brand-light hover:bg-brand-accent text-white rounded-xl text-[10px] font-black uppercase text-center cursor-pointer shadow-sm"
                              >
                                Sacar via PIX
                              </button>
                              <button 
                                onClick={() => triggerToast('Chave PIX copiada para área de transferência!', 'success')}
                                className="p-3 bg-white border border-slate-200 text-slate-700 rounded-xl text-[10px] font-bold uppercase text-center hover:bg-slate-50 cursor-pointer"
                              >
                                Copiar chave
                              </button>
                            </div>

                            {/* Recent transactions lists */}
                            <div className="space-y-2.5 text-left flex-1">
                              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Últimas Movimentações</h4>
                              <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                                {transactions.map((t) => (
                                  <div key={t.id} className="bg-white p-2.5 rounded-xl border border-slate-150 flex justify-between items-center text-[10px]">
                                    <div>
                                      <p className="font-bold text-slate-800">{t.title}</p>
                                      <span className="text-[8px] text-slate-400">{t.company} · {t.date}</span>
                                    </div>
                                    <span className={`font-black ${t.value > 0 ? 'text-emerald-600' : 'text-slate-500'}`}>
                                      {t.value > 0 ? '+' : ''}R$ {t.value.toFixed(2)}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>

                          </div>
                        )}

                        {/* SCREEN 4.5: PERFIL & CONQUISTAS */}
                        {activeTab === 'perfil' && (
                          <div className="flex-grow flex flex-col p-4 space-y-4">
                            {/* Profile Header */}
                            <div className="text-center pt-2 space-y-1.5 relative">
                              <div className="relative inline-block mx-auto">
                                <div className="w-16 h-16 rounded-full bg-slate-900 border-2 border-brand-light text-white font-display font-black text-xl flex items-center justify-center">
                                  MS
                                </div>
                                <span className="absolute bottom-0 right-0 bg-brand-light text-white p-1 rounded-full border border-white">
                                  <CheckCircle className="w-3 h-3" />
                                </span>
                              </div>
                              <div>
                                <h3 className="font-display font-black text-slate-900 text-base">Mariana Silva</h3>
                                <p className="text-[9px] text-slate-400 flex items-center justify-center gap-1">
                                  <span>★ 4.9 (128 diárias)</span>
                                  <span>·</span>
                                  <span className="text-brand-light font-bold">Nível Ouro</span>
                                </p>
                              </div>
                            </div>

                            {/* Performance Grid */}
                            <div className="grid grid-cols-4 gap-1.5 text-center">
                              {[
                                { val: '86', label: 'Diárias' },
                                { val: '24', label: 'Empresas' },
                                { val: '98%', label: 'Aceite' },
                                { val: 'Top 10%', label: 'Ranking' }
                              ].map((item, i) => (
                                <div key={i} className="p-2 bg-slate-50 rounded-xl border border-slate-150">
                                  <span className="text-xs font-black text-slate-800 block">{item.val}</span>
                                  <span className="text-[7px] text-slate-400 uppercase font-black tracking-wider block mt-0.5">{item.label}</span>
                                </div>
                              ))}
                            </div>

                            {/* Sub links: Medalhas & Certificados */}
                            <div className="space-y-2 text-left">
                              <button 
                                onClick={() => setActiveScreen('reputacao')}
                                className="w-full p-3 bg-white border border-slate-150 hover:bg-slate-50 rounded-xl flex items-center justify-between transition-colors cursor-pointer"
                              >
                                <div className="flex items-center gap-2.5">
                                  <Trophy className="w-4 h-4 text-yellow-500" />
                                  <span className="text-xs font-bold text-slate-800">Ver Minha Reputação & Medalhas</span>
                                </div>
                                <ChevronRight className="w-4 h-4 text-slate-400" />
                              </button>

                              <button 
                                onClick={() => setActiveScreen('certificados')}
                                className="w-full p-3 bg-white border border-slate-150 hover:bg-slate-50 rounded-xl flex items-center justify-between transition-colors cursor-pointer"
                              >
                                <div className="flex items-center gap-2.5">
                                  <FileCheck className="w-4 h-4 text-brand-light" />
                                  <span className="text-xs font-bold text-slate-800">Cursos e Certificados</span>
                                </div>
                                <ChevronRight className="w-4 h-4 text-slate-400" />
                              </button>
                            </div>

                            {/* Bio card */}
                            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-150 text-left text-[10px] space-y-1">
                              <span className="font-bold text-slate-700 block uppercase tracking-wider">Sobre mim</span>
                              <p className="text-slate-500 leading-relaxed">
                                Profissional dedicada, pontual e focada no serviço ao cliente. Experiência em restaurantes de alta gastronomia e buffet corporativo de alto nível.
                              </p>
                            </div>
                          </div>
                        )}

                      </div>

                      {/* SIMULATED iOS NAVIGATION BOTTOM TAB BAR */}
                      <div className="bg-white border-t border-slate-150 py-1.5 px-3 flex justify-between items-center shrink-0 z-10">
                        {[
                          { id: 'inicio', label: 'Início', icon: Search },
                          { id: 'agenda', label: 'Agenda', icon: CalendarDays },
                          { id: 'carteira', label: 'Carteira', icon: Coins },
                          { id: 'perfil', label: 'Perfil', icon: User }
                        ].map((tab) => {
                          const Icon = tab.icon;
                          const isTabActive = activeTab === tab.id;
                          return (
                            <button
                              key={tab.id}
                              onClick={() => {
                                setSelectedVacancy(null);
                                setActiveTab(tab.id);
                              }}
                              className={`flex flex-col items-center justify-center flex-1 py-1 transition-all cursor-pointer ${
                                isTabActive ? 'text-brand-light scale-105' : 'text-slate-400 hover:text-slate-600'
                              }`}
                              id={`phone-nav-${tab.id}`}
                            >
                              <Icon className="w-4 h-4" />
                              <span className="text-[8px] font-bold tracking-wide mt-1 block">{tab.label}</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* iPhone Home Indicator bar */}
                      <div className="w-28 h-1 bg-slate-200 mx-auto rounded-full mb-1 shrink-0" />
                    </motion.div>
                  )}

                  {/* SCREEN 5: REAL-TIME CHECK-IN PRESENCE STATUS SCREEN */}
                  {activeScreen === 'checkin' && (
                    <motion.div
                      key="checkin-screen"
                      initial={{ opacity: 0, y: 100 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 100 }}
                      className="absolute inset-0 bg-slate-50 flex flex-col p-4 justify-between text-slate-900 overflow-y-auto"
                    >
                      {/* Header */}
                      <div className="flex justify-between items-center pb-2 border-b border-slate-150">
                        <button onClick={() => setActiveScreen('app')} className="text-slate-500 hover:text-slate-950 flex items-center gap-1 text-xs">
                          <ArrowLeft className="w-4 h-4" /> Voltar
                        </button>
                        <span className="text-xs font-black text-brand-dark">Registrar Ponto</span>
                        <div className="w-6" /> {/* Balance spacer */}
                      </div>

                      <div className="space-y-4 my-auto">
                        <div className="bg-brand-dark text-white p-4 rounded-2xl text-left space-y-1">
                          <span className="text-[8px] bg-brand-light text-white font-bold px-1.5 py-0.5 rounded uppercase">Posto ativo</span>
                          <h4 className="font-display font-black text-sm mt-1">Varanda Grill</h4>
                          <p className="text-[10px] text-slate-300">Função: Garçom(a) Extra</p>
                          <p className="text-[10px] text-emerald-400 font-bold flex items-center gap-1 pt-1.5">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                            <span>Presença confirmada via GPS</span>
                          </p>
                        </div>

                        {/* GPS radar visualizer */}
                        <div className="bg-white p-5 rounded-2xl border border-slate-150 text-center space-y-4 shadow-xs">
                          <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
                            <div className="absolute inset-0 bg-emerald-100 rounded-full animate-ping opacity-75" />
                            <div className="absolute w-16 h-16 bg-emerald-200/50 rounded-full" />
                            <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-white z-10 shadow-sm">
                              <MapPin className="w-5 h-5" />
                            </div>
                          </div>
                          <div>
                            <p className="text-xs font-black text-slate-800">Você está no local de trabalho</p>
                            <p className="text-[10px] text-slate-400">Distância: 12 metros do restaurante</p>
                          </div>
                        </div>

                        {/* Dual option Scan code box */}
                        <div className="p-3 bg-white border border-slate-150 rounded-2xl flex items-center gap-3 text-left shadow-2xs">
                          <div className="p-2.5 bg-brand-soft rounded-xl text-brand-light shrink-0">
                            <QrCode className="w-5 h-5" />
                          </div>
                          <div>
                            <h5 className="font-bold text-slate-800 text-xs">Escanear QR Code físico</h5>
                            <p className="text-[9px] text-slate-400 leading-tight">Se preferir, peça o crachá do gerente para escanear a presença.</p>
                          </div>
                        </div>

                        {/* LIVE TIMER COMPONENT */}
                        <div className="bg-white p-4 rounded-2xl border border-slate-150 text-center space-y-2 shadow-2xs">
                          <span className="text-[8px] text-slate-400 uppercase font-black tracking-widest block">Tempo trabalhado</span>
                          <p className="text-2xl font-mono font-black text-slate-800 tracking-tight">
                            {isShiftActive ? formatTime(shiftSeconds) : "00:00:00"}
                          </p>
                          <span className="text-[8px] bg-slate-100 px-2 py-0.5 rounded text-slate-500 font-bold uppercase inline-block">
                            {isShiftActive ? "Jornada em andamento" : "Turno não iniciado"}
                          </span>
                        </div>
                      </div>

                      {/* Start/Finish action footer button */}
                      <div className="space-y-4 pt-2">
                        <button
                          onClick={toggleShift}
                          className={`w-full py-3 rounded-2xl text-xs font-black uppercase tracking-wider text-center shadow-md transition-all cursor-pointer ${
                            isShiftActive
                              ? 'bg-red-500 hover:bg-red-600 text-white shadow-red-500/10'
                              : 'bg-emerald-500 hover:bg-emerald-600 text-slate-900 shadow-emerald-500/10'
                          }`}
                        >
                          {isShiftActive ? 'Finalizar jornada de trabalho' : 'Iniciar jornada de trabalho'}
                        </button>
                        
                        <div className="w-28 h-1 bg-slate-200 mx-auto rounded-full" />
                      </div>
                    </motion.div>
                  )}

                  {/* SCREEN 6: GOLD LEVEL REPUTATION & ACHIEVEMENTS */}
                  {activeScreen === 'reputacao' && (
                    <motion.div
                      key="reputacao-screen"
                      initial={{ opacity: 0, x: 100 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 100 }}
                      className="absolute inset-0 bg-slate-50 flex flex-col p-4 justify-between overflow-y-auto"
                    >
                      <div className="flex justify-between items-center pb-2 border-b border-slate-150 shrink-0">
                        <button onClick={() => { setActiveScreen('app'); setActiveTab('perfil'); }} className="text-slate-500 hover:text-slate-950 flex items-center gap-1 text-xs font-bold">
                          <ArrowLeft className="w-4 h-4" /> Voltar
                        </button>
                        <span className="text-xs font-black text-slate-800">Desempenho</span>
                        <div className="w-6" />
                      </div>

                      <div className="space-y-4 my-auto text-left pt-2">
                        {/* Gold status overview block */}
                        <div className="bg-gradient-to-br from-amber-500 to-yellow-600 p-4 rounded-2xl text-white shadow-sm space-y-2.5">
                          <div className="flex justify-between items-start">
                            <div>
                              <span className="text-[8px] bg-white/20 text-white font-black px-1.5 py-0.5 rounded uppercase">Parceiro Elite</span>
                              <h4 className="text-sm font-display font-black tracking-tight mt-1">Nível Ouro</h4>
                            </div>
                            <Trophy className="w-8 h-8 text-white fill-white animate-pulse" />
                          </div>
                          
                          {/* Progress bar points */}
                          <div className="space-y-1">
                            <div className="flex justify-between text-[8px] font-bold">
                              <span>680 / 1.000 pontos</span>
                              <span>+320 pts para Nível Black</span>
                            </div>
                            <div className="w-full h-1.5 bg-white/25 rounded-full overflow-hidden">
                              <div className="h-full bg-white rounded-full" style={{ width: '68%' }} />
                            </div>
                          </div>
                        </div>

                        {/* Achievements badges grid */}
                        <div className="space-y-2">
                          <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Destaques Conquistados</h5>
                          <div className="grid grid-cols-2 gap-2">
                            <div className="bg-white p-3 rounded-xl border border-slate-150 flex items-center gap-2">
                              <Star className="w-5 h-5 text-yellow-500 fill-yellow-500 shrink-0" />
                              <div>
                                <h6 className="font-bold text-[10px] text-slate-800">Top 10% Local</h6>
                                <p className="text-[8px] text-slate-400">Melhores da região</p>
                              </div>
                            </div>
                            <div className="bg-white p-3 rounded-xl border border-slate-150 flex items-center gap-2">
                              <Clock className="w-5 h-5 text-emerald-500 shrink-0" />
                              <div>
                                <h6 className="font-bold text-[10px] text-slate-800">Pontualidade 100%</h6>
                                <p className="text-[8px] text-slate-400">Nenhum atraso</p>
                              </div>
                            </div>
                            <div className="bg-white p-3 rounded-xl border border-slate-150 flex items-center gap-2">
                              <Award className="w-5 h-5 text-purple-500 shrink-0" />
                              <div>
                                <h6 className="font-bold text-[10px] text-slate-800">50 Diárias</h6>
                                <p className="text-[8px] text-slate-400">Super parceiro</p>
                              </div>
                            </div>
                            <div className="bg-white p-3 rounded-xl border border-slate-150 flex items-center gap-2">
                              <ThumbsUp className="w-5 h-5 text-blue-500 shrink-0" />
                              <div>
                                <h6 className="font-bold text-[10px] text-slate-800">Favorito</h6>
                                <p className="text-[8px] text-slate-400">Recomendado</p>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Interactive SVG Line Graph for score trends */}
                        <div className="bg-white p-3.5 rounded-2xl border border-slate-150 space-y-2">
                          <span className="text-[9px] font-bold text-slate-400 block uppercase">Evolução do Score (Últimos meses)</span>
                          <div className="h-14 flex items-end justify-between px-2 pt-2 relative">
                            {/* Trend Line represented with SVG */}
                            <svg className="absolute inset-0 w-full h-full text-brand-light/35" preserveAspectRatio="none" viewBox="0 0 100 100">
                              <path d="M 0 80 Q 25 50, 50 40 T 100 20 L 100 100 L 0 100 Z" fill="currentColor" />
                              <path d="M 0 80 Q 25 50, 50 40 T 100 20" fill="none" stroke="#F44B7E" strokeWidth="2" />
                            </svg>
                            {[
                              { label: 'Jan', val: '3.6' },
                              { label: 'Fev', val: '4.1' },
                              { label: 'Mar', val: '4.5' },
                              { label: 'Abr', val: '4.7' },
                              { label: 'Mai', val: '4.9' }
                            ].map((month, i) => (
                              <div key={i} className="flex flex-col items-center z-10">
                                <span className="text-[9px] font-black text-slate-800">{month.val}</span>
                                <span className="text-[8px] text-slate-400 uppercase mt-1">{month.label}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="w-28 h-1 bg-slate-200 mx-auto rounded-full shrink-0" />
                    </motion.div>
                  )}

                  {/* SCREEN 7: COURSES & CERTIFICATES */}
                  {activeScreen === 'certificados' && (
                    <motion.div
                      key="certificados-screen"
                      initial={{ opacity: 0, x: 100 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 100 }}
                      className="absolute inset-0 bg-slate-50 flex flex-col p-4 justify-between overflow-y-auto"
                    >
                      <div className="flex justify-between items-center pb-2 border-b border-slate-150 shrink-0">
                        <button onClick={() => { setActiveScreen('app'); setActiveTab('perfil'); }} className="text-slate-500 hover:text-slate-950 flex items-center gap-1 text-xs font-bold">
                          <ArrowLeft className="w-4 h-4" /> Voltar
                        </button>
                        <span className="text-xs font-black text-slate-800">Certificações</span>
                        <div className="w-6" />
                      </div>

                      <div className="space-y-3 flex-1 text-left pt-2 overflow-y-auto">
                        <div className="p-3 bg-brand-dark text-white rounded-xl text-[10px] space-y-1">
                          <h4 className="font-bold flex items-center gap-1 text-xs">
                            <ShieldCheck className="w-4 h-4 text-emerald-400" /> Profissional Verificado
                          </h4>
                          <p className="text-slate-300 leading-relaxed">Cursos adicionados e aprovados garantem visibilidade dupla no feed de contratações de gerentes do food service.</p>
                        </div>

                        {/* Cert lists */}
                        {[
                          { title: 'Atendimento ao Cliente', entity: 'SENAC', hours: 'Carga horária: 20h', date: 'Concluído em 15/03/2026' },
                          { title: 'NR 36 - Segurança e Saúde na Alimentação', entity: 'SEGURANÇA', hours: 'Carga horária: 16h', date: 'Concluído em 22/01/2026' },
                          { title: 'Boas Práticas na Manipulação', entity: 'ANR', hours: 'Carga horária: 8h', date: 'Concluído em 10/12/2025' }
                        ].map((cert, i) => (
                          <div key={i} className="bg-white p-3.5 rounded-xl border border-slate-150 space-y-1 shadow-2xs relative">
                            <span className="absolute top-3 right-3 bg-emerald-50 text-emerald-700 text-[8px] font-bold px-1.5 py-0.5 rounded border border-emerald-100 flex items-center gap-0.5">
                              ✓ Aprovado
                            </span>
                            <span className="text-[8px] text-slate-400 font-bold uppercase">{cert.entity}</span>
                            <h5 className="font-bold text-slate-800 text-xs leading-tight">{cert.title}</h5>
                            <div className="flex justify-between text-[8px] text-slate-400 mt-1">
                              <span>{cert.hours}</span>
                              <span>{cert.date}</span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="w-28 h-1 bg-slate-200 mx-auto rounded-full shrink-0" />
                    </motion.div>
                  )}

                  {/* SCREEN 8: CHAT & LIVE COMMUNICATION */}
                  {activeScreen === 'chat' && (
                    <motion.div
                      key="chat-screen"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-slate-50 flex flex-col justify-between"
                    >
                      {/* Chat header */}
                      <div className="bg-white p-4 border-b border-slate-150 flex items-center gap-3 shrink-0">
                        <button onClick={() => setActiveScreen('app')} className="text-slate-500 hover:text-slate-950">
                          <ArrowLeft className="w-5 h-5" />
                        </button>
                        <div className="text-left">
                          <h4 className="font-bold text-slate-900 text-xs flex items-center gap-1">
                            Varanda Grill
                            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                          </h4>
                          <span className="text-[8px] text-slate-400 block font-semibold">Online · Resposta em minutos</span>
                        </div>
                      </div>

                      {/* Message lists */}
                      <div className="flex-1 p-4 overflow-y-auto space-y-3 flex flex-col text-[10px]">
                        {chatMessages.map((msg, i) => {
                          const isUser = msg.sender === 'user';
                          return (
                            <div 
                              key={i} 
                              className={`max-w-[80%] p-3 rounded-2xl text-left ${
                                isUser 
                                  ? 'bg-brand-light text-white ml-auto rounded-tr-none' 
                                  : 'bg-white text-slate-700 mr-auto rounded-tl-none border border-slate-150'
                              }`}
                            >
                              <p className="leading-relaxed font-semibold">{msg.text}</p>
                              <span className={`text-[7px] text-right block mt-1 ${isUser ? 'text-white/70' : 'text-slate-400'}`}>
                                {msg.time}
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Chat text input footer */}
                      <div className="p-3 bg-white border-t border-slate-150 flex items-center gap-2 shrink-0">
                        <input 
                          type="text" 
                          placeholder="Digite sua mensagem..." 
                          value={chatInput}
                          onChange={(e) => setChatInput(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                          className="flex-1 py-2 px-3.5 bg-slate-100 rounded-xl text-[10px] focus:outline-none focus:bg-slate-150"
                        />
                        <button 
                          onClick={handleSendChat}
                          className="w-8 h-8 rounded-full bg-brand-light hover:bg-brand-accent text-white flex items-center justify-center shrink-0 cursor-pointer"
                        >
                          <Send className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="w-28 h-1 bg-slate-200 mx-auto rounded-full mb-1 shrink-0" />
                    </motion.div>
                  )}

                </AnimatePresence>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
