import { useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { PageView } from '../types';
import { FibrLogo } from './FibrLogo';

interface FooterProps {
  onNavigate: (page: PageView, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  return (
    <>
      <footer className="w-full bg-surface-container-lowest border-t border-surface-container-high/60 pb-20 lg:pb-0">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-6 py-10 lg:py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-surface-container-high/60">
            <div className="md:col-span-5 flex flex-col items-start gap-3">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="flex items-center gap-2.5 cursor-pointer"
              >
                <FibrLogo className="w-8 h-8" />
                <span className="font-display text-xl font-semibold tracking-tight text-primary">
                  FIBR
                </span>
              </button>
              <p className="text-[15px] leading-relaxed text-on-surface-variant max-w-sm">
                Your everyday water, upgraded. Precision hydration designed for modern urban balance.
              </p>
              <a
                className="text-xs font-semibold tracking-[0.06em] text-secondary hover:underline"
                href="mailto:hello@fibr.co.in"
              >
                hello@fibr.co.in
              </a>
            </div>

            <div className="md:col-span-3 flex flex-col gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-on-surface-variant mb-1">
                Quick Links
              </span>
              <button
                type="button"
                onClick={() => onNavigate('home', 'how-it-works')}
                className="text-left text-[13px] text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              >
                How It Works
              </button>
              <button
                type="button"
                onClick={() => onNavigate('home', 'ingredients')}
                className="text-left text-[13px] text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              >
                Ingredients &amp; Purity
              </button>
              <button
                type="button"
                onClick={() => onNavigate('home', 'faq')}
                className="text-left text-[13px] text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              >
                Frequently Asked
              </button>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="text-left text-[13px] text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              >
                Our Vision
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="text-left text-[13px] text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              >
                Support &amp; Partnerships
              </button>
            </div>

            <div className="md:col-span-4 flex flex-col gap-3 items-start md:items-end">
              <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-on-surface-variant">
                Follow &amp; Community
              </span>
              <div className="flex items-center gap-2 text-[13px] text-on-surface-variant">
                <span>@fibrwater</span>
                <span aria-hidden="true">·</span>
                <span>#DrinkFIBR</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-surface-container-low border border-surface-container-high rounded text-on-surface-variant text-[11px] font-semibold tracking-wider">
                <ShieldCheck className="w-4 h-4 text-on-tertiary-container" />
                <span>FSSAI Lic. No. 10020011000842</span>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-on-surface-variant text-[13px]">
            <span>© 2025 FIBR Beverages Private Limited. All rights reserved.</span>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="hover:text-primary transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="hover:text-primary transition-colors cursor-pointer"
              >
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </footer>

      {legalModal && (
        <div
          className="fixed inset-0 z-50 bg-primary/40 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
        >
          <div className="w-full max-w-lg rounded-xl bg-surface-container-lowest p-6 shadow-xl border border-surface-container-high">
            <div className="flex items-center justify-between mb-4">
              <h3 id="legal-modal-title" className="font-display text-lg font-semibold text-primary">
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close modal"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed mb-4">
              {legalModal === 'privacy'
                ? 'FIBR Beverages Private Limited collects waitlist and partnership inquiry details solely to notify you about Batch 01 launch availability in your city or coordinate wholesale trials. We never sell or share contact data with third-party brokers.'
                : 'FIBR is a functional food/beverage formulated under FSSAI Proprietary Food standards (Lic. No. 10020011000842). Recommended daily intake is one 500ml bottle per day. Statements on this site are nutritional disclosures and not medical prescriptions.'}
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="px-4 py-2 rounded-lg bg-primary text-on-primary text-xs font-semibold uppercase tracking-wider hover:bg-primary-container transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
