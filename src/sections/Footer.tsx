import { Github, Twitter, Linkedin } from 'lucide-react'

const footerLinks = {
  Product: ['Platform', 'Features', 'Integrations', 'Pricing', 'Changelog'],
  Resources: ['Documentation', 'API Reference', 'Blog', 'Community'],
  Company: ['About', 'Careers', 'Contact', 'Partners'],
  Legal: ['Security', 'Privacy', 'Terms', 'Compliance'],
}

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400">
      <div className="section-container py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-14">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="flex items-center gap-2.5 mb-5">
              <img src="/logo.png" alt="SecVisor" className="w-8 h-8 brightness-0 invert" />
              <span className="font-mono font-bold text-lg text-white tracking-tight">
                SecVisor
              </span>
            </a>
            <p className="text-sm leading-relaxed mb-6 max-w-xs">
              Unified security operations platform. Correlate, prioritize, and
              remediate risks across your entire stack.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-4">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm hover:text-white transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} SecVisor. All rights reserved.
          </p>
          <p className="text-xs text-slate-600 font-mono">
            Centralized Security Intelligence
          </p>
        </div>
      </div>
    </footer>
  )
}
