import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Coffee,
  Copy,
  Dumbbell,
  Mail,
  MapPin,
  MessageSquare,
  Package,
  ShieldCheck,
  Store,
  Timer,
  Truck,
} from 'lucide-react';
import { Language, PageView } from '../types';
import { UI_COPY } from '../data/content';

interface ContactViewProps {
  language: Language;
  onNavigate: (page: PageView, sectionId?: string) => void;
}

export function ContactView({ language, onNavigate }: ContactViewProps) {
  const copy = UI_COPY[language];
  const [copied, setCopied] = useState(false);

  // Consumer Contact Form state
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactTopic, setContactTopic] = useState('consumer');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // B2B Form state
  const [b2bOrg, setB2bOrg] = useState('');
  const [b2bType, setB2bType] = useState('corporate');
  const [b2bVolume, setB2bVolume] = useState('tier-1');
  const [b2bCity, setB2bCity] = useState('');
  const [b2bLead, setB2bLead] = useState('');
  const [b2bEmail, setB2bEmail] = useState('');
  const [b2bError, setB2bError] = useState<string | null>(null);
  const [b2bSubmitted, setB2bSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hello@fibr.co.in');
    } catch {
      // Clipboard fallback in restricted frames
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    setContactError(null);
    if (contactName.trim().length < 2) {
      setContactError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
      setContactError('Please enter a valid email address.');
      return;
    }
    if (contactMessage.trim().length < 5) {
      setContactError('Please include a brief message so our team can help.');
      return;
    }
    setContactSubmitted(true);
    setContactName('');
    setContactPhone('');
    setContactEmail('');
    setContactMessage('');
  };

  const handleB2BSubmit = (e: FormEvent) => {
    e.preventDefault();
    setB2bError(null);
    if (b2bOrg.trim().length < 2) {
      setB2bError('Please enter your organization or brand name.');
      return;
    }
    if (b2bCity.trim().length < 2) {
      setB2bError('Please specify your target location or city.');
      return;
    }
    if (b2bLead.trim().length < 2) {
      setB2bError('Please enter the procurement or contact lead name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b2bEmail.trim())) {
      setB2bError('Please enter a valid work email address.');
      return;
    }
    setB2bSubmitted(true);
    setB2bOrg('');
    setB2bCity('');
    setB2bLead('');
    setB2bEmail('');
  };

  return (
    <div className="flex flex-col w-full">
      {/* Intro Header */}
      <section className="w-full bg-surface py-10 lg:py-12">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-secondary block mb-2">
                {copy.contactHeroKicker}
              </span>
              <h1 className="font-display text-[36px] sm:text-[48px] lg:text-[54px] font-semibold tracking-[-0.03em] text-primary leading-tight">
                {copy.contactHeroTitle}
              </h1>
              <p className="text-[17px] text-on-surface-variant mt-2 leading-relaxed max-w-xl">
                Have a question about FIBR, pre-orders, or curious about our launch timeline?
                We&apos;d love to chat.
              </p>
            </div>

            {/* Trust Ribbon */}
            <div className="grid grid-cols-3 gap-2 bg-surface-container-lowest p-2.5 rounded-xl border border-surface-container-high/50 shadow-sm shrink-0">
              <div className="px-3 py-1.5 flex flex-col">
                <span className="text-[10px] uppercase text-on-surface-variant font-semibold">
                  Response SLA
                </span>
                <span className="font-display text-sm sm:text-base font-semibold text-primary tabular-nums">
                  &lt; 24 Hours
                </span>
              </div>
              <div className="px-3 py-1.5 flex flex-col bg-surface-container-low/60 rounded-lg">
                <span className="text-[10px] uppercase text-on-surface-variant font-semibold">
                  Quality Standard
                </span>
                <span className="font-display text-sm sm:text-base font-semibold text-primary">
                  FSSAI Certified
                </span>
              </div>
              <div className="px-3 py-1.5 flex flex-col">
                <span className="text-[10px] uppercase text-on-surface-variant font-semibold">
                  Supply Model
                </span>
                <span className="font-display text-sm sm:text-base font-semibold text-primary">
                  Direct Source
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Dual-Column Inquiries */}
      <section className="w-full pb-12 lg:pb-16">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Column: Direct Channels & Consumer Form */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="bg-surface-container-lowest rounded-xl p-6 border border-surface-container-high/50 shadow-sm flex flex-col gap-5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[0.08em] text-secondary font-semibold">
                    Direct Communication
                  </span>
                  <span className="text-[11px] font-semibold text-on-tertiary-container">
                    Operational · Mon–Sat
                  </span>
                </div>

                <div className="space-y-3">
                  {/* Email with Copy */}
                  <div className="p-3 rounded-lg bg-surface-container-low flex items-center justify-between gap-2 transition-colors hover:bg-surface-container">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-surface-container-lowest flex items-center justify-center text-primary shadow-xs shrink-0">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-[10px] text-on-surface-variant font-medium">
                          General Inquiries
                        </span>
                        <span className="font-display text-sm sm:text-base font-semibold text-primary truncate">
                          hello@fibr.co.in
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="text-[11px] font-semibold uppercase px-3 py-1.5 rounded-lg bg-surface-container-lowest text-primary hover:bg-primary hover:text-on-primary transition-all shadow-xs flex items-center gap-1.5 shrink-0 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-on-tertiary-container" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* WhatsApp Support */}
                  <a
                    href="https://wa.me/919825000000"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg bg-surface-container-low flex items-center justify-between gap-2 transition-colors hover:bg-surface-container"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-surface-container-lowest flex items-center justify-center text-primary shadow-xs shrink-0">
                        <MessageSquare className="w-4 h-4" />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-[10px] text-on-surface-variant font-medium">
                          WhatsApp Priority Line
                        </span>
                        <span className="font-display text-sm sm:text-base font-semibold text-primary tabular-nums">
                          +91 98250 00000
                        </span>
                      </div>
                    </div>
                    <span className="text-[11px] uppercase text-secondary font-semibold flex items-center gap-0.5 shrink-0">
                      Chat Now <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </a>

                  {/* Office */}
                  <div className="p-3 rounded-lg bg-surface-container-low flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-surface-container-lowest flex items-center justify-center text-primary shadow-xs shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] text-on-surface-variant font-medium">
                        Corporate Studio &amp; Laboratory
                      </span>
                      <span className="text-[15px] text-primary font-medium">
                        Ahmedabad, Gujarat, India
                      </span>
                    </div>
                  </div>
                </div>

                {/* Consumer Contact Form */}
                <form className="space-y-3 pt-2" onSubmit={handleContactSubmit} noValidate>
                  <span className="text-[10px] uppercase tracking-[0.08em] text-on-surface-variant font-semibold block">
                    Send a Message
                  </span>

                  {contactError && (
                    <div
                      role="alert"
                      className="p-2.5 rounded-lg bg-error-container text-on-error-container text-xs font-medium"
                    >
                      {contactError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="flex flex-col gap-1">
                      <label
                        className="text-[11px] text-on-surface-variant font-medium"
                        htmlFor="contact-name"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="e.g. Priya Sharma"
                        required
                        className="h-11 px-3 rounded-lg bg-surface-container-low border border-surface-container-high text-primary text-[15px] focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-secondary transition-all"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label
                        className="text-[11px] text-on-surface-variant font-medium"
                        htmlFor="contact-phone"
                      >
                        Contact Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        placeholder="+91 98..."
                        className="h-11 px-3 rounded-lg bg-surface-container-low border border-surface-container-high text-primary text-[15px] focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-secondary transition-all"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label
                      className="text-[11px] text-on-surface-variant font-medium"
                      htmlFor="contact-email"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="priya@domain.com"
                      required
                      className="h-11 px-3 rounded-lg bg-surface-container-low border border-surface-container-high text-primary text-[15px] focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-secondary transition-all"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label
                      className="text-[11px] text-on-surface-variant font-medium"
                      htmlFor="contact-subject"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-subject"
                      value={contactTopic}
                      onChange={(e) => setContactTopic(e.target.value)}
                      className="h-11 px-3 rounded-lg bg-surface-container-low border border-surface-container-high text-primary text-[15px] focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-secondary transition-all cursor-pointer"
                    >
                      <option value="consumer">Consumer Inquiries &amp; Pre-orders</option>
                      <option value="nutrition">Formulation &amp; Fibre Nutrition</option>
                      <option value="press">Press &amp; Media Features</option>
                      <option value="careers">Careers &amp; Laboratory Fellowship</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label
                      className="text-[11px] text-on-surface-variant font-medium"
                      htmlFor="contact-message"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="How can our clinical and hydration teams assist you?"
                      required
                      className="p-3 rounded-lg bg-surface-container-low border border-surface-container-high text-primary text-[15px] focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-secondary transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full h-11 bg-primary text-on-primary text-xs font-semibold uppercase tracking-wider rounded-lg hover:bg-primary-container transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Submit Inquiry</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  {contactSubmitted && (
                    <div className="p-3 rounded-lg bg-surface-container text-primary text-[13px] text-center font-medium">
                      Thank you. Your message has been routed to our Ahmedabad office. We reply
                      within 24 business hours.
                    </div>
                  )}
                </form>
              </div>
            </div>

            {/* Right Column: B2B Partnerships */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              <div className="bg-surface-container-lowest rounded-xl p-6 border border-surface-container-high/50 shadow-sm flex flex-col gap-5">
                <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-on-tertiary-container text-[11px] uppercase font-semibold tracking-wider mb-1">
                      <Building2 className="w-4 h-4" />
                      <span>Institutional Partners &amp; Wholesale</span>
                    </div>
                    <h2 className="font-display text-2xl font-semibold text-primary">
                      Retailers, Gyms, Corporate Offices &amp; Cafes
                    </h2>
                  </div>
                  <span className="shrink-0 text-[11px] font-semibold uppercase tracking-wider text-secondary">
                    Pilot Batch 2025
                  </span>
                </div>

                <p className="text-[15px] text-on-surface-variant leading-relaxed">
                  Bring effortless daily fibre hydration to your team or customers. We offer
                  dedicated pilot programs for wellness-forward workplaces, boutique gyms, and
                  high-footfall retail spaces.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-3.5 rounded-lg bg-surface-container-low">
                  <div className="flex items-center gap-2.5 p-1">
                    <Building2 className="w-5 h-5 text-secondary shrink-0" />
                    <div className="flex flex-col">
                      <span className="font-display text-sm font-semibold text-primary">
                        Corporate Desks
                      </span>
                      <span className="text-[12px] text-on-surface-variant">
                        Daily wellness crates
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 p-1">
                    <Dumbbell className="w-5 h-5 text-secondary shrink-0" />
                    <div className="flex flex-col">
                      <span className="font-display text-sm font-semibold text-primary">
                        Athletic Clubs
                      </span>
                      <span className="text-[12px] text-on-surface-variant">
                        Zero-sugar hydration
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 p-1">
                    <Coffee className="w-5 h-5 text-secondary shrink-0" />
                    <div className="flex flex-col">
                      <span className="font-display text-sm font-semibold text-primary">
                        Modern Cafes
                      </span>
                      <span className="text-[12px] text-on-surface-variant">
                        Functional chiller display
                      </span>
                    </div>
                  </div>
                </div>

                {/* B2B Inquiry Form */}
                <form className="space-y-4" onSubmit={handleB2BSubmit} noValidate>
                  {b2bError && (
                    <div
                      role="alert"
                      className="p-2.5 rounded-lg bg-error-container text-on-error-container text-xs font-medium"
                    >
                      {b2bError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="flex flex-col gap-1">
                      <label
                        className="text-[11px] text-on-surface-variant font-medium"
                        htmlFor="b2b-org"
                      >
                        Organization / Brand Name
                      </label>
                      <input
                        id="b2b-org"
                        type="text"
                        value={b2bOrg}
                        onChange={(e) => setB2bOrg(e.target.value)}
                        placeholder="e.g. CultFit / Blue Tokai / TechPark"
                        required
                        className="h-11 px-3 rounded-lg bg-surface-container border border-surface-container-high text-primary text-[15px] focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-secondary transition-all"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label
                        className="text-[11px] text-on-surface-variant font-medium"
                        htmlFor="b2b-type"
                      >
                        Facility / Business Type
                      </label>
                      <select
                        id="b2b-type"
                        value={b2bType}
                        onChange={(e) => setB2bType(e.target.value)}
                        className="h-11 px-3 rounded-lg bg-surface-container border border-surface-container-high text-primary text-[15px] focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-secondary transition-all cursor-pointer"
                      >
                        <option value="corporate">Corporate Office / Campus</option>
                        <option value="gym">Gym &amp; Fitness Studio</option>
                        <option value="retail">Modern Retail / Gourmet Supermarket</option>
                        <option value="cafe">Cafe &amp; Hospitality Group</option>
                        <option value="distributor">Regional Beverage Distributor</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="flex flex-col gap-1">
                      <label
                        className="text-[11px] text-on-surface-variant font-medium"
                        htmlFor="b2b-volume"
                      >
                        Estimated Monthly Bottles
                      </label>
                      <select
                        id="b2b-volume"
                        value={b2bVolume}
                        onChange={(e) => setB2bVolume(e.target.value)}
                        className="h-11 px-3 rounded-lg bg-surface-container border border-surface-container-high text-primary text-[15px] focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-secondary transition-all cursor-pointer"
                      >
                        <option value="tier-1">250 - 500 bottles (Pilot Trial)</option>
                        <option value="tier-2">500 - 2,500 bottles (Active Facility)</option>
                        <option value="tier-3">2,500 - 10,000 bottles (Enterprise)</option>
                        <option value="tier-4">10,000+ bottles (Master Distribution)</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label
                        className="text-[11px] text-on-surface-variant font-medium"
                        htmlFor="b2b-city"
                      >
                        Target Location / City
                      </label>
                      <input
                        id="b2b-city"
                        type="text"
                        value={b2bCity}
                        onChange={(e) => setB2bCity(e.target.value)}
                        placeholder="Ahmedabad, Mumbai, Bengaluru, etc."
                        required
                        className="h-11 px-3 rounded-lg bg-surface-container border border-surface-container-high text-primary text-[15px] focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-secondary transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="flex flex-col gap-1">
                      <label
                        className="text-[11px] text-on-surface-variant font-medium"
                        htmlFor="b2b-lead"
                      >
                        Procurement / Contact Lead
                      </label>
                      <input
                        id="b2b-lead"
                        type="text"
                        value={b2bLead}
                        onChange={(e) => setB2bLead(e.target.value)}
                        placeholder="Representative Name"
                        required
                        className="h-11 px-3 rounded-lg bg-surface-container border border-surface-container-high text-primary text-[15px] focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-secondary transition-all"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label
                        className="text-[11px] text-on-surface-variant font-medium"
                        htmlFor="b2b-email"
                      >
                        Work Email Address
                      </label>
                      <input
                        id="b2b-email"
                        type="email"
                        value={b2bEmail}
                        onChange={(e) => setB2bEmail(e.target.value)}
                        placeholder="procurement@company.com"
                        required
                        className="h-11 px-3 rounded-lg bg-surface-container border border-surface-container-high text-primary text-[15px] focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-secondary transition-all"
                      />
                    </div>
                  </div>

                  <div className="p-3.5 rounded-lg bg-surface-container-low flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-primary text-[13px]">
                      <Package className="w-4 h-4 text-secondary shrink-0" />
                      <span>
                        Pilot Program includes complimentary branded display cooling rack &amp;
                        tasting flight.
                      </span>
                    </div>
                    <span className="text-[11px] uppercase font-semibold text-secondary whitespace-nowrap shrink-0">
                      Tier-1 Wholesale Rates
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="w-full h-12 bg-primary text-on-primary text-xs font-semibold uppercase tracking-wider rounded-lg hover:bg-primary-container transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Request B2B Pilot Program</span>
                  </button>

                  {b2bSubmitted && (
                    <div className="p-3.5 rounded-lg bg-tertiary-fixed text-on-tertiary-fixed text-[13px] text-center font-medium">
                      Pilot request registered. Our B2B partnership manager will contact you with
                      wholesale pricing and sample kits within 24 hours.
                    </div>
                  )}
                </form>
              </div>

              {/* Packaging & Cold Chain Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-surface-container-lowest p-5 border border-surface-container-high/50 flex flex-col justify-between shadow-sm">
                  <div>
                    <span className="text-[10px] uppercase text-secondary font-semibold tracking-wider">
                      Packaging Purity
                    </span>
                    <h3 className="font-display text-base font-semibold text-primary mt-1">
                      Crystal Clear Form Factor
                    </h3>
                    <p className="text-[13px] text-on-surface-variant mt-1 leading-relaxed">
                      100% rPET pharmaceutical grade bottle designed to blend into modern executive
                      desks and active studios.
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-[11px] text-on-surface-variant font-medium">
                    <span>Soluble Fibre: 7.5g</span>
                    <span className="text-primary font-semibold">500ml e</span>
                  </div>
                </div>

                <div className="rounded-xl bg-surface-container-lowest p-5 border border-surface-container-high/50 flex flex-col justify-between shadow-sm">
                  <div>
                    <span className="text-[10px] uppercase text-secondary font-semibold tracking-wider">
                      Cold Chain Logistics
                    </span>
                    <h3 className="font-display text-base font-semibold text-primary mt-1">
                      Dedicated Hub Delivery
                    </h3>
                    <p className="text-[13px] text-on-surface-variant mt-1 leading-relaxed">
                      Direct ambient temperature dispatch ensuring 12-month enzymatic and dietary
                      fibre stability.
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-[11px] text-on-surface-variant font-medium">
                    <span>Dispatches from Gujarat</span>
                    <span className="text-primary font-semibold">FSSAI Certified</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Launch City Timeline */}
      <section className="w-full bg-surface-container-lowest py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-6">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[10px] uppercase tracking-[0.08em] text-secondary font-semibold">
                Distribution Trajectory
              </span>
              <h2 className="font-display text-2xl sm:text-[32px] font-semibold text-primary mt-1">
                Launch City Timeline
              </h2>
              <p className="text-[15px] text-on-surface-variant mt-1">
                FIBR is launching across curated urban nodes in sequential phases to ensure supply
                chain freshness.
              </p>
            </div>
            <span className="text-xs font-semibold text-on-tertiary-container">
              Phase 1 In Progress
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Phase 1 */}
            <div className="rounded-xl bg-surface-container-low p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] uppercase font-semibold text-primary">
                    Phase 01 · Active Rollout
                  </span>
                  <span className="text-[11px] uppercase font-semibold text-on-tertiary-container flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Pre-Order Live
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-primary">
                  Ahmedabad &amp; Mumbai
                </h3>
                <p className="text-[15px] text-on-surface-variant mt-2 leading-relaxed">
                  Immediate corporate pantry drops, select artisanal wellness cafes, and
                  direct-to-door monthly subscriptions across western commercial corridors.
                </p>
                <div className="grid grid-cols-2 gap-3 mt-5">
                  <div className="p-3.5 bg-surface-container-lowest rounded-lg shadow-xs">
                    <span className="text-[10px] uppercase text-on-surface-variant block font-semibold">
                      Ahmedabad
                    </span>
                    <span className="font-display text-base font-semibold text-primary">
                      Founding Hub
                    </span>
                    <span className="text-[12px] text-on-surface-variant block mt-0.5">
                      Bodakdev, SG Highway &amp; Sindhu Bhavan
                    </span>
                  </div>
                  <div className="p-3.5 bg-surface-container-lowest rounded-lg shadow-xs">
                    <span className="text-[10px] uppercase text-on-surface-variant block font-semibold">
                      Mumbai
                    </span>
                    <span className="font-display text-base font-semibold text-primary">
                      Coastal Tier 1
                    </span>
                    <span className="text-[12px] text-on-surface-variant block mt-0.5">
                      BKC, Lower Parel, Bandra &amp; Andheri
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-3 border-t border-surface-container-high/50 flex items-center justify-between text-[11px] font-semibold text-on-surface-variant">
                <span>Availability: Immediate for B2B Pilot Batches</span>
                <span className="text-primary">Priority Delivery</span>
              </div>
            </div>

            {/* Phase 2 */}
            <div className="rounded-xl bg-surface-container p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] uppercase font-semibold text-primary">
                    Phase 02 · Q3–Q4 Expansion
                  </span>
                  <span className="text-[11px] uppercase font-semibold text-secondary flex items-center gap-1">
                    <Clock className="w-4 h-4" /> Waitlist Open
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-primary">
                  Bengaluru, Delhi NCR &amp; Pune
                </h3>
                <p className="text-[15px] text-on-surface-variant mt-2 leading-relaxed">
                  Scaling cold hubs and express courier distribution across tech enterprise zones,
                  modern high-street fitness chains, and quick-commerce channels.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
                  <div className="p-3 bg-surface-container-lowest rounded-lg shadow-xs">
                    <span className="text-[10px] uppercase text-on-surface-variant block font-semibold">
                      Bengaluru
                    </span>
                    <span className="font-display text-sm font-semibold text-primary">
                      Tech Hubs
                    </span>
                    <span className="text-[12px] text-on-surface-variant block mt-0.5">
                      Indiranagar &amp; HSR
                    </span>
                  </div>
                  <div className="p-3 bg-surface-container-lowest rounded-lg shadow-xs">
                    <span className="text-[10px] uppercase text-on-surface-variant block font-semibold">
                      Delhi NCR
                    </span>
                    <span className="font-display text-sm font-semibold text-primary">
                      Capital Metro
                    </span>
                    <span className="text-[12px] text-on-surface-variant block mt-0.5">
                      Gurugram &amp; South Delhi
                    </span>
                  </div>
                  <div className="p-3 bg-surface-container-lowest rounded-lg shadow-xs">
                    <span className="text-[10px] uppercase text-on-surface-variant block font-semibold">
                      Pune
                    </span>
                    <span className="font-display text-sm font-semibold text-primary">
                      Modern Corridor
                    </span>
                    <span className="text-[12px] text-on-surface-variant block mt-0.5">
                      Koregaon Park &amp; Baner
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-3 border-t border-surface-container-high/50 flex items-center justify-between text-[11px] font-semibold text-on-surface-variant">
                <span>Corporate pre-allocations: Open</span>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'waitlist')}
                  className="text-secondary hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Join City Waitlist</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reassurance Ribbon */}
      <section className="w-full bg-surface py-12">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-surface-container-lowest p-5 rounded-xl border border-surface-container-high/40 shadow-sm flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary shrink-0">
                <Timer className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-primary">
                  Guaranteed 24-hour Response
                </h3>
                <p className="text-[13px] text-on-surface-variant mt-1 leading-relaxed">
                  Direct access to our core laboratory and supply leads without automated answering
                  scripts.
                </p>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-5 rounded-xl border border-surface-container-high/40 shadow-sm flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-on-tertiary-container shrink-0">
                <Store className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-primary">
                  FSSAI Compliant Distribution
                </h3>
                <p className="text-[13px] text-on-surface-variant mt-1 leading-relaxed">
                  Strict compliance with standard food authority guidelines under License No.
                  10020011000842.
                </p>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-5 rounded-xl border border-surface-container-high/40 shadow-sm flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-secondary shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-primary">
                  Direct Brand Supply
                </h3>
                <p className="text-[13px] text-on-surface-variant mt-1 leading-relaxed">
                  Freshly bottled batches straight from our automated plant to ensure fibre clarity
                  and zero settling.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
