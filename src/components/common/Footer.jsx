import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Github, Twitter, Linkedin } from 'lucide-react';

export default function Footer(){
  const currentYear = new Date().getFullYear();
  
  const footerLinks = {
    product: [
      { label: 'Resume Builder', to: '/resume' },
      { label: 'Blog', to: '/blog' },
      { label: 'Dashboard', to: '/' }
    ],
    company: [
      { label: 'About', to: '/about' },
      { label: 'Contact', to: '/contact' },
      { label: 'Privacy', to: '/privacy' }
    ]
  };

  const socialLinks = [
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' }
  ];

  return (
    <footer className="mt-20 border-t border-[rgb(var(--border))]/60 bg-gradient-to-b from-transparent to-[rgb(var(--bg-secondary))]">
      <div className="container-pro py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 shadow-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">R</span>
              </div>
              <span className="font-bold text-lg gradient-text">Resume Builder</span>
            </div>
            <p className="text-[rgb(var(--fg-secondary))] text-sm mb-6 max-w-md text-balance">
              Create professional resumes with ease. Build, customize, and download your perfect resume in minutes.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="p-2 rounded-lg text-[rgb(var(--muted))] hover:text-[rgb(var(--fg))] hover:bg-[rgb(var(--card-secondary))] transition-all duration-200 hover:scale-105"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="font-semibold text-[rgb(var(--fg))] mb-4">Product</h3>
            <ul className="space-y-3">
              {footerLinks.product.map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-[rgb(var(--fg-secondary))] hover:text-[rgb(var(--fg))] text-sm transition-colors duration-200 hover:translate-x-1 inline-block"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold text-[rgb(var(--fg))] mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-[rgb(var(--fg-secondary))] hover:text-[rgb(var(--fg))] text-sm transition-colors duration-200 hover:translate-x-1 inline-block"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-[rgb(var(--border))]/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-[rgb(var(--muted))]">
            <span>© {currentYear} Resume Builder.</span>
            <span className="hidden sm:inline">•</span>
            <span className="flex items-center gap-1">
              Made with <Heart size={14} className="text-red-500 fill-current" /> for job seekers
            </span>
          </div>
          <div className="text-xs text-[rgb(var(--muted))] flex items-center gap-4">
            <Link to="/privacy" className="hover:text-[rgb(var(--fg))] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[rgb(var(--fg))] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
