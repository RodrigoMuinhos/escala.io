import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, Building2, User, Mail, Phone, CheckCircle2, ArrowRight } from 'lucide-react';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DemoModal({ isOpen, onClose }: DemoModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    segment: 'Restaurante',
    teamSize: '1-10',
    date: '2026-07-20',
    time: '14:00',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      segment: 'Restaurante',
      teamSize: '1-10',
      date: '2026-07-20',
      time: '14:00',
    });
    setStep(1);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div id="demo-modal-container" className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={resetForm}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl z-10"
        >
          {/* Close button */}
          <button
            onClick={resetForm}
            className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
            id="close-modal-btn"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="bg-brand-dark px-6 py-8 text-white">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-light/20 text-brand-accent text-xs font-semibold mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
              Apresentação Exclusiva
            </span>
            <h3 className="text-2xl font-display font-semibold">Agende sua demonstração</h3>
            <p className="text-brand-soft/80 text-sm mt-1.5">
              Descubra como a Escala.io pode economizar até 40% nos seus custos operacionais de diárias.
            </p>
          </div>

          {/* Progress Bar */}
          <div className="h-1 bg-slate-100 flex">
            <div
              className="h-full bg-brand-light transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>

          {/* Content Body */}
          <div className="p-6">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.form
                  key="step-1"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  onSubmit={handleSubmit}
                  className="space-y-4"
                >
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-2">1. Dados da Empresa</h4>
                  
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Seu Nome Completo</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                        <User className="w-4 h-4" />
                      </span>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-light/20 focus:border-brand-light text-sm"
                        placeholder="Ex: Rodrigo Muinhos"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">E-mail Corporativo</label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                          <Mail className="w-4 h-4" />
                        </span>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-light/20 focus:border-brand-light text-sm"
                          placeholder="rodrigo@suaempresa.com"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">WhatsApp de Contato</label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                          <Phone className="w-4 h-4" />
                        </span>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-light/20 focus:border-brand-light text-sm"
                          placeholder="(11) 99999-9999"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Nome do Estabelecimento</label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                          <Building2 className="w-4 h-4" />
                        </span>
                        <input
                          type="text"
                          required
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-light/20 focus:border-brand-light text-sm"
                          placeholder="Ex: Escala Café & Bistrô"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Segmento</label>
                      <select
                        value={formData.segment}
                        onChange={(e) => setFormData({ ...formData, segment: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-light/20 focus:border-brand-light text-sm bg-white"
                      >
                        <option value="Restaurante">Restaurante / Bar</option>
                        <option value="Hotel">Hotel / Pousada</option>
                        <option value="Buffet">Buffet / Eventos</option>
                        <option value="DarkKitchen">Dark Kitchen / Delivery</option>
                        <option value="Rede">Rede de Alimentação</option>
                        <option value="Outro">Outro</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-brand-dark hover:bg-brand-dark-soft text-white font-medium text-sm rounded-lg shadow-sm transition-all mt-6"
                  >
                    Próximo Passo
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.form>
              )}

              {step === 2 && (
                <motion.form
                  key="step-2"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  onSubmit={handleSubmit}
                  className="space-y-4"
                >
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-2">2. Escolha de Agenda</h4>

                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-start gap-3 mb-4">
                    <Clock className="w-5 h-5 text-brand-dark mt-0.5 shrink-0" />
                    <div>
                      <h5 className="text-xs font-semibold text-slate-800">Duração: 30 minutos</h5>
                      <p className="text-slate-500 text-xs">Apresentação focada na redução de turnover, automação de PIX diário e conformidade de diaristas.</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-brand-light" /> Data Preferencial
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.date}
                        min="2026-07-20"
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-light/20 focus:border-brand-light text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-brand-light" /> Horário Disponível
                      </label>
                      <select
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-light/20 focus:border-brand-light text-sm bg-white"
                      >
                        <option value="09:00">09:00 - Horário comercial</option>
                        <option value="10:30">10:30 - Horário comercial</option>
                        <option value="14:00">14:00 - Horário comercial</option>
                        <option value="15:30">15:30 - Horário comercial</option>
                        <option value="17:00">17:00 - Horário comercial</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex gap-3 mt-6">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="flex-1 py-2.5 px-4 border border-slate-200 text-slate-600 font-medium text-sm rounded-lg hover:bg-slate-50 transition-all"
                    >
                      Voltar
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-2.5 px-4 bg-brand-dark hover:bg-brand-dark-soft text-white font-medium text-sm rounded-lg shadow-sm transition-all"
                    >
                      Confirmar Reunião
                    </button>
                  </div>
                </motion.form>
              )}

              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6 space-y-4"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-soft text-brand-light mb-2">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h4 className="text-xl font-display font-semibold text-slate-900">Agendamento Solicitado!</h4>
                  <p className="text-slate-600 text-sm max-w-sm mx-auto">
                    Parabéns, <strong>{formData.name}</strong>! Reservamos o horário de <strong>{formData.time}h</strong> no dia <strong>{new Date(formData.date).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })}</strong>.
                  </p>
                  
                  <div className="bg-slate-50 p-4 rounded-xl text-left text-xs text-slate-500 border border-slate-100 max-w-sm mx-auto space-y-1.5">
                    <p><strong>Empresa:</strong> {formData.company} ({formData.segment})</p>
                    <p><strong>E-mail:</strong> {formData.email}</p>
                    <p><strong>WhatsApp:</strong> {formData.phone}</p>
                    <p className="pt-2 border-t border-slate-150 text-brand-dark font-medium">✓ Enviamos um convite com o link do Google Meet para o seu e-mail!</p>
                  </div>

                  <button
                    onClick={resetForm}
                    className="py-2.5 px-6 bg-brand-dark hover:bg-brand-dark-soft text-white font-medium text-sm rounded-lg shadow-sm transition-all mt-6"
                  >
                    Fechar e continuar navegando
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
