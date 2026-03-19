'use client';

import { Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import { useNavigation } from '@/app/page';

const footerLinks = {
  services: [
    { name: 'Performance Marketing', page: 'performance-marketing' as const },
    { name: 'Remote Workforce', page: 'remote-workforce' as const },
    { name: 'Systems & Reporting', page: 'systems-reporting' as const },
  ],
  company: [
    { name: 'Results', page: 'results' as const },
    { name: 'Free Growth Audit', page: 'free-growth-audit' as const },
  ],
};

export function Footer() {
  const { navigateTo } = useNavigation() || { navigateTo: () => {} };
  const currentYear = new Date().getFullYear();

  return (
    <footer 
      className="relative mt-auto"
      style={{
        background: 'linear-gradient(180deg, #0d0815 0%, #080510 100%)',
        borderTop: '1px solid rgba(157, 78, 221, 0.1)',
      }}
    >
      {/* Subtle glow */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(157, 78, 221, 0.05) 0%, transparent 60%)',
        }}
      />
      
      <div className="container-wide relative z-10">
        {/* Main Footer Content */}
        <div className="py-16 md:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <button
              onClick={() => navigateTo('home')}
              className="flex items-center gap-3 mb-6"
            >
              <div 
                className="relative w-10 h-10 rounded-xl overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, rgba(157, 78, 221, 0.8) 0%, rgba(123, 44, 191, 0.9) 100%)',
                  boxShadow: '0 4px 12px rgba(157, 78, 221, 0.3)',
                }}
              >
                <svg viewBox="0 0 48 48" className="w-full h-full p-2">
                  <path
                    d="M8 8h16a16 16 0 0 1 0 32H8V8z"
                    fill="currentColor"
                    className="text-white/90"
                  />
                  <path
                    d="M20 8h8a8 8 0 0 1 0 16h-8V8z"
                    fill="currentColor"
                    className="text-white"
                  />
                  <path
                    d="M20 20h8a8 8 0 0 1 0 16h-8V20z"
                    fill="currentColor"
                    className="text-white"
                  />
                  <circle cx="38" cy="24" r="4" className="fill-[#ff6b9d]" />
                </svg>
              </div>
              <div>
                <span className="font-display font-semibold text-lg text-white">
                  Digital Point
                </span>
                <span className="text-[#9080a0] text-xs block -mt-1">LLC</span>
              </div>
            </button>
            <p className="text-[#b794c7] text-sm leading-relaxed max-w-xs">
              Performance marketing and remote execution for businesses that need acquisition, systems, and workforce to scale together.
            </p>
          </div>

          {/* Services Column */}
          <div>
            <h4 
              className="font-display font-semibold mb-4"
              style={{
                background: 'linear-gradient(90deg, #ffffff, #c77dff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => navigateTo(link.page)}
                    className="text-[#b794c7] hover:text-white text-sm transition-colors inline-flex items-center gap-1 group"
                  >
                    {link.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all text-[#c77dff]" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 
              className="font-display font-semibold mb-4"
              style={{
                background: 'linear-gradient(90deg, #ffffff, #c77dff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => navigateTo(link.page)}
                    className="text-[#b794c7] hover:text-white text-sm transition-colors inline-flex items-center gap-1 group"
                  >
                    {link.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all text-[#c77dff]" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 
              className="font-display font-semibold mb-4"
              style={{
                background: 'linear-gradient(90deg, #ffffff, #c77dff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Connect
            </h4>
            <div className="space-y-4">
              <a
                href="mailto:hello@digitalpointllc.com"
                className="flex items-center gap-3 text-[#b794c7] hover:text-white text-sm transition-colors group"
              >
                <Mail className="w-4 h-4 text-[#c77dff] group-hover:text-[#e0aaff] transition-colors" />
                hello@digitalpointllc.com
              </a>
              <a
                href="https://linkedin.com/company/digitalpointllc"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#b794c7] hover:text-white text-sm transition-colors group"
              >
                <Linkedin className="w-4 h-4 text-[#c77dff] group-hover:text-[#e0aaff] transition-colors" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div 
          className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(157, 78, 221, 0.1)' }}
        >
          <p className="text-[#7c5a8a] text-xs">
            © {currentYear} Digital Point LLC. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <button
              onClick={() => navigateTo('home')}
              className="text-[#7c5a8a] text-xs hover:text-[#b794c7] transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => navigateTo('free-growth-audit')}
              className="text-[#7c5a8a] text-xs hover:text-[#b794c7] transition-colors"
            >
              Contact
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
