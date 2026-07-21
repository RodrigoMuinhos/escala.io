import React from 'react';
import { Mail, Phone, Instagram, Linkedin, Heart, ExternalLink, ArrowUpRight } from 'lucide-react';
import Logo from './Logo';

interface FooterProps {
  onOpenDemo: () => void;
}

export default function Footer({ onOpenDemo }: FooterProps) {
  const links = [
    { name: 'O Problema', href: '#problema' },
    { name: 'A Solução', href: '#solucao' },
    { name: 'Como Funciona', href: '#como-funciona' },
    { name: 'Aplicativo', href: '#aplicativos' },
    { name: 'Planos', href: '#planos' }
  ];

  const legal = [
    { name: 'Política de Privacidade', href: '#' },
    { name: 'Termos de Uso', href: '#' },
    { name: 'Segurança & LGPD', href: '#' },
    { name: 'Manual do Profissional', href: '#' }
  ];

  return (
    <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800" id="footer">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-start mb-12">
        {/* Brand Information */}
        <div className="md:col-span-4 space-y-5">
          <a href="#" className="flex items-center gap-2 group">
            <Logo size={32} showText={true} textColorClass="text-white" />
          </a>
          <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
            Plataforma SaaS corporativa inovadora que substitui processos analógicos por uma gestão inteligente, ágil e segura de profissionais extras e staff de apoio no food service.
          </p>
          <div className="flex gap-4 text-slate-500">
            <a href="#" className="hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
          </div>
        </div>

        {/* Sitemap */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-xs font-bold uppercase text-white tracking-wider">Navegação</h4>
          <ul className="space-y-2 text-xs">
            {links.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="hover:text-brand-accent transition-colors">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal Links */}
        <div className="md:col-span-2 space-y-4">
          <h4 className="text-xs font-bold uppercase text-white tracking-wider">Legal</h4>
          <ul className="space-y-2 text-xs">
            {legal.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="hover:text-brand-accent transition-colors">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Direct Contacts */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-xs font-bold uppercase text-white tracking-wider">Contato Comercial</h4>
          <ul className="space-y-3 text-xs">
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-brand-light" />
              <a href="mailto:comercial@escala.io" className="hover:text-white transition-colors">comercial@escala.io</a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-brand-light" />
              <a href="https://wa.me/5585997254989" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-0.5">
                (85) 99725-4989 (WhatsApp)
                <ArrowUpRight className="w-3 h-3 text-brand-accent" />
              </a>
            </li>
          </ul>

          <div className="pt-2">
            <button
              onClick={onOpenDemo}
              className="w-full text-center py-2.5 px-4 rounded-xl bg-slate-800 text-brand-accent hover:bg-slate-750 text-xs font-semibold shadow-inner border border-slate-700/60 transition-colors"
            >
              Falar com Comercial
            </button>
          </div>
        </div>
      </div>

      {/* Copy & Attribution */}
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-slate-800 text-center flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-slate-500 font-semibold">
        <p>© 2026 Escala.io Tecnologia SaaS Ltda. CNPJ 00.000.000/0001-00. Todos os direitos reservados.</p>
        <p className="flex items-center gap-1">
          Feito com <Heart className="w-3 h-3 text-red-500 fill-red-500" /> para a elite do Food Service.
        </p>
      </div>
    </footer>
  );
}
