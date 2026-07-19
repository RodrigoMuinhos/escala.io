import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, ShieldCheck, Laptop, Smartphone } from 'lucide-react';
import Logo from './Logo';

interface HeaderProps {
  onOpenDemo: () => void;
  onOpenSimulator: () => void;
  onOpenProfessionalSimulator: () => void;
}

export default function Header({ onOpenDemo, onOpenSimulator, onOpenProfessionalSimulator }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'O Problema', href: '#problema' },
    { name: 'A Solução', href: '#solucao' },
    { name: 'Como Funciona', href: '#como-funciona' },
    { name: 'Aplicativos', href: '#aplicativos' },
    { name: 'Diferenciais', href: '#diferenciais' },
    { name: 'Indicadores', href: '#indicadores' },
    { name: 'Casos de Uso', href: '#casos-de-uso' },
    { name: 'Planos', href: '#planos' },
  ];

  const desktopNavLinks = [
    { name: 'Como Funciona', href: '#como-funciona' },
    { name: 'Diferenciais', href: '#diferenciais' },
    { name: 'Indicadores', href: '#indicadores' },
    { name: 'Planos', href: '#planos' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 backdrop-blur-md border-b border-slate-100 py-3 shadow-sm'
          : 'bg-transparent py-5'
      }`}
      id="main-header"
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-4">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group shrink-0" id="logo-anchor">
          <Logo size={36} showText={true} textColorClass="text-slate-900" />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-6 shrink-0">
          {desktopNavLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs xl:text-sm font-semibold text-slate-600 hover:text-brand-dark transition-colors duration-200 whitespace-nowrap"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden lg:flex items-center gap-2 xl:gap-3 shrink-0">
          <button
            onClick={onOpenSimulator}
            className="inline-flex items-center gap-1.5 border border-brand-dark/25 hover:border-brand-dark hover:bg-brand-soft/40 text-brand-dark text-xs font-bold px-2.5 py-1.5 xl:px-3.5 xl:py-2 rounded-xl transition-all duration-200 cursor-pointer whitespace-nowrap shadow-xs"
            id="header-simulator-btn"
          >
            <Laptop className="w-3.5 h-3.5 text-brand-light shrink-0" />
            <span className="hidden xl:inline">Simulador Gestão</span>
            <span className="xl:hidden">Gestão</span>
          </button>
          <button
            onClick={onOpenProfessionalSimulator}
            className="inline-flex items-center gap-1.5 border border-brand-light/35 bg-brand-soft/30 hover:bg-brand-soft text-brand-dark text-xs font-bold px-2.5 py-1.5 xl:px-3.5 xl:py-2 rounded-xl transition-all duration-200 cursor-pointer whitespace-nowrap shadow-xs"
            id="header-pro-simulator-btn"
          >
            <Smartphone className="w-3.5 h-3.5 text-brand-light animate-pulse-subtle shrink-0" />
            <span className="hidden xl:inline">Simulador Mobile</span>
            <span className="xl:hidden">Mobile</span>
          </button>
          <button
            onClick={onOpenDemo}
            className="inline-flex items-center gap-1.5 bg-brand-dark hover:bg-brand-dark-soft text-white text-xs font-bold px-2.5 py-1.5 xl:px-3.5 xl:py-2 rounded-xl shadow-lg shadow-brand-dark/5 hover:shadow-brand-dark/10 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer whitespace-nowrap"
            id="header-cta-btn"
          >
            <span className="hidden xl:inline">Agendar apresentação</span>
            <span className="xl:hidden">Agendar</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-brand-accent shrink-0" />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-1 text-slate-700 hover:text-brand-dark focus:outline-none"
          aria-label="Toggle Menu"
          id="mobile-menu-toggle"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-100 shadow-xl px-6 py-6 space-y-4 animate-fadeIn">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-700 hover:text-brand-dark py-2 border-b border-slate-50"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-2 pt-4">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSimulator();
              }}
              className="w-full py-3 px-4 border border-brand-dark/20 text-brand-dark font-semibold text-sm rounded-xl hover:bg-brand-soft/30 transition-all text-center flex items-center justify-center gap-2"
            >
              <Laptop className="w-4 h-4 text-brand-light" />
              Simulador Escala Gestão
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenProfessionalSimulator();
              }}
              className="w-full py-3 px-4 border border-brand-light bg-brand-soft/30 text-brand-dark font-semibold text-sm rounded-xl hover:bg-brand-soft/55 transition-all text-center flex items-center justify-center gap-2"
            >
              <Smartphone className="w-4 h-4 text-brand-light" />
              Simulador Escala Mobile
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDemo();
              }}
              className="w-full py-3 px-4 bg-brand-dark text-white font-semibold text-sm rounded-xl hover:bg-brand-dark-soft transition-all text-center flex items-center justify-center gap-2"
            >
              Agendar apresentação
              <ArrowUpRight className="w-4 h-4 text-brand-accent" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
