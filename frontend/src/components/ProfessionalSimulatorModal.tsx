import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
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
  Info,
  X,
  Laptop,
  Briefcase,
  UserPlus,
  Plus,
  Home,
} from "lucide-react";

// Custom high-fidelity brand Logo component
const EscalaLogo = ({ className = "w-28 h-12", dark = false }) => (
  <svg
    className={className}
    viewBox="0 0 160 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g transform="translate(10, 0)">
      <path
        d="M50 20 H90 C98.3 20 105 26.7 105 35 C105 37.8 102.8 40 100 40 H50"
        stroke={dark ? "#042E22" : "white"}
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M55 40 H95"
        stroke="#F44B7E"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M50 60 H90 C98.3 60 105 53.3 105 45 C105 42.2 102.8 40 100 40"
        stroke={dark ? "#042E22" : "white"}
        strokeWidth="10"
        strokeLinecap="round"
      />
      <circle cx="35" cy="40" r="5" fill="#F44B7E" />
      <circle cx="35" cy="55" r="5" fill={dark ? "#042E22" : "white"} />
    </g>
  </svg>
);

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
    id: "v1",
    role: "Garçom(a)",
    company: "Varanda Grill",
    rating: 4.8,
    reviews: 127,
    payout: 180.0,
    date: "Hoje, 18/05",
    hours: "18:00 às 00:00",
    distance: "2,4 km",
    benefits: ["Refeição no local", "Vale transporte", "Bonificações"],
    requirements: [
      "Experiência mínima de 6 meses",
      "Idade mínima de 18 anos",
      "Uniforme preto (calça e camisa)",
    ],
    details:
      "Buscamos profissional comunicativo, ágil e com boa postura para atuar no atendimento de salão, anotação de pedidos e suporte às mesas.",
    address: "Rua das Palmeiras, 123 - Vila Madalena, São Paulo - SP",
  },
  {
    id: "v2",
    role: "Ajudante de Cozinha",
    company: "Bistrô Chef",
    rating: 4.9,
    reviews: 84,
    payout: 160.0,
    date: "Amanhã, 19/05",
    hours: "12:00 às 20:00",
    distance: "1,8 km",
    benefits: ["Refeição no local", "Uniforme fornecido"],
    requirements: [
      "Agilidade e organização",
      "Boas Práticas de Manipulação de Alimentos",
    ],
    details:
      "Suporte ao chefe de cozinha, pré-preparo de ingredientes, higienização de utensílios e organização da praça de trabalho.",
    address: "Av. dos Pinheiros, 456 - Pinheiros, São Paulo - SP",
  },
  {
    id: "v3",
    role: "Atendente de Caixa",
    company: "Terrazza Italiana",
    rating: 4.7,
    reviews: 95,
    payout: 170.0,
    date: "Seg, 20/05",
    hours: "17:00 às 23:00",
    distance: "3,1 km",
    benefits: ["Vale transporte incluso", "Jantar no local"],
    requirements: ["Simpatia", "Facilidade com sistemas de PDV"],
    details:
      "Operação de caixa registradora, processamento de pagamentos, atendimento cortês aos clientes e fechamento de turno.",
    address: "Alameda Santos, 789 - Cerqueira César, São Paulo - SP",
  },
  {
    id: "v4",
    role: "Staff para Eventos",
    company: "Eventos Premium",
    rating: 5.0,
    reviews: 210,
    payout: 200.0,
    date: "Sáb, 24/05",
    hours: "15:00 às 23:00",
    distance: "5,6 km",
    benefits: ["Alimentação no local", "Translado de volta incluso"],
    requirements: ["Excelente comunicação", "Traje social completo"],
    details:
      "Recepção de convidados de alto padrão, credenciamento, apoio organizacional e distribuição de brindes corporativos.",
    address: "Av. das Nações Unidas, 12901 - Brooklin, São Paulo - SP",
  },
];

interface ProfessionalSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ProfessionalSimulatorModal({
  isOpen,
  onClose,
}: ProfessionalSimulatorModalProps) {
  // Simulator navigation and interaction state
  const [activeScreen, setActiveScreen] = useState("splash");
  const [onboardingStep, setOnboardingStep] = useState(0);
  const [selectedVacancy, setSelectedVacancy] = useState<Vacancy | null>(null);
  const [activeTab, setActiveTab] = useState("vagas"); // vagas, agenda, carteira, perfil
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("todas"); // todas, hoje, perto, fds

  // Interactive mock server-like state
  const [vacancies, setVacancies] = useState<Vacancy[]>(INITIAL_VACANCIES);
  const [appliedVacancyIds, setAppliedVacancyIds] = useState<string[]>([]);
  const [agendaFilter, setAgendaFilter] = useState<
    "confirmadas" | "pendentes" | "concluidas"
  >("confirmadas");
  const [walletBalance, setWalletBalance] = useState(1256.8);
  const [walletTotalMonth, setWalletTotalMonth] = useState(3480.5);
  const [transactions, setTransactions] = useState([
    {
      id: "t1",
      title: "Pagamento recebido",
      company: "Bistrô Chef",
      date: "15/05 · 14:10",
      value: 160.0,
      type: "payout",
    },
    {
      id: "t2",
      title: "Saque via PIX",
      company: "Banco Inter",
      date: "14/05 · 12:45",
      value: -500.0,
      type: "withdrawal",
    },
    {
      id: "t3",
      title: "Pagamento recebido",
      company: "Terrazza Italiana",
      date: "13/05 · 19:21",
      value: 170.0,
      type: "payout",
    },
    {
      id: "t4",
      title: "Taxa de serviço",
      company: "Escala.io",
      date: "13/05 · 19:20",
      value: -9.9,
      type: "fee",
    },
  ]);

  // Check-in and work shift states
  const [isShiftActive, setIsShiftActive] = useState(false);
  const [shiftSeconds, setShiftSeconds] = useState(0);
  const [showToast, setShowToast] = useState<{
    show: boolean;
    msg: string;
    type: "success" | "info";
  }>({ show: false, msg: "", type: "success" });
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState([
    {
      sender: "company",
      text: "Olá, Mariana! Tudo certo? Confirmamos sua diária como Garçom(a) amanhã no Varanda Grill das 18h às 00h. Pode nos confirmar presença?",
      time: "10:30",
    },
    {
      sender: "user",
      text: "Olá! Tudo certo sim 😊 Confirmo minha presença!",
      time: "10:31",
    },
    {
      sender: "company",
      text: "Ótimo! Endereço do evento: Rua das Palmeiras, 123. Referência: Próximo ao supermercado Pão de Açúcar.",
      time: "10:32",
    },
    {
      sender: "user",
      text: "Perfeito! Já salvei aqui. Até amanhã!",
      time: "10:33",
    },
  ]);

  // LinkedIn professional features state
  const [posts, setPosts] = useState([
    {
      id: "p1",
      authorName: "Thiago Mendes",
      authorRole: "Gerente de Alimentos & Bebidas @ Varanda Grill",
      authorAvatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120",
      content:
        "Sensacional o trabalho da equipe de escala ontem à noite! Tivemos casa cheia no feriado e as diaristas extras seguraram o salão com nota 10 em cordialidade. É por isso que confiamos na Escala para reforço operacional 🚀 #Restaurante #Parceria #Festa",
      likes: 42,
      commentsCount: 5,
      hasLiked: false,
      time: "Há 2h",
      verified: true,
    },
    {
      id: "p2",
      authorName: "Mariana Santos (Você)",
      authorRole: "Garçonete Ouro • Disponível para Turno",
      authorAvatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120",
      content:
        "Muito orgulho de completar meu 100º turno consecutivo com nota 5.0 estrelas! Agradeço ao time do Bistrô Chef e Varanda Grill pelo acolhimento de sempre. A capacitação em Boas Práticas de Manipulação do SENAC valeu muito a pena. Rumo às próximas escalas! 🏆✨ #OrgulhoDeSerDiarista #F&B",
      likes: 89,
      commentsCount: 14,
      hasLiked: true,
      time: "Há 5h",
      verified: false,
    },
    {
      id: "p3",
      authorName: "Renata Souza",
      authorRole: "Consultora de Hospitalidade F&B",
      authorAvatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120",
      content:
        "Dica de ouro para quem trabalha com atendimento: o primeiro minuto de recepção dita toda a experiência do cliente na mesa. Um sorriso sincero e a postura corporal correta aumentam as gorjetas em média 25%. Quem concorda? 👇",
      likes: 56,
      commentsCount: 8,
      hasLiked: false,
      time: "Há 1 dia",
      verified: true,
    },
  ]);

  const [newPostText, setNewPostText] = useState("");

  const [connections, setConnections] = useState([
    {
      id: "c1",
      name: "Julio Cesar",
      role: "Gerente de Turno • Coco Bambu",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120",
      mutual: 4,
      connected: true,
    },
    {
      id: "c2",
      name: "Carla Dias",
      role: "Bartender Sênior",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=120",
      mutual: 12,
      connected: true,
    },
    {
      id: "c3",
      name: "Alexandre Lopes",
      role: "Supervisor de Eventos",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120",
      mutual: 8,
      connected: true,
    },
  ]);

  const [pendingRequests, setPendingRequests] = useState([
    {
      id: "pr1",
      name: "Gustavo Lima",
      role: "Maitre Executivo @ Fasano",
      avatar:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=120",
      mutual: 15,
      status: "pending",
    },
    {
      id: "pr2",
      name: "Carina Albuquerque",
      role: "Sommelier Executiva",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120",
      mutual: 9,
      status: "pending",
    },
  ]);

  const [skills, setSkills] = useState([
    { name: "Atendimento de Luxo (F&B)", count: 24, userEndorsed: false },
    { name: "Controle de Caixa", count: 18, userEndorsed: false },
    { name: "Gestão de Bandeja e Salão", count: 32, userEndorsed: false },
    { name: "Preparo de Coquetéis Clássicos", count: 12, userEndorsed: false },
    { name: "Boas Práticas ANVISA", count: 41, userEndorsed: false },
  ]);

  // New high-fidelity interactive simulation states (Escala Academy Quiz & Compliance Sheets)
  const [passedAcademyQuiz, setPassedAcademyQuiz] = useState(false);
  const [quizSelectedAnswer, setQuizSelectedAnswer] = useState<number | null>(
    null,
  );
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [showDocsModal, setShowDocsModal] = useState(false);

  // Auto-triggering timer for running shift
  useEffect(() => {
    let interval: any;
    if (isShiftActive) {
      interval = setInterval(() => {
        setShiftSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      setShiftSeconds(0);
    }
    return () => clearInterval(interval);
  }, [isShiftActive]);

  // Toast helper
  const triggerToast = (msg: string, type: "success" | "info" = "success") => {
    setShowToast({ show: true, msg, type });
    setTimeout(() => {
      setShowToast((prev) => ({ ...prev, show: false }));
    }, 3000);
  };

  // LinkedIn professional interactions
  const handlePublishPost = () => {
    if (!newPostText.trim()) return;
    const newPost = {
      id: "p_user_" + Date.now(),
      authorName: "Mariana Santos (Você)",
      authorRole: "Garçonete Ouro • Disponível para Turno",
      authorAvatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120",
      content: newPostText,
      likes: 0,
      commentsCount: 0,
      hasLiked: false,
      time: "Agora mesmo",
      verified: false,
    };
    setPosts((prev) => [newPost, ...prev]);
    setNewPostText("");
    triggerToast("Publicação compartilhada com sucesso!", "success");
  };

  const handleLikePost = (postId: string) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          const nextHasLiked = !p.hasLiked;
          return {
            ...p,
            hasLiked: nextHasLiked,
            likes: nextHasLiked ? p.likes + 1 : p.likes - 1,
          };
        }
        return p;
      }),
    );
  };

  const handleAcceptConnection = (reqId: string) => {
    const request = pendingRequests.find((r) => r.id === reqId);
    if (!request) return;

    // Add to connections list
    setConnections((prev) => [
      ...prev,
      {
        id: request.id,
        name: request.name,
        role: request.role,
        avatar: request.avatar,
        mutual: request.mutual,
        connected: true,
      },
    ]);

    // Remove from requests
    setPendingRequests((prev) => prev.filter((r) => r.id !== reqId));
    triggerToast(`Você e ${request.name} agora estão conectados!`, "success");
  };

  const handleRejectConnection = (reqId: string) => {
    setPendingRequests((prev) => prev.filter((r) => r.id !== reqId));
    triggerToast("Convite removido.", "info");
  };

  const handleEndorseSkill = (skillName: string) => {
    setSkills((prev) =>
      prev.map((s) => {
        if (s.name === skillName) {
          const nextEndorsed = !s.userEndorsed;
          if (nextEndorsed) {
            triggerToast(
              `Você endossou a competência "${skillName}"!`,
              "success",
            );
          }
          return {
            ...s,
            userEndorsed: nextEndorsed,
            count: nextEndorsed ? s.count + 1 : s.count - 1,
          };
        }
        return s;
      }),
    );
  };

  const handleConnectWithSuggested = (suggestedId: string) => {
    triggerToast("Convite de conexão enviado!", "success");
  };

  // Interaction handlers
  const handleApply = (vacancy: Vacancy) => {
    if (appliedVacancyIds.includes(vacancy.id)) return;
    setAppliedVacancyIds((prev) => [...prev, vacancy.id]);
    triggerToast(`Candidatura enviada para ${vacancy.company}!`);

    // Add to agenda as pending or confirmed depending on app logic
    setTimeout(() => {
      setActiveTab("agenda");
      setAgendaFilter("confirmadas");
      setActiveScreen("app");
    }, 1200);
  };

  const handleWithdrawal = () => {
    if (walletBalance <= 0) {
      triggerToast("Você não possui saldo disponível para saque.", "info");
      return;
    }
    const amountToWithdraw = walletBalance;
    setWalletBalance(0);
    setTransactions((prev) => [
      {
        id: Date.now().toString(),
        title: "Saque Instantâneo PIX",
        company: "Conta Pessoal",
        date: "Hoje · Agora",
        value: -amountToWithdraw,
        type: "withdrawal",
      },
      ...prev,
    ]);
    triggerToast(
      "PIX transferido! R$ " +
        amountToWithdraw.toFixed(2) +
        " enviado para sua conta.",
      "success",
    );
  };

  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    setChatMessages((prev) => [
      ...prev,
      { sender: "user", text: chatInput, time: timeStr },
    ]);
    setChatInput("");

    // Auto-respond from company after 1.5 seconds for extreme feel of live app
    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        {
          sender: "company",
          text: "Obrigado por avisar! Nosso gerente de turno já recebeu sua mensagem e estará te esperando.",
          time: timeStr,
        },
      ]);
    }, 1500);
  };

  const toggleShift = () => {
    if (!isShiftActive) {
      setIsShiftActive(true);
      triggerToast("Jornada iniciada com sucesso! GPS ativo.", "success");
    } else {
      setIsShiftActive(false);
      // Payout simulated after shift completion
      setWalletBalance((prev) => prev + 180.0);
      setWalletTotalMonth((prev) => prev + 180.0);
      setTransactions((prev) => [
        {
          id: Date.now().toString(),
          title: "Diária Liquidada",
          company: "Varanda Grill",
          date: "Hoje · Agora",
          value: 180.0,
          type: "payout",
        },
        ...prev,
      ]);
      triggerToast(
        "Jornada finalizada! R$ 180,00 adicionados à sua carteira.",
        "success",
      );
      setActiveTab("carteira");
    }
  };

  const formatTime = (totalSec: number) => {
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  // Onboarding messages
  const onboardingSlides = [
    {
      title: "Encontre diárias perto de você",
      desc: "Descubra vagas imediatas em restaurantes, bares e eventos bem avaliados de forma totalmente geolocalizada.",
      color: "bg-emerald-950",
    },
    {
      title: "Construa sua reputação",
      desc: "Cada turno concluído é uma oportunidade de receber nota 5 estrelas, acumular conquistas e subir no ranking.",
      color: "bg-brand-dark-soft",
    },
    {
      title: "Receba seus pagamentos rápidos",
      desc: "Terminou o turno? O restaurante libera e você saca o dinheiro via PIX instantâneo direto no seu bolso.",
      color: "bg-brand-dark",
    },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/95 backdrop-blur-md z-50 flex flex-col overflow-hidden animate-fadeIn">
      {/* Simulation Info Toolbar */}
      <div className="bg-gradient-to-r from-brand-dark via-slate-900 to-slate-900 px-6 py-3.5 flex flex-wrap items-center justify-between border-b border-slate-800 text-white gap-4 shadow-xl z-50 shrink-0">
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
              <h2 className="text-sm font-semibold tracking-tight">
                Simulador Escala Mobile (Mariana - Garçom/Staff)
              </h2>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">
              Experimente em tempo real a experiência do profissional parceiro
              no celular.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right hidden md:block mr-2">
            <p className="text-[10px] text-slate-400 font-mono">
              Mariana Santos
            </p>
            <p className="text-xs text-brand-accent font-semibold">
              Nível Ouro Ativo
            </p>
          </div>
          <button
            onClick={onClose}
            className="bg-rose-500/10 hover:bg-rose-500 hover:text-white text-rose-400 text-xs font-bold px-4 py-2 rounded-xl transition-all duration-200 border border-rose-500/20 flex items-center gap-1.5 shadow-md cursor-pointer"
            id="exit-professional-simulator-btn"
          >
            <X className="w-4 h-4" />
            Sair do Simulador
          </button>
        </div>
      </div>

      {/* Main Content Workspace Layout */}
      <div className="flex-1 flex overflow-hidden bg-slate-950/40 relative">
        {/* LEFT COLUMN (GUIDED DEMO PATHS - HIDDEN ON MOBILE SCREEN SIZE TO KEEP DESIGN 100% PHONE) */}
        <div className="w-80 border-r border-slate-800 bg-slate-900/40 p-6 hidden xl:flex flex-col justify-between shrink-0 overflow-y-auto">
          <div className="space-y-6">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-brand-soft/20 rounded-xl text-brand-accent">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-white text-sm">Roteiro Guiado</h3>
                <p className="text-[11px] text-slate-400">
                  Clique para saltar para as etapas do app:
                </p>
              </div>
            </div>

            {/* Grid of quick simulation entry points */}
            <div className="flex flex-col gap-2">
              <button
                onClick={() => {
                  setActiveScreen("splash");
                }}
                className={`w-full p-2.5 text-left rounded-xl border text-xs font-semibold transition-all flex items-center gap-2.5 ${
                  activeScreen === "splash"
                    ? "border-brand-light bg-brand-soft/10 text-brand-accent"
                    : "border-slate-800 bg-slate-900/50 text-slate-300 hover:border-slate-700"
                }`}
              >
                <Smartphone className="w-4 h-4 shrink-0 text-brand-accent" />
                <span>1. Tela de Carregamento</span>
              </button>

              <button
                onClick={() => {
                  setActiveScreen("login");
                }}
                className={`w-full p-2.5 text-left rounded-xl border text-xs font-semibold transition-all flex items-center gap-2.5 ${
                  activeScreen === "login"
                    ? "border-brand-light bg-brand-soft/10 text-brand-accent"
                    : "border-slate-800 bg-slate-900/50 text-slate-300 hover:border-slate-700"
                }`}
              >
                <Lock className="w-4 h-4 shrink-0 text-brand-accent" />
                <span>2. Login & Biometria</span>
              </button>

              <button
                onClick={() => {
                  setActiveScreen("onboarding");
                  setOnboardingStep(0);
                }}
                className={`w-full p-2.5 text-left rounded-xl border text-xs font-semibold transition-all flex items-center gap-2.5 ${
                  activeScreen === "onboarding"
                    ? "border-brand-light bg-brand-soft/10 text-brand-accent"
                    : "border-slate-800 bg-slate-900/50 text-slate-300 hover:border-slate-700"
                }`}
              >
                <Sparkles className="w-4 h-4 shrink-0 text-brand-accent" />
                <span>3. Onboarding de Benefícios</span>
              </button>

              <button
                onClick={() => {
                  setActiveScreen("app");
                  setActiveTab("vagas");
                  setSelectedVacancy(null);
                }}
                className={`w-full p-2.5 text-left rounded-xl border text-xs font-semibold transition-all flex items-center gap-2.5 ${
                  activeScreen === "app" &&
                  activeTab === "vagas" &&
                  !selectedVacancy
                    ? "border-brand-light bg-brand-soft/10 text-brand-accent"
                    : "border-slate-800 bg-slate-900/50 text-slate-300 hover:border-slate-700"
                }`}
              >
                <Search className="w-4 h-4 shrink-0 text-brand-accent" />
                <span>4. Mural de Oportunidades & Mapa</span>
              </button>

              <button
                onClick={() => {
                  setActiveScreen("app");
                  setActiveTab("vagas");
                  setSelectedVacancy(vacancies[0]);
                }}
                className={`w-full p-2.5 text-left rounded-xl border text-xs font-semibold transition-all flex items-center gap-2.5 ${
                  activeScreen === "app" &&
                  activeTab === "vagas" &&
                  selectedVacancy
                    ? "border-brand-light bg-brand-soft/10 text-brand-accent"
                    : "border-slate-800 bg-slate-900/50 text-slate-300 hover:border-slate-700"
                }`}
              >
                <Briefcase className="w-4 h-4 shrink-0 text-brand-accent" />
                <span>5. Detalhes da Vaga & Candidatura</span>
              </button>

              <button
                onClick={() => {
                  setActiveScreen("app");
                  setActiveTab("agenda");
                }}
                className={`w-full p-2.5 text-left rounded-xl border text-xs font-semibold transition-all flex items-center gap-2.5 ${
                  activeScreen === "app" && activeTab === "agenda"
                    ? "border-brand-light bg-brand-soft/10 text-brand-accent"
                    : "border-slate-800 bg-slate-900/50 text-slate-300 hover:border-slate-700"
                }`}
              >
                <CalendarDays className="w-4 h-4 shrink-0 text-brand-accent" />
                <span>6. Agenda & Ponto Digital</span>
              </button>

              <button
                onClick={() => {
                  setActiveScreen("app");
                  setActiveTab("carteira");
                }}
                className={`w-full p-2.5 text-left rounded-xl border text-xs font-semibold transition-all flex items-center gap-2.5 ${
                  activeScreen === "app" && activeTab === "carteira"
                    ? "border-brand-light bg-brand-soft/10 text-brand-accent"
                    : "border-slate-800 bg-slate-900/50 text-slate-300 hover:border-slate-700"
                }`}
              >
                <Coins className="w-4 h-4 shrink-0 text-brand-accent" />
                <span>7. Carteira & Saque Instantâneo PIX</span>
              </button>

              <button
                onClick={() => {
                  setActiveScreen("app");
                  setActiveTab("perfil");
                }}
                className={`w-full p-2.5 text-left rounded-xl border text-xs font-semibold transition-all flex items-center gap-2.5 ${
                  activeScreen === "app" && activeTab === "perfil"
                    ? "border-brand-light bg-brand-soft/10 text-brand-accent"
                    : "border-slate-800 bg-slate-900/50 text-slate-300 hover:border-slate-700"
                }`}
              >
                <User className="w-4 h-4 shrink-0 text-brand-accent" />
                <span>8. Meu Currículo & Recomendações</span>
              </button>

              <button
                onClick={() => {
                  setActiveScreen("chat");
                }}
                className={`w-full p-2.5 text-left rounded-xl border text-xs font-semibold transition-all flex items-center gap-2.5 ${
                  activeScreen === "chat"
                    ? "border-brand-light bg-brand-soft/10 text-brand-accent"
                    : "border-slate-800 bg-slate-900/50 text-slate-300 hover:border-slate-700"
                }`}
              >
                <MessageSquare className="w-4 h-4 shrink-0 text-brand-accent" />
                <span>9. Chat Direto com os Gerentes</span>
              </button>
            </div>
          </div>

          <div className="p-4 bg-slate-900/80 rounded-2xl border border-slate-800 text-[11px] text-slate-400 space-y-2 leading-relaxed">
            <p className="font-bold text-slate-200 flex items-center gap-1">
              <Info className="w-4 h-4 text-emerald-500" />
              Retenção e Engajamento
            </p>
            <p>
              Ao focar o aplicativo na valorização profissional (seguros
              inclusos, ranqueamento, avaliação recíproca e saques imediatos),
              reduzimos o absenteísmo para <strong>menos de 1%</strong> nas
              operações contratantes.
            </p>
          </div>
        </div>

        {/* CENTER/RIGHT SIMULATOR WORKSPACE */}
        <div className="flex-1 flex justify-center items-center p-4 md:p-8 overflow-y-auto">
          {/* Mobile close float warning (visible only on very small screens) */}
          <div className="absolute top-18 right-4 xl:hidden z-45">
            <button
              onClick={onClose}
              className="bg-slate-900/90 text-white rounded-full p-2.5 border border-slate-700 shadow-xl"
            >
              <X className="w-5 h-5 text-rose-400" />
            </button>
          </div>

          {/* iPhone Chassis frame: On md+ it renders as a phone chassis. On sm (cellphone viewports), it displays borderless 100% immersive */}
          <div className="relative w-full max-w-95 h-190 md:h-190 bg-slate-950 rounded-[45px] md:p-3.5 md:shadow-2xl md:border-[6px] md:border-slate-800 md:ring-8 md:ring-slate-900 flex flex-col overflow-hidden max-sm:h-full max-sm:w-full max-sm:max-w-none max-sm:rounded-none">
            {/* iPhone Dynamic Island Speaker Notch - Hidden on actual mobile screen */}
            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-40 flex items-center justify-between px-3 hidden md:flex">
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-900 border border-neutral-800" />
              <span className="w-12 h-1 bg-neutral-900 rounded-full" />
              <span className="w-2 h-2 rounded-full bg-slate-900" />
            </div>

            {/* iPhone Status Bar */}
            <div className="w-full bg-transparent px-6 pt-2 pb-2 flex justify-between items-center text-[11px] font-semibold font-mono z-30 shrink-0 text-slate-300 bg-brand-dark max-sm:pt-3">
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
                  className="absolute top-12 left-4 right-4 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2 text-xs border border-white/10"
                >
                  {showToast.type === "success" ? (
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <Info className="w-4 h-4 text-brand-light shrink-0" />
                  )}
                  <span className="font-medium leading-tight text-left">
                    {showToast.msg}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* SCREEN CONTENT FRAME */}
            <div className="flex-1 bg-white md:rounded-[34px] overflow-hidden flex flex-col relative text-slate-900 select-none max-sm:rounded-none">
              <AnimatePresence mode="wait">
                {/* SPLASH SCREEN */}
                {activeScreen === "splash" && (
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
                        <span className="text-brand-light font-black">
                          novas oportunidades
                        </span>
                        .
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
                          animate={{ width: "100%" }}
                          transition={{ duration: 2.5 }}
                          onAnimationComplete={() => setActiveScreen("login")}
                          className="h-full bg-brand-light"
                        />
                      </div>

                      <button
                        onClick={() => setActiveScreen("login")}
                        className="text-xs text-brand-light hover:text-white font-bold tracking-wide"
                      >
                        Pular carregamento
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* LOGIN SCREEN */}
                {activeScreen === "login" && (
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
                        onClick={() => setActiveScreen("onboarding")}
                        className="w-full py-2.5 px-4 bg-slate-900 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors cursor-pointer"
                      >
                        <svg
                          className="w-4 h-4 fill-current"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12.24 10.285V13.4h6.887C18.2 15.614 15.645 18 12.24 18c-3.86 0-7-3.14-7-7s3.14-7 7-7c1.7 0 3.3.61 4.5 1.74l2.42-2.42C17.445 1.625 14.945 1 12.24 1c-5.5 0-10 4.5-10 10s4.5 10 10 10c5.13 0 9.74-3.69 9.74-9.715 0-.6-.05-1.18-.14-1.714l-9.6 1e-5z" />
                        </svg>
                        Entrar com o Google
                      </button>

                      <button
                        onClick={() => setActiveScreen("onboarding")}
                        className="w-full py-2.5 px-4 bg-white text-slate-900 border border-slate-200 rounded-xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        <svg
                          className="w-4 h-4 fill-current"
                          viewBox="0 0 24 24"
                        >
                          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-.96.04-2.13.64-2.82 1.45-.6.68-1.12 1.82-.98 2.93.12.02.14.02.16.02.93 0 2.0-.53 2.65-1.34z" />
                        </svg>
                        Entrar com a Apple
                      </button>

                      <div className="relative flex py-1 items-center">
                        <div className="flex-grow border-t border-slate-100"></div>
                        <span className="flex-shrink mx-3 text-[9px] text-slate-400 font-bold uppercase">
                          ou continue com
                        </span>
                        <div className="flex-grow border-t border-slate-100"></div>
                      </div>

                      {/* Traditional Input form */}
                      <div className="space-y-2 text-left">
                        <label className="text-[9px] text-slate-400 font-bold block uppercase">
                          CPF ou E-mail
                        </label>
                        <input
                          type="text"
                          placeholder="000.000.000-00"
                          className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:border-brand-light"
                          defaultValue="123.456.789-00"
                        />
                        <label className="text-[9px] text-slate-400 font-bold block uppercase">
                          Senha
                        </label>
                        <input
                          type="password"
                          placeholder="Sua senha secreta"
                          className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:border-brand-light"
                          defaultValue="password123"
                        />
                      </div>

                      <div className="text-right">
                        <button
                          onClick={() =>
                            triggerToast("Link de recuperação enviado.", "info")
                          }
                          className="text-[9px] text-brand-light font-bold"
                        >
                          Esqueci minha senha
                        </button>
                      </div>

                      <button
                        onClick={() => setActiveScreen("onboarding")}
                        className="w-full py-2.5 bg-brand-light hover:bg-brand-accent text-white font-bold rounded-xl text-xs shadow-md shadow-brand-light/10 transition-all cursor-pointer"
                      >
                        Entrar
                      </button>
                    </div>

                    <div className="space-y-3 pt-2">
                      {/* Biometrics */}
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => {
                            setActiveScreen("onboarding");
                            triggerToast("Acesso via FaceID autorizado!");
                          }}
                          className="p-2 border border-slate-250 rounded-xl text-[9px] font-bold flex items-center justify-center gap-1.5 hover:bg-slate-50 cursor-pointer text-slate-600"
                        >
                          <User className="w-3.5 h-3.5 text-slate-400" /> Face
                          ID
                        </button>
                        <button
                          onClick={() => {
                            setActiveScreen("onboarding");
                            triggerToast("Acesso via Biometria autorizado!");
                          }}
                          className="p-2 border border-slate-250 rounded-xl text-[9px] font-bold flex items-center justify-center gap-1.5 hover:bg-slate-50 cursor-pointer text-slate-600"
                        >
                          <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />{" "}
                          Biometria
                        </button>
                      </div>

                      <div className="text-center">
                        <span className="text-[9px] text-slate-400 font-semibold">
                          Ainda não tem conta?{" "}
                        </span>
                        <button
                          onClick={() => setActiveScreen("onboarding")}
                          className="text-[9px] text-brand-light font-bold"
                        >
                          Criar minha conta
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* ONBOARDING CAROUSEL */}
                {activeScreen === "onboarding" && (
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
                      <div
                        className={`aspect-video w-full rounded-2xl ${onboardingSlides[onboardingStep].color} flex items-center justify-center p-6 text-white relative overflow-hidden shadow-lg`}
                      >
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
                              onboardingStep === i
                                ? "w-5 bg-brand-light"
                                : "w-1.5 bg-slate-200"
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-2">
                      <button
                        onClick={() => {
                          setActiveScreen("app");
                          setActiveTab("vagas");
                        }}
                        className="text-xs text-slate-400 font-bold hover:text-slate-900"
                      >
                        Pular
                      </button>

                      <button
                        onClick={() => {
                          if (onboardingStep < 2) {
                            setOnboardingStep((prev) => prev + 1);
                          } else {
                            setActiveScreen("app");
                            setActiveTab("vagas");
                          }
                        }}
                        className="px-5 py-2 bg-brand-light hover:bg-brand-accent text-white font-bold rounded-xl text-xs shadow-md shadow-brand-light/10 flex items-center gap-1.5 cursor-pointer"
                      >
                        <span>
                          {onboardingStep === 2 ? "Começar" : "Próximo"}
                        </span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* APP ROOT SYSTEM */}
                {activeScreen === "app" && (
                  <motion.div
                    key="app-main"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-slate-50 flex flex-col justify-between"
                  >
                    {/* SUB-SCREEN CONTROLLER */}
                    <div className="flex-1 flex flex-col overflow-y-auto">
                      {/* SCREEN 4.1: MURAL DE VAGAS & MAPA RADAR */}
                      {activeTab === "vagas" && !selectedVacancy && (
                        <div className="flex-grow flex flex-col p-4 space-y-4">
                          {/* Header Greeting */}
                          <div className="flex justify-between items-center">
                            <div className="text-left">
                              <h3 className="font-display font-black text-slate-900 text-lg">
                                Mural de Vagas 👋
                              </h3>
                              <p className="text-[10px] text-slate-500">
                                Pronta para achar sua próxima diária?
                              </p>
                            </div>
                            <button
                              onClick={() =>
                                triggerToast(
                                  "Nenhuma notificação nova no momento.",
                                  "info",
                                )
                              }
                              className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 relative"
                            >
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
                              <span className="text-[8px] text-slate-400 font-bold">
                                São Paulo, SP
                              </span>
                            </div>

                            {/* Abstract Map Canvas Mockup */}
                            <div className="h-28 bg-slate-950 rounded-xl relative border border-slate-800/80 overflow-hidden flex items-center justify-center">
                              {/* Grid Background */}
                              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:12px_12px]" />

                              {/* Radial Sonar Ring Animation */}
                              <div className="absolute w-24 h-24 border-2 border-emerald-500/10 rounded-full animate-ping opacity-60 pointer-events-none" />
                              <div className="absolute w-12 h-12 border-2 border-emerald-500/20 rounded-full animate-pulse opacity-40 pointer-events-none" />

                              {/* Abstract Road Lines (Minimal SVG) */}
                              <svg
                                className="absolute inset-0 w-full h-full text-slate-800/30"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                fill="none"
                              >
                                <path d="M-10,40 L300,50 M80,-10 L70,150 M140,-10 L150,150 M-10,90 L300,100" />
                                <circle
                                  cx="80"
                                  cy="45"
                                  r="2"
                                  className="text-emerald-500"
                                  fill="currentColor"
                                />
                                <circle
                                  cx="145"
                                  cy="95"
                                  r="2"
                                  className="text-emerald-500"
                                  fill="currentColor"
                                />
                              </svg>

                              {/* Interactive pulsing map pins */}
                              {vacancies.map((v, idx) => {
                                // assign mock coordinates for the 3 sample jobs
                                const coords = [
                                  { x: "25%", y: "35%" },
                                  { x: "55%", y: "65%" },
                                  { x: "75%", y: "25%" },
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
                            <p className="text-[8px] text-slate-400 font-bold leading-none mt-2 text-center">
                              Toque nos pins verdes do mapa para ver os detalhes
                              da diária e se candidatar imediatamente!
                            </p>
                          </div>

                          {/* Search bar input placeholder */}
                          <div className="relative">
                            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                              type="text"
                              placeholder="Buscar restaurante ou cargo..."
                              value={searchQuery}
                              onChange={(e) => setSearchQuery(e.target.value)}
                              className="w-full bg-slate-100 hover:bg-slate-150/70 py-2 pl-10 pr-4 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-brand-light text-left"
                            />
                          </div>

                          {/* Filter Pills */}
                          <div className="flex gap-1.5 overflow-x-auto pb-1 max-w-full">
                            {[
                              { id: "todas", label: "Todas as vagas" },
                              { id: "perto", label: "Perto de mim" },
                              { id: "hoje", label: "Para Hoje" },
                              { id: "fds", label: "Finais de semana" },
                            ].map((pill) => (
                              <button
                                key={pill.id}
                                onClick={() => setSelectedFilter(pill.id)}
                                className={`px-3 py-1.5 rounded-full text-[10px] font-bold shrink-0 transition-colors ${
                                  selectedFilter === pill.id
                                    ? "bg-brand-dark text-white"
                                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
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
                              <span className="text-brand-light font-bold">
                                Mais recentes
                              </span>
                            </h4>

                            {vacancies
                              .filter((v) => {
                                if (
                                  searchQuery &&
                                  !v.role
                                    .toLowerCase()
                                    .includes(searchQuery.toLowerCase()) &&
                                  !v.company
                                    .toLowerCase()
                                    .includes(searchQuery.toLowerCase())
                                ) {
                                  return false;
                                }
                                if (selectedFilter === "hoje")
                                  return v.date.includes("Hoje");
                                if (selectedFilter === "perto")
                                  return parseFloat(v.distance) < 2.5;
                                if (selectedFilter === "fds")
                                  return (
                                    v.date.includes("Sáb") ||
                                    v.date.includes("Dom")
                                  );
                                return true;
                              })
                              .map((vacancy) => {
                                const isApplied = appliedVacancyIds.includes(
                                  vacancy.id,
                                );
                                return (
                                  <div
                                    key={vacancy.id}
                                    className="bg-white p-4 rounded-2xl border border-slate-150 shadow-xs space-y-3 text-left hover:border-slate-300 transition-all cursor-pointer relative"
                                  >
                                    {isApplied && (
                                      <div className="absolute top-3 right-3 bg-emerald-500 text-white text-[8px] font-black uppercase px-1.5 py-0.5 rounded">
                                        Candidatado
                                      </div>
                                    )}
                                    <div className="flex justify-between items-start">
                                      <div>
                                        <div className="flex items-center gap-1">
                                          <span className="font-display font-black text-slate-900 text-sm">
                                            {vacancy.role}
                                          </span>
                                          <span className="text-[10px] text-slate-400 font-medium">
                                            ({vacancy.company})
                                          </span>
                                        </div>
                                        <div className="flex items-center gap-1.5 text-[9px] text-slate-500 mt-0.5">
                                          <span className="flex items-center gap-0.5 font-bold text-yellow-600">
                                            ★ {vacancy.rating}
                                          </span>
                                          <span>·</span>
                                          <span>
                                            {vacancy.distance} de você
                                          </span>
                                        </div>
                                      </div>
                                      <div className="text-right">
                                        <p className="text-xs font-black text-brand-light">
                                          R$ {vacancy.payout.toFixed(2)}
                                        </p>
                                        <span className="text-[8px] text-slate-400 block font-semibold">
                                          por diária
                                        </span>
                                      </div>
                                    </div>

                                    <div className="bg-slate-50 p-2.5 rounded-xl text-[10px] text-slate-600 space-y-0.5 font-semibold">
                                      <p>
                                        📅 {vacancy.date} · {vacancy.hours}
                                      </p>
                                      <p className="text-slate-400 text-[9px] font-normal">
                                        {vacancy.address}
                                      </p>
                                    </div>

                                    <div className="flex gap-1">
                                      {vacancy.benefits
                                        .slice(0, 2)
                                        .map((b, i) => (
                                          <span
                                            key={i}
                                            className="text-[8px] bg-brand-soft text-brand-light px-2 py-0.5 rounded font-bold"
                                          >
                                            {b}
                                          </span>
                                        ))}
                                    </div>

                                    <div className="grid grid-cols-2 gap-2 pt-1">
                                      <button
                                        onClick={() =>
                                          setSelectedVacancy(vacancy)
                                        }
                                        className="py-1.5 bg-brand-dark hover:bg-slate-800 text-white font-bold rounded-lg text-[10px] text-center"
                                      >
                                        Ver detalhes
                                      </button>
                                      <button
                                        onClick={() => handleApply(vacancy)}
                                        disabled={isApplied}
                                        className={`py-1.5 rounded-lg text-[10px] font-bold text-center transition-colors ${
                                          isApplied
                                            ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                                            : "bg-brand-light hover:bg-brand-accent text-white"
                                        }`}
                                      >
                                        {isApplied
                                          ? "Enviado"
                                          : "Quero esta vaga"}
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
                            <div className="relative z-10 flex justify-between items-end text-left">
                              <div>
                                <span className="text-[8px] bg-brand-light font-black uppercase tracking-wider px-1.5 py-0.5 rounded">
                                  Destaque
                                </span>
                                <h3 className="font-display font-black text-sm mt-0.5">
                                  {selectedVacancy.role}
                                </h3>
                                <p className="text-[10px] text-slate-300">
                                  {selectedVacancy.company}
                                </p>
                              </div>
                              <div className="text-right">
                                <p className="text-sm font-black text-brand-light">
                                  R$ {selectedVacancy.payout.toFixed(2)}
                                </p>
                                <span className="text-[7px] text-slate-300 block font-semibold">
                                  líquido
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Detailed text */}
                          <div className="p-4 space-y-4 text-left flex-1 bg-white overflow-y-auto">
                            <div className="grid grid-cols-3 gap-2 text-center">
                              <div className="p-1.5 bg-slate-50 rounded-lg">
                                <span className="text-[8px] text-slate-400 block uppercase font-bold">
                                  Distância
                                </span>
                                <p className="text-xs font-black text-slate-800">
                                  {selectedVacancy.distance}
                                </p>
                              </div>
                              <div className="p-1.5 bg-slate-50 rounded-lg">
                                <span className="text-[8px] text-slate-400 block uppercase font-bold">
                                  Avaliação
                                </span>
                                <p className="text-xs font-black text-yellow-600 flex justify-center items-center gap-0.5">
                                  ★ {selectedVacancy.rating}
                                </p>
                              </div>
                              <div className="p-1.5 bg-slate-50 rounded-lg">
                                <span className="text-[8px] text-slate-400 block uppercase font-bold">
                                  Vagas
                                </span>
                                <p className="text-xs font-black text-slate-800">
                                  3 ativas
                                </p>
                              </div>
                            </div>

                            <div className="space-y-1.5">
                              <h4 className="text-[10px] font-bold text-slate-800 uppercase tracking-wider">
                                Sobre a vaga
                              </h4>
                              <p className="text-[10px] text-slate-500 leading-relaxed">
                                {selectedVacancy.details}
                              </p>
                            </div>

                            <div className="space-y-1.5">
                              <h4 className="text-[10px] font-bold text-slate-800 uppercase tracking-wider">
                                Requisitos
                              </h4>
                              <ul className="text-[10px] text-slate-500 space-y-1">
                                {selectedVacancy.requirements.map((req, i) => (
                                  <li
                                    key={i}
                                    className="flex items-start gap-1"
                                  >
                                    <span className="text-brand-light font-bold">
                                      ✓
                                    </span>
                                    <span>{req}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="space-y-1.5">
                              <h4 className="text-[10px] font-bold text-slate-800 uppercase tracking-wider">
                                O que oferecemos
                              </h4>
                              <div className="flex flex-wrap gap-1">
                                {selectedVacancy.benefits.map((ben, i) => (
                                  <span
                                    key={i}
                                    className="text-[8px] bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full font-bold border border-emerald-100"
                                  >
                                    {ben}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="pt-2">
                              <button
                                onClick={() => handleApply(selectedVacancy)}
                                disabled={appliedVacancyIds.includes(
                                  selectedVacancy.id,
                                )}
                                className={`w-full py-2.5 rounded-xl text-xs font-black uppercase tracking-wider shadow-md transition-all cursor-pointer ${
                                  appliedVacancyIds.includes(selectedVacancy.id)
                                    ? "bg-slate-100 text-slate-400 shadow-none cursor-not-allowed"
                                    : "bg-brand-light hover:bg-brand-accent text-white shadow-brand-light/10"
                                }`}
                              >
                                {appliedVacancyIds.includes(selectedVacancy.id)
                                  ? "Candidatura enviada!"
                                  : "Quero esta vaga"}
                              </button>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* SCREEN 4.3: AGENDA (CALENDAR) */}
                      {activeTab === "agenda" && (
                        <div className="flex-grow flex flex-col p-4 space-y-4 text-left">
                          <div>
                            <h3 className="font-display font-black text-slate-900 text-lg">
                              Minha Agenda
                            </h3>
                            <p className="text-[10px] text-slate-500">
                              Organize suas diárias e compromissos
                            </p>
                          </div>

                          {/* Simulated horizontal dates scrollbar */}
                          <div className="flex gap-2 justify-between py-1.5 px-2 bg-white rounded-2xl border border-slate-150">
                            {[
                              { day: "SEG", num: 13 },
                              { day: "TER", num: 14 },
                              { day: "QUA", num: 15 },
                              { day: "QUI", num: 16, active: true },
                              { day: "SEX", num: 17 },
                              { day: "SÁB", num: 18 },
                              { day: "DOM", num: 19 },
                            ].map((d, i) => (
                              <div
                                key={i}
                                className={`flex flex-col items-center p-1.5 rounded-xl w-8 transition-colors ${
                                  d.active
                                    ? "bg-brand-dark text-white font-bold"
                                    : "text-slate-400"
                                }`}
                              >
                                <span className="text-[7px] block uppercase font-black">
                                  {d.day}
                                </span>
                                <span className="text-xs">{d.num}</span>
                              </div>
                            ))}
                          </div>

                          {/* Filter sub-tabs */}
                          <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl shrink-0">
                            {[
                              { id: "confirmadas", label: "Confirmadas" },
                              { id: "pendentes", label: "Pendentes" },
                              { id: "concluidas", label: "Histórico" },
                            ].map((tab) => (
                              <button
                                key={tab.id}
                                onClick={() => setAgendaFilter(tab.id as any)}
                                className={`py-1.5 rounded-lg text-[9px] font-bold text-center transition-colors cursor-pointer ${
                                  agendaFilter === tab.id
                                    ? "bg-white text-brand-dark shadow-xs"
                                    : "text-slate-500 hover:text-slate-900"
                                }`}
                              >
                                {tab.label}
                              </button>
                            ))}
                          </div>

                          {/* List filtered agenda */}
                          <div className="space-y-3 text-left">
                            {agendaFilter === "confirmadas" && (
                              <>
                                {/* Item 1: active/today shift */}
                                <div className="bg-white p-4 rounded-2xl border-l-4 border-emerald-500 shadow-sm space-y-3 relative">
                                  <div className="flex justify-between items-start">
                                    <span className="text-[8px] bg-emerald-500 text-white font-black px-1.5 py-0.5 rounded uppercase tracking-wider">
                                      Hoje
                                    </span>
                                    <span className="text-xs font-black text-slate-800">
                                      R$ 180,00
                                    </span>
                                  </div>
                                  <div>
                                    <h4 className="font-bold text-slate-900 text-xs">
                                      Garçom(a) - Varanda Grill
                                    </h4>
                                    <p className="text-[9px] text-slate-400 mt-0.5">
                                      📅 Hoje às 18:00 · Moema, SP
                                    </p>
                                  </div>
                                  <div className="pt-1 flex gap-2">
                                    <button
                                      onClick={() => setActiveScreen("checkin")}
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
                                    <span className="text-xs font-bold text-slate-800">
                                      R$ 160,00
                                    </span>
                                  </div>
                                  <div>
                                    <h4 className="font-bold text-slate-900 text-xs">
                                      Ajudante de Cozinha - Bistrô Chef
                                    </h4>
                                    <p className="text-[9px] text-slate-400">
                                      📅 Amanhã às 12:00 · Pinheiros, SP
                                    </p>
                                  </div>
                                </div>
                              </>
                            )}

                            {agendaFilter === "pendentes" && (
                              <div className="bg-white p-4 rounded-2xl border-l-4 border-yellow-500 shadow-sm space-y-3">
                                <div className="flex justify-between items-start">
                                  <span className="text-[8px] bg-yellow-500 text-slate-900 font-black px-1.5 py-0.5 rounded uppercase">
                                    Pendente
                                  </span>
                                  <span className="text-xs font-black text-slate-800">
                                    R$ 200,00
                                  </span>
                                </div>
                                <div>
                                  <h4 className="font-bold text-slate-900 text-xs">
                                    Staff para Eventos - Eventos Premium
                                  </h4>
                                  <p className="text-[9px] text-slate-400 mt-0.5">
                                    📅 Sáb, 24/05 às 15:00 · Brooklin, SP
                                  </p>
                                </div>
                                <div className="grid grid-cols-2 gap-2 pt-1">
                                  <button
                                    onClick={() => {
                                      triggerToast(
                                        "Convite recusado com sucesso.",
                                        "info",
                                      );
                                    }}
                                    className="py-1.5 border border-slate-200 text-slate-600 font-bold rounded-lg text-[9px] text-center"
                                  >
                                    Recusar
                                  </button>
                                  <button
                                    onClick={() => {
                                      setAgendaFilter("confirmadas");
                                      triggerToast(
                                        "Turno aceito e adicionado à agenda!",
                                        "success",
                                      );
                                    }}
                                    className="py-1.5 bg-brand-light text-white font-bold rounded-lg text-[9px] text-center"
                                  >
                                    Aceitar Turno
                                  </button>
                                </div>
                              </div>
                            )}

                            {agendaFilter === "concluidas" && (
                              <div className="space-y-2">
                                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-150 space-y-1 opacity-75">
                                  <div className="flex justify-between text-[9px]">
                                    <span className="text-slate-400 font-bold">
                                      14/05/2026
                                    </span>
                                    <span className="text-emerald-600 font-bold">
                                      R$ 150,00
                                    </span>
                                  </div>
                                  <p className="text-xs font-bold text-slate-800 text-left">
                                    Madero Steakhouse (Garçom)
                                  </p>
                                  <span className="text-[8px] text-emerald-600 font-semibold block text-left">
                                    ★ 5.0 Avaliado pelo gerente
                                  </span>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* SCREEN 4.4: CARTEIRA (WALLET) */}
                      {activeTab === "carteira" && (
                        <div className="flex-grow flex flex-col p-4 space-y-4 text-left">
                          <div>
                            <h3 className="font-display font-black text-slate-900 text-lg">
                              Minha Carteira
                            </h3>
                            <p className="text-[10px] text-slate-500 font-medium">
                              Saques imediatos sem tarifas extras
                            </p>
                          </div>

                          {/* Cash Balance Display card */}
                          <div className="bg-brand-dark p-5 rounded-2xl text-white relative overflow-hidden shadow-md">
                            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:12px_12px]" />
                            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                              Saldo Disponível
                            </p>
                            <h2 className="text-3xl font-black mt-1">
                              R$ {walletBalance.toFixed(2)}
                            </h2>
                            <p className="text-[9px] text-slate-300 mt-1">
                              Ganhos acumulados este mês:{" "}
                              <strong className="text-brand-light">
                                R$ {walletTotalMonth.toFixed(2)}
                              </strong>
                            </p>

                            <button
                              onClick={handleWithdrawal}
                              disabled={walletBalance <= 0}
                              className={`w-full mt-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                                walletBalance <= 0
                                  ? "bg-slate-700/50 text-slate-400 cursor-not-allowed"
                                  : "bg-brand-light hover:bg-brand-accent text-white shadow-lg"
                              }`}
                            >
                              <Coins className="w-4 h-4 text-brand-accent shrink-0 animate-pulse" />
                              <span>Transferir via PIX agora</span>
                            </button>
                          </div>

                          {/* Safe warning line */}
                          <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100 flex gap-2 items-center">
                            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                            <p className="text-[9px] text-emerald-800 leading-snug">
                              Garantia contra atrasos: a <strong>Escala</strong>{" "}
                              assegura o depósito em caso de atraso do
                              contratante.
                            </p>
                          </div>

                          {/* Transaction logs */}
                          <div className="space-y-2">
                            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                              Histórico de Transações
                            </h4>
                            <div className="space-y-2">
                              {transactions.map((t) => (
                                <div
                                  key={t.id}
                                  className="bg-white p-3 rounded-xl border border-slate-150 flex justify-between items-center text-xs"
                                >
                                  <div className="text-left">
                                    <p className="font-extrabold text-slate-800 leading-none">
                                      {t.title}
                                    </p>
                                    <p className="text-[9px] text-slate-400 mt-1 leading-none">
                                      {t.company} · {t.date}
                                    </p>
                                  </div>
                                  <span
                                    className={`font-black ${t.value > 0 ? "text-emerald-600" : "text-slate-700"}`}
                                  >
                                    {t.value > 0
                                      ? `+ R$ ${t.value.toFixed(2)}`
                                      : `- R$ ${Math.abs(t.value).toFixed(2)}`}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* SCREEN 4.5: PERFIL (PROFILE / LINKEDIN CV) */}
                      {activeTab === "perfil" && (
                        <div className="flex-grow flex flex-col text-left bg-slate-50">
                          {/* Banner Capa do LinkedIn */}
                          <div className="h-20 bg-gradient-to-r from-emerald-800 to-brand-dark relative shrink-0">
                            <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:10px_10px]" />
                            <div className="absolute top-2 right-3 bg-white/20 backdrop-blur-xs text-[7px] text-white font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-white/10">
                              Profissional Verificada Escala 🏆
                            </div>
                          </div>

                          {/* Profile Header Block */}
                          <div className="px-4 pb-4 bg-white border-b border-slate-150 relative space-y-3">
                            {/* Avatar half-hanging onto banner with green 'Open to Work' ring */}
                            <div className="relative -mt-10 w-20 h-20 rounded-full bg-white p-1 shadow-md inline-block">
                              <div className="w-full h-full rounded-full overflow-hidden border-2 border-emerald-500 relative flex items-center justify-center">
                                <img
                                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120"
                                  alt="Mariana Santos"
                                  className="w-full h-full object-cover"
                                  referrerPolicy="no-referrer"
                                />
                                {/* Green Open to Work indicator badge */}
                                <div className="absolute bottom-0 inset-x-0 bg-emerald-600 text-white text-[6px] font-black uppercase text-center py-0.5 leading-none">
                                  Disponível
                                </div>
                              </div>
                            </div>

                            {/* Info text */}
                            <div className="space-y-1">
                              <div className="flex items-center gap-1.5">
                                <h3 className="font-display font-black text-slate-900 text-base">
                                  Mariana Santos
                                </h3>
                                <CheckCircle className="w-4 h-4 text-brand-light fill-brand-light/15 shrink-0" />
                                <span className="bg-brand-soft text-brand-dark text-[7px] px-1.5 py-0.5 rounded font-black uppercase tracking-wider">
                                  Ouro
                                </span>
                              </div>
                              <p className="text-[11px] font-extrabold text-slate-800 leading-snug">
                                Profissional de Elite • Garçonete Ouro •
                                Atendimento Premium & Eventos VIP
                              </p>
                              <p className="text-[9px] text-slate-500">
                                São Paulo e Região •{" "}
                                <span className="text-brand-light font-bold">
                                  +500 conexões no setor
                                </span>
                              </p>
                              <div className="flex items-center gap-1 mt-1">
                                <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                                <span className="text-[10px] font-black text-slate-700">
                                  4.9
                                </span>
                                <span className="text-[9px] text-slate-400 font-semibold">
                                  (127 turnos finalizados no app)
                                </span>
                              </div>
                            </div>

                            {/* Bio Summary / Sobre mim */}
                            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-left">
                              <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-wider mb-1">
                                Sobre mim
                              </h4>
                              <p className="text-[10px] text-slate-600 leading-relaxed font-medium">
                                Especialista em hospitalidade e salão de alto
                                padrão com mais de 3 anos de experiência
                                prática. Foco em dinamismo, organização,
                                etiqueta fina de bandeja e atendimento focado na
                                experiência gastronômica do cliente.
                              </p>
                            </div>
                          </div>

                          {/* Achievements Grid badge panel */}
                          <div className="p-4 bg-white border-b border-slate-150 space-y-2.5">
                            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                              Conquistas de Reputação
                            </h4>
                            <div className="grid grid-cols-2 gap-2.5">
                              <div className="bg-gradient-to-br from-yellow-50 to-amber-50 p-3 rounded-xl border border-amber-200/40 flex gap-2 items-center text-left">
                                <Trophy className="w-5 h-5 text-yellow-600 shrink-0" />
                                <div>
                                  <p className="text-[9px] font-black text-amber-900 leading-none">
                                    Super Pontual
                                  </p>
                                  <p className="text-[8px] text-amber-700 leading-tight mt-1 font-semibold">
                                    Sem atrasos em 30 turnos
                                  </p>
                                </div>
                              </div>
                              <div className="bg-gradient-to-br from-indigo-50 to-blue-50 p-3 rounded-xl border border-indigo-200/40 flex gap-2 items-center text-left">
                                <Award className="w-5 h-5 text-indigo-600 shrink-0" />
                                <div>
                                  <p className="text-[9px] font-black text-indigo-900 leading-none">
                                    Mais Solicitada
                                  </p>
                                  <p className="text-[8px] text-indigo-700 leading-tight mt-1 font-semibold">
                                    Favoritada por 14 locais
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Interactive Skills Endorsement Section */}
                          <div className="p-4 bg-white border-b border-slate-150 space-y-2.5">
                            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                              Competências e Endossos
                            </h4>
                            <p className="text-[8px] text-slate-400 font-semibold leading-tight mb-2">
                              Simule o endosso de competências para aumentar o
                              ranqueamento profissional de Mariana:
                            </p>
                            <div className="space-y-1.5">
                              {skills.map((skill) => (
                                <div
                                  key={skill.name}
                                  className="flex justify-between items-center p-2.5 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-150 transition-colors"
                                >
                                  <div className="text-left">
                                    <span className="text-[10px] font-extrabold text-slate-800 block leading-tight">
                                      {skill.name}
                                    </span>
                                    <span className="text-[8px] text-slate-400 font-bold">
                                      ✓ {skill.count} profissionais endossaram
                                    </span>
                                  </div>
                                  <button
                                    onClick={() =>
                                      handleEndorseSkill(skill.name)
                                    }
                                    className={`px-2.5 py-1 text-[8px] font-black uppercase tracking-wider rounded-lg border transition-all cursor-pointer ${
                                      skill.userEndorsed
                                        ? "bg-emerald-500 text-white border-emerald-500"
                                        : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                                    }`}
                                  >
                                    {skill.userEndorsed
                                      ? "Endossado ✓"
                                      : "Endossar +"}
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Written Manager Recommendations Section */}
                          <div className="p-4 bg-white border-b border-slate-150 space-y-2.5">
                            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                              Recomendações de Gerentes
                            </h4>
                            <div className="space-y-2.5 text-left">
                              <div className="bg-slate-50 p-3 rounded-xl border border-slate-150 relative space-y-1">
                                <div className="flex justify-between items-center text-[8px]">
                                  <span className="font-bold text-slate-800">
                                    Thiago Mendes
                                  </span>
                                  <span className="text-slate-400 font-semibold">
                                    Fevereiro 2026
                                  </span>
                                </div>
                                <p className="text-[7px] text-brand-light font-black uppercase">
                                  Gerente de A&B @ Varanda Grill
                                </p>
                                <p className="text-[9px] text-slate-600 leading-relaxed italic font-medium">
                                  "A Mariana é incrível. Rápida, atenta a
                                  detalhes e mantém a compostura mesmo com salão
                                  lotado. Os clientes elogiam bastante a
                                  cordialidade."
                                </p>
                              </div>

                              <div className="bg-slate-50 p-3 rounded-xl border border-slate-150 relative space-y-1">
                                <div className="flex justify-between items-center text-[8px]">
                                  <span className="font-bold text-slate-800">
                                    Julio Cesar
                                  </span>
                                  <span className="text-slate-400 font-semibold">
                                    Janeiro 2026
                                  </span>
                                </div>
                                <p className="text-[7px] text-emerald-600 font-black uppercase">
                                  Gerente Sênior @ Coco Bambu
                                </p>
                                <p className="text-[9px] text-slate-600 leading-relaxed italic font-medium">
                                  "Excelente em trabalho de equipe e postura
                                  profissional. Pontualidade impecável nas
                                  diárias que fez conosco."
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Certifications and training list */}
                          <div className="p-4 bg-white border-b border-slate-150 space-y-2.5">
                            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                              Certificações & Cursos
                            </h4>
                            <div className="space-y-2">
                              <div className="flex items-start gap-2 text-left">
                                <span className="text-lg">🎓</span>
                                <div>
                                  <h5 className="text-[10px] font-extrabold text-slate-800 leading-tight">
                                    Boas Práticas de Manipulação de Alimentos
                                  </h5>
                                  <p className="text-[8px] text-slate-400 leading-tight mt-0.5">
                                    SENAC SP · Verificado em Fev 2025
                                  </p>
                                </div>
                              </div>
                              <div className="flex items-start gap-2 text-left">
                                <span className="text-lg">🍷</span>
                                <div>
                                  <h5 className="text-[10px] font-extrabold text-slate-800 leading-tight">
                                    Serviço de Salão e Hospitalidade Avançada
                                  </h5>
                                  <p className="text-[8px] text-slate-400 leading-tight mt-0.5">
                                    Escala Academy · Verificado em Out 2025
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* ESCALA ACADEMY INTERACTIVE QUIZ (NEW SIMULATION FUNCTION) */}
                          <div className="p-4 bg-gradient-to-br from-emerald-500/5 to-brand-soft/10 border-b border-slate-150 space-y-3">
                            <div className="flex items-center gap-2 text-left">
                              <span className="text-sm">⚡</span>
                              <h4 className="text-[10px] font-black text-emerald-800 uppercase tracking-wider">
                                Escala Academy • Certificação
                              </h4>
                            </div>

                            {!passedAcademyQuiz ? (
                              <div className="bg-white p-3 rounded-xl border border-emerald-100 shadow-xs space-y-2.5 text-left">
                                <p className="text-[10px] font-bold text-slate-850 leading-tight">
                                  Conclua o micro-teste de Postura VIP para
                                  liberar o selo de hospitalidade premium{" "}
                                  <span className="text-amber-600">
                                    (+10% de ganho por hora!)
                                  </span>
                                  .
                                </p>

                                <div className="p-2 bg-slate-50 rounded-lg space-y-1">
                                  <p className="text-[8px] text-slate-400 uppercase font-bold">
                                    Situação Operacional:
                                  </p>
                                  <p className="text-[9.5px] text-slate-700 font-semibold leading-tight">
                                    Caso um cliente faça uma reclamação dura
                                    sobre o ponto da carne, qual a postura
                                    correta?
                                  </p>
                                </div>

                                <div className="space-y-1">
                                  {[
                                    "Discutir educadamente dizendo que o chef sabe o ponto correto.",
                                    "Ouvir com atenção, recolher o prato com cortesia e solicitar ajuste urgente na cozinha.",
                                    "Evitar a mesa pelo resto da noite para não constranger o cliente.",
                                  ].map((option, idx) => (
                                    <button
                                      key={idx}
                                      onClick={() => setQuizSelectedAnswer(idx)}
                                      className={`w-full p-2 rounded-lg text-[9px] text-left transition-all border font-semibold leading-tight flex items-start gap-1.5 cursor-pointer ${
                                        quizSelectedAnswer === idx
                                          ? "border-brand-light bg-brand-soft/20 text-brand-dark"
                                          : "border-slate-150 bg-white hover:bg-slate-50 text-slate-600"
                                      }`}
                                    >
                                      <span className="inline-block w-4 h-4 rounded-full bg-slate-100 text-center leading-4 text-[8px] shrink-0 font-black">
                                        {idx + 1}
                                      </span>
                                      <span>{option}</span>
                                    </button>
                                  ))}
                                </div>

                                <button
                                  onClick={() => {
                                    if (quizSelectedAnswer === null) {
                                      triggerToast(
                                        "Selecione uma resposta primeiro!",
                                        "info",
                                      );
                                      return;
                                    }
                                    if (quizSelectedAnswer === 1) {
                                      setPassedAcademyQuiz(true);
                                      setWalletBalance((prev) => prev + 50.0);
                                      triggerToast(
                                        "Incrível! Resposta correta. Selo de Atendimento Ouro VIP ativo!",
                                        "success",
                                      );
                                    } else {
                                      triggerToast(
                                        "Resposta incorreta! Tente focar em hospitalidade.",
                                        "info",
                                      );
                                    }
                                  }}
                                  className="w-full py-2 bg-brand-dark text-white font-bold rounded-lg text-[9px] text-center uppercase tracking-wider hover:bg-slate-800 transition-colors cursor-pointer"
                                >
                                  Validar Resposta
                                </button>
                              </div>
                            ) : (
                              <div className="bg-[#062C22] text-white p-3.5 rounded-xl border border-emerald-800 shadow-sm space-y-1.5 text-left relative overflow-hidden">
                                <div className="absolute -right-1.5 -bottom-1 text-3xl opacity-10">
                                  ★
                                </div>
                                <div className="flex items-center gap-1.5">
                                  <span className="text-xs">🏆</span>
                                  <span className="text-[9px] font-black uppercase tracking-widest text-emerald-400">
                                    Postura VIP Homologada
                                  </span>
                                </div>
                                <h5 className="text-[11px] font-extrabold text-white">
                                  Selo de Qualidade e Atendimento Ouro
                                </h5>
                                <p className="text-[8.5px] text-emerald-150 leading-relaxed">
                                  Você obteve o selo de hospitalidade avançada!
                                  Um bônus permanente de 10% em todas as diárias
                                  foi ativado para o seu perfil.
                                </p>
                                <span className="inline-block text-[8px] bg-emerald-500 text-white px-2 py-0.5 rounded font-mono font-bold uppercase tracking-wider mt-1">
                                  Nível Elite Homologado
                                </span>
                              </div>
                            )}
                          </div>

                          {/* Insurance and Legal compliance banner */}
                          <div className="p-4">
                            <div className="bg-slate-900 text-white p-4 rounded-2xl relative overflow-hidden shadow-xs">
                              <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:12px_12px]" />
                              <div className="flex items-start gap-3 relative z-10">
                                <ShieldCheck className="w-6 h-6 text-brand-light shrink-0" />
                                <div>
                                  <h4 className="font-bold text-xs">
                                    Seguro de Vida & Acidentes Ativo
                                  </h4>
                                  <p className="text-[9px] text-slate-300 leading-normal mt-0.5">
                                    Seguro contratado automaticamente pela
                                    plataforma cobre cada minuto de sua jornada
                                    de trabalho.
                                  </p>
                                  <span className="text-[8px] text-brand-light font-bold uppercase tracking-wider mt-1.5 block">
                                    Nº Apólice: #ESC-992019
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Configuration rows */}
                          <div className="px-4 pb-4 space-y-1">
                            <button
                              onClick={() => setShowDocsModal(true)}
                              className="w-full bg-white p-3 rounded-xl border border-slate-150 hover:bg-slate-50 flex justify-between items-center text-xs text-left cursor-pointer transition-colors"
                            >
                              <span className="font-semibold text-slate-700">
                                📜 Documentos e Validação Trabalhista
                              </span>
                              <span className="font-bold text-[10px] text-emerald-600 flex items-center gap-1">
                                Verificado ✓
                              </span>
                            </button>
                            <div className="bg-white p-3 rounded-xl border border-slate-150 flex justify-between items-center text-xs">
                              <span className="font-semibold text-slate-700">
                                🏦 Contas Bancárias de Recebimento
                              </span>
                              <span className="font-bold text-[10px] text-emerald-600">
                                PIX Ativo
                              </span>
                            </div>
                            <div className="bg-white p-3 rounded-xl border border-slate-150 flex justify-between items-center text-xs">
                              <span className="font-semibold text-slate-700">
                                📍 Preferências de Áreas/Locais
                              </span>
                              <span className="font-bold text-[10px] text-slate-400">
                                São Paulo, SP
                              </span>
                            </div>
                            <div className="bg-white p-3 rounded-xl border border-slate-150 flex justify-between items-center text-xs">
                              <span className="font-semibold text-slate-700">
                                🔔 Configurações de Notificações
                              </span>
                              <span className="font-bold text-[10px] text-slate-400">
                                Ativas
                              </span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* APP BOTTOM TAB BAR NAVIGATION SYSTEM */}
                    <nav className="h-14 border-t border-slate-200 bg-white flex justify-around items-center shrink-0 z-30 pb-1">
                      {[
                        { id: "vagas", label: "Vagas", icon: Search },
                        { id: "agenda", label: "Agenda", icon: CalendarDays },
                        { id: "carteira", label: "Carteira", icon: Coins },
                        { id: "perfil", label: "Meu Perfil", icon: User },
                      ].map((tab) => {
                        const Icon = tab.icon;
                        const isCurrent = activeTab === tab.id;
                        return (
                          <button
                            key={tab.id}
                            onClick={() => {
                              setSelectedVacancy(null);
                              setActiveTab(tab.id);
                            }}
                            className={`flex flex-col items-center justify-center p-1.5 w-14 transition-all cursor-pointer ${
                              isCurrent
                                ? "text-brand-dark"
                                : "text-slate-400 hover:text-slate-600"
                            }`}
                          >
                            <Icon
                              className={`w-4.5 h-4.5 ${isCurrent ? "text-brand-light scale-110" : "text-slate-400"}`}
                            />
                            <span className="text-[8px] mt-1 font-bold leading-none">
                              {tab.label}
                            </span>
                          </button>
                        );
                      })}
                    </nav>
                  </motion.div>
                )}

                {/* SHIFT CHECK-IN & RUNNING WORK STATE */}
                {activeScreen === "checkin" && (
                  <motion.div
                    key="checkin-screen"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-slate-900 text-white flex flex-col justify-between p-6"
                  >
                    <div className="flex justify-between items-center">
                      <button
                        onClick={() => setActiveScreen("app")}
                        className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/15 cursor-pointer text-white"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <span className="text-xs font-bold text-emerald-400 tracking-widest uppercase flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                        Ponto Digital
                      </span>
                      <div className="w-8 h-8" /> {/* Spacer */}
                    </div>
                    <div className="space-y-6 my-auto text-center">
                      {!isShiftActive ? (
                        <>
                          <div className="space-y-2">
                            <h2 className="font-display font-black text-xl leading-tight text-white">
                              Valide seu Check-in
                            </h2>
                            <p className="text-[11px] text-slate-300 max-w-xs mx-auto">
                              Posicione a câmera no QR Code fornecido pelo
                              gerente do <strong>Varanda Grill</strong> para
                              assinar o contrato digital do turno.
                            </p>
                          </div>

                          {/* Visual QR Code Scanner grid box */}
                          <div className="relative aspect-square w-48 mx-auto bg-slate-950 rounded-3xl border-2 border-slate-800 flex items-center justify-center overflow-hidden shadow-2xl">
                            {/* Animated scanner laser bar */}
                            <motion.div
                              animate={{ y: [0, 160, 0] }}
                              transition={{
                                repeat: Infinity,
                                duration: 2.5,
                                ease: "linear",
                              }}
                              className="absolute inset-x-0 h-0.5 bg-emerald-500 shadow-lg shadow-emerald-500/50 z-10"
                            />

                            {/* Scanning corners lines */}
                            <span className="absolute top-4 left-4 w-5 h-5 border-t-2 border-l-2 border-brand-light rounded-tl-md" />
                            <span className="absolute top-4 right-4 w-5 h-5 border-t-2 border-r-2 border-brand-light rounded-tr-md" />
                            <span className="absolute bottom-4 left-4 w-5 h-5 border-b-2 border-l-2 border-brand-light rounded-bl-md" />
                            <span className="absolute bottom-4 right-4 w-5 h-5 border-b-2 border-r-2 border-brand-light rounded-br-md" />

                            {/* Center QR Code mock graphic */}
                            <div className="w-28 h-28 bg-white p-1.5 rounded-xl opacity-80">
                              <svg
                                className="w-full h-full text-slate-900"
                                viewBox="0 0 100 100"
                                fill="currentColor"
                              >
                                <path d="M0,0 h20 v20 h-20 z M0,80 h20 v20 h-20 z M80,0 h20 v20 h-20 z M10,10 h10 v10 h-10 z M10,90 h10 v10 h-10 z M90,10 h10 v10 h-10 z" />
                                <path d="M40,0 h20 v20 h-20 z M40,40 h20 v20 h-20 z M0,40 h20 v20 h-20 z M80,40 h20 v20 h-20 z M40,80 h20 v20 h-20 z" />
                                <path d="M30,30 h10 v10 h-10 z M70,30 h10 v10 h-10 z M30,70 h10 v10 h-10 z M70,70 h10 v10 h-10 z" />
                              </svg>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <button
                              onClick={toggleShift}
                              className="w-full py-3 bg-brand-light hover:bg-brand-accent text-white font-black text-xs uppercase tracking-widest rounded-xl shadow-lg shadow-brand-light/10 transition-all cursor-pointer flex items-center justify-center gap-2"
                            >
                              <CheckCircle className="w-4 h-4 text-white" />
                              <span>Simular Validação</span>
                            </button>
                            <p className="text-[9px] text-slate-400 font-medium">
                              Ao registrar a entrada, seu contrato digital é
                              automaticamente assinado via blockchain garantindo
                              a imunidade previdenciária.
                            </p>
                          </div>
                        </>
                      ) : (
                        <>
                          {/* Live timer box */}
                          <div className="space-y-3">
                            <span className="text-[10px] font-bold tracking-widest uppercase text-emerald-400 bg-emerald-400/15 px-3 py-1 rounded-full inline-flex items-center gap-1.5 border border-emerald-400/20">
                              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                              Escala em Andamento
                            </span>
                            <h3 className="font-display font-black text-3xl font-mono tracking-tight text-white mt-1">
                              {formatTime(shiftSeconds)}
                            </h3>
                            <p className="text-[10px] text-slate-400 leading-none">
                              Garçom(a) no <strong>Varanda Grill</strong>
                            </p>
                          </div>

                          {/* Info status blocks */}
                          <div className="bg-white/5 p-4 rounded-2xl border border-white/10 text-left space-y-3.5">
                            <div className="flex gap-3 text-xs">
                              <Clock className="w-4 h-4 text-brand-light shrink-0" />
                              <div>
                                <p className="font-bold text-slate-200">
                                  Previsão de Término
                                </p>
                                <p className="text-[10px] text-slate-400 mt-0.5">
                                  Hoje, às 00:00 (Turno de 6h)
                                </p>
                              </div>
                            </div>
                            <div className="flex gap-3 text-xs">
                              <MapPin className="w-4 h-4 text-brand-light shrink-0" />
                              <div>
                                <p className="font-bold text-slate-200">
                                  Geolocalização Ativa
                                </p>
                                <p className="text-[10px] text-slate-400 mt-0.5">
                                  Dispositivo conectado no raio do salão VIP
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Quick support check-in */}
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              onClick={() => {
                                setActiveScreen("chat");
                              }}
                              className="py-2.5 bg-white/10 hover:bg-white/15 text-slate-200 font-bold rounded-xl text-[10px] cursor-pointer flex items-center justify-center gap-1.5"
                            >
                              <MessageSquare className="w-4 h-4" />
                              Falar com Restaurante
                            </button>
                            <button
                              onClick={() => {
                                triggerToast(
                                  "Chamando socorro ou emergência imediata!",
                                  "info",
                                );
                              }}
                              className="py-2.5 bg-red-500/10 hover:bg-red-500/25 text-red-300 border border-red-500/20 font-bold rounded-xl text-[10px] cursor-pointer flex items-center justify-center gap-1.5"
                            >
                              <AlertCircle className="w-4 h-4" />
                              Botão de Pânico
                            </button>
                          </div>

                          <div className="pt-2">
                            <button
                              onClick={toggleShift}
                              className="w-full py-3 bg-rose-600 hover:bg-rose-500 text-white font-black text-xs uppercase tracking-widest rounded-xl transition-all cursor-pointer shadow-md"
                            >
                              Finalizar Jornada (Check-Out)
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                    <div /> {/* Bottom Spacer */}
                  </motion.div>
                )}

                {/* IN-APP CHAT VIEW */}
                {activeScreen === "chat" && (
                  <motion.div
                    key="chat-screen"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-white flex flex-col justify-between"
                  >
                    {/* Chat Header */}
                    <div className="px-4 py-3 bg-brand-dark text-white flex items-center gap-3 shrink-0 relative">
                      <button
                        onClick={() => {
                          setActiveScreen("app");
                        }}
                        className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/15 cursor-pointer text-white"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <div className="text-left">
                        <div className="flex items-center gap-1.5">
                          <h4 className="font-bold text-xs">
                            Suporte Operacional
                          </h4>
                          <span className="w-2 h-2 rounded-full bg-emerald-400" />
                        </div>
                        <p className="text-[8px] text-slate-300">
                          Varanda Grill - Gerência de Turno
                        </p>
                      </div>
                    </div>

                    {/* Chat messaging area */}
                    <div className="flex-1 p-4 overflow-y-auto bg-slate-50 space-y-3 flex flex-col justify-end">
                      {chatMessages.map((msg, idx) => {
                        const isUser = msg.sender === "user";
                        return (
                          <div
                            key={idx}
                            className={`max-w-[80%] p-2.5 rounded-2xl text-[11px] leading-snug text-left ${
                              isUser
                                ? "bg-brand-light text-white rounded-br-none self-end"
                                : "bg-white text-slate-800 rounded-bl-none self-start border border-slate-200"
                            }`}
                          >
                            <p>{msg.text}</p>
                            <span
                              className={`text-[8px] block mt-1 text-right ${isUser ? "text-white/70" : "text-slate-400"}`}
                            >
                              {msg.time}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Chat entry bar */}
                    <div className="p-2 border-t border-slate-150 bg-white flex items-center gap-2 shrink-0">
                      <input
                        type="text"
                        placeholder="Digite sua mensagem..."
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSendChat()}
                        className="flex-grow bg-slate-100 hover:bg-slate-150/50 px-3 py-2 rounded-xl text-xs focus:outline-none text-left"
                      />
                      <button
                        onClick={handleSendChat}
                        className="w-8 h-8 rounded-full bg-brand-light text-white flex items-center justify-center hover:bg-brand-accent transition-colors shrink-0 cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* IN-APP BOTTOM SHEET FOR DOCUMENTS CHECKLIST (SIMULATED PHONE VIEW COMPLIANCE) */}
            <AnimatePresence>
              {showDocsModal && (
                <motion.div
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "100%" }}
                  transition={{ type: "spring", damping: 25, stiffness: 220 }}
                  className="absolute inset-x-0 bottom-0 bg-slate-900 rounded-t-[24px] z-50 p-5 text-white flex flex-col max-h-[85%] overflow-y-auto border-t border-slate-800 shadow-2xl"
                >
                  <div className="w-12 h-1.5 bg-slate-700 rounded-full mx-auto mb-4 shrink-0" />

                  <div className="flex justify-between items-start mb-3">
                    <div className="text-left">
                      <h3 className="font-display font-black text-sm text-white">
                        Validação Trabalhista
                      </h3>
                      <p className="text-[9px] text-slate-400">
                        Segurança Jurídica de Staff (Lei Federal 13.467)
                      </p>
                    </div>
                    <button
                      onClick={() => setShowDocsModal(false)}
                      className="p-1 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-3 flex-1 text-left">
                    <p className="text-[10px] text-slate-300 leading-normal">
                      A Escala garante conformidade jurídica para contratação
                      extra através da homologação contínua de documentos
                      essenciais:
                    </p>

                    <div className="space-y-2">
                      {[
                        {
                          title: "Contrato de Parceria Autônoma",
                          desc: "Assinado eletronicamente via Blockchain no cadastro.",
                          doc: "Aprovado",
                        },
                        {
                          title: "RG ou CNH Oficial com Foto",
                          desc: "Documento original verificado por reconhecimento biométrico.",
                          doc: "Validado",
                        },
                        {
                          title: "Inscrição MEI / CPF Ativo",
                          desc: "Validado automaticamente na Receita Federal.",
                          doc: "Regular",
                        },
                        {
                          title: "Atestado de Antecedentes Criminais",
                          desc: "Certidão negativa de antecedentes atualizada.",
                          doc: "Limpo",
                        },
                        {
                          title: "Termo de Seguro Acidentes",
                          desc: "Apólice Nº ESC-992019 vinculada ativa.",
                          doc: "Ativo",
                        },
                      ].map((doc, idx) => (
                        <div
                          key={idx}
                          className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-1"
                        >
                          <div className="flex justify-between items-center text-[10px]">
                            <span className="font-bold text-slate-200">
                              {doc.title}
                            </span>
                            <span className="text-[8px] bg-emerald-500/15 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/20 font-bold uppercase tracking-wide">
                              {doc.doc}
                            </span>
                          </div>
                          <p className="text-[8.5px] text-slate-400 leading-snug">
                            {doc.desc}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/20 flex gap-2">
                      <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                      <div>
                        <p className="text-[10px] font-bold text-emerald-400">
                          Compliance Completo
                        </p>
                        <p className="text-[9px] text-slate-300 leading-tight mt-0.5">
                          Mariana está 100% elegível para receber turnos sem
                          riscos fiscais ou trabalhistas para o restaurante
                          parceiro.
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setShowDocsModal(false)}
                    className="mt-4 w-full py-2.5 bg-brand-light hover:bg-brand-accent text-white font-bold rounded-xl text-xs uppercase tracking-wider cursor-pointer"
                  >
                    Fechar Detalhes
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* iPhone Bottom Home Indicator Bar - Hidden on mobile viewports */}
            <div className="w-full pt-2 pb-1.5 flex justify-center bg-white shrink-0 z-30 hidden md:flex">
              <div className="w-28 h-1 bg-slate-300 rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
