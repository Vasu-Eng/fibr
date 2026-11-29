import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Droplets,
  Gift,
  Info,
  Leaf,
  MapPin,
  ShieldCheck,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { Language } from '../types';
import {
  CITY_PILLS,
  FAQ_ITEMS,
  GENERATED_IMAGES,
  NUTRITION_ROWS,
  UI_COPY,
} from '../data/content';
import { SafeImage } from './SafeImage';

interface HomeViewProps {
  language: Language;
  waitlistCount: number;
  onWaitlistSuccess: () => void;
}

export function HomeView({ language, waitlistCount, onWaitlistSuccess }: HomeViewProps) {
  const copy = UI_COPY[language];

  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [selectedCityChip, setSelectedCityChip] = useState<string>('Ahmedabad');

  // Waitlist form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [consent, setConsent] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedEntry, setSubmittedEntry] = useState<{ name: string; city: string } | null>(null);

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCitySelect = (cityName: string) => {
    setSelectedCityChip(cityName);
    const mappedCity =
      cityName === 'Pune & Hyderabad' ? 'Pune' : cityName;
    setCity(mappedCity);
  };

  const handleWaitlistSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const cleanPhone = phone.replace(/\s+/g, '');

    if (trimmedName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (!/^[0-9]{10}$/.test(cleanPhone)) {
      setFormError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!city) {
      setFormError('Please select your delivery city.');
      return;
    }
    if (!consent) {
      setFormError('Please confirm WhatsApp / Email notification consent.');
      return;
    }

    setSubmittedEntry({ name: trimmedName, city });
    onWaitlistSuccess();
  };

  const handleResetWaitlist = () => {
    setSubmittedEntry(null);
    setName('');
    setEmail('');
    setPhone('');
    setCity('');
    setFormError(null);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Top Context Bar */}
      <section className="w-full bg-surface-container-low/80 border-b border-surface-container-high/50 py-2 px-5 lg:px-6">
        <div className="max-w-[1280px] mx-auto flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold tracking-wider text-on-surface-variant">
          <div className="flex items-center gap-2">
            <span className="text-secondary uppercase">{copy.announcementLeft}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline">{copy.announcementRight}</span>
            <button
              type="button"
              onClick={() => scrollToId('waitlist')}
              className="text-primary font-semibold hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <span>{copy.reserveAllocation}</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </section>

      {/* 1. Hero Section */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-surface via-surface-container-lowest to-surface py-10 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Hero Copy */}
          <div className="lg:col-span-7 flex flex-col items-start gap-4">
            <div className="inline-flex items-center gap-1.5 text-secondary text-[11px] font-semibold uppercase tracking-[0.08em]">
              <Droplets className="w-3.5 h-3.5" />
              <span>{copy.heroKicker}</span>
            </div>

            <h1 className="font-display text-[38px] sm:text-[48px] lg:text-[56px] font-semibold tracking-[-0.03em] text-primary leading-[1.1] text-balance">
              {copy.heroTitleLine1}
              <br className="hidden sm:inline" /> {copy.heroTitleLine2}
            </h1>

            <p className="text-[16px] lg:text-[18px] leading-[1.6] text-on-surface-variant max-w-xl">
              {copy.heroSub}
            </p>

            {/* CTA Group */}
            <div className="flex flex-wrap items-center gap-3 pt-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => scrollToId('waitlist')}
                className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary text-xs font-semibold uppercase tracking-[0.06em] px-7 h-12 rounded-lg hover:bg-primary-container transition-all shadow-md whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{copy.heroPrimaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToId('how-it-works')}
                className="inline-flex items-center justify-center gap-2 bg-surface-container-lowest text-primary border border-surface-container-high text-xs font-semibold uppercase tracking-[0.06em] px-6 h-12 rounded-lg hover:bg-surface-container-low transition-colors shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{copy.heroSecondaryCta}</span>
              </button>
            </div>

            {/* Launch Cities Note */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1 text-[13px] text-on-surface-variant">
              <span className="inline-flex items-center gap-1.5 text-tertiary-container font-semibold">
                <MapPin className="w-4 h-4 text-on-tertiary-container" />
                <span>{copy.heroLaunchNote}</span>
              </span>
              <span aria-hidden="true" className="text-outline-variant">
                ·
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant">
                ₹ {copy.heroLaunchingSoon}
              </span>
            </div>

            {/* Metric Strip */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full pt-4">
              <div className="flex flex-col p-3.5 sm:p-4 rounded-xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm">
                <span className="font-display text-2xl font-semibold text-primary tabular-nums">
                  7.5<span className="text-lg font-normal text-secondary">g</span>
                </span>
                <span className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider mt-0.5">
                  Soluble Fibre / Bottle
                </span>
              </div>
              <div className="flex flex-col p-3.5 sm:p-4 rounded-xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm">
                <span className="font-display text-2xl font-semibold text-primary tabular-nums">
                  0<span className="text-lg font-normal text-secondary">g</span>
                </span>
                <span className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider mt-0.5">
                  Sugar &amp; Sweetener
                </span>
              </div>
              <div className="flex flex-col p-3.5 sm:p-4 rounded-xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm">
                <span className="font-display text-2xl font-semibold text-primary tabular-nums">
                  100<span className="text-lg font-normal text-secondary">%</span>
                </span>
                <span className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider mt-0.5">
                  Clear Water Taste
                </span>
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="lg:col-span-5 relative flex items-center justify-center pt-4 lg:pt-0">
            <div className="absolute w-72 h-72 rounded-full bg-secondary-fixed/40 blur-3xl -z-10 pointer-events-none" />
            <div className="relative w-full max-w-[390px] rounded-xl bg-surface-container-lowest p-4 shadow-xl border border-surface-container-high/60 flex flex-col items-center">
              <div className="w-full aspect-[3/4] rounded-lg overflow-hidden bg-surface-container-low">
                <SafeImage
                  src={GENERATED_IMAGES.heroBottle}
                  alt="FIBR 500ml Functional Soluble Fibre Water Bottle"
                  fallbackTitle="FIBR 500ml Bottle"
                  className="w-full h-full object-cover select-none"
                />
              </div>

              {/* Floating Metric 1 */}
              <div className="absolute -top-3 -right-2 sm:-right-4 bg-surface-container-lowest/95 backdrop-blur-md rounded-lg px-3 py-2 shadow-md border border-surface-container-high/60 flex items-center gap-2 text-left">
                <div className="w-7 h-7 rounded-full bg-tertiary-container/10 flex items-center justify-center text-on-tertiary-container shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-primary leading-tight">
                    7.5g Dietary Fibre
                  </p>
                  <p className="text-[11px] text-on-surface-variant leading-tight">
                    25–30% Daily Needs
                  </p>
                </div>
              </div>

              {/* Floating Metric 2 */}
              <div className="absolute bottom-12 -left-2 sm:-left-4 bg-surface-container-lowest/95 backdrop-blur-md rounded-lg px-3 py-2 shadow-md border border-surface-container-high/60 flex items-center gap-2 text-left">
                <div className="w-7 h-7 rounded-full bg-secondary-fixed flex items-center justify-center text-secondary shrink-0">
                  <Droplets className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-primary leading-tight">
                    Zero Calories / Sugar
                  </p>
                  <p className="text-[11px] text-on-surface-variant leading-tight">
                    Pure hydration clarity
                  </p>
                </div>
              </div>

              {/* Subtle bottom micro-spec */}
              <div className="w-full mt-3 pt-2 border-t border-surface-container-high/40 flex items-center justify-between text-on-surface-variant text-[10px] font-semibold tracking-wider uppercase">
                <span>Resistant Dextrin</span>
                <span>500ml e</span>
                <span>Chilled or Room Temp</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Three Key Benefit Pillars */}
      <section className="w-full py-12 lg:py-16 bg-surface-container-lowest">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-6">
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-secondary">
              {copy.simpleKicker}
            </span>
            <h2 className="font-display text-2xl sm:text-[32px] font-semibold text-primary tracking-tight mt-1 text-balance">
              {copy.simpleTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="flex flex-col p-6 rounded-xl bg-surface-container-low border border-surface-container-high/40 transition-colors hover:bg-surface-container">
              <div className="w-10 h-10 rounded-lg bg-surface-container-lowest flex items-center justify-center text-primary mb-4 shadow-sm">
                <Leaf className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-secondary mb-1">
                Functional Volume
              </span>
              <h3 className="font-display text-xl font-semibold text-primary mb-2">
                Source of Fibre
              </h3>
              <p className="text-[15px] leading-relaxed text-on-surface-variant">
                7.5g of soluble corn-derived resistant dextrin per bottle, effortlessly filling roughly
                25–30% of an adult&apos;s daily fibre requirement.
              </p>
            </div>

            <div className="flex flex-col p-6 rounded-xl bg-surface-container-low border border-surface-container-high/40 transition-colors hover:bg-surface-container">
              <div className="w-10 h-10 rounded-lg bg-surface-container-lowest flex items-center justify-center text-primary mb-4 shadow-sm">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-secondary mb-1">
                Pure Composition
              </span>
              <h3 className="font-display text-xl font-semibold text-primary mb-2">Zero Sugar</h3>
              <p className="text-[15px] leading-relaxed text-on-surface-variant">
                Zero table sugar, zero stevia, zero artificial sweeteners, and zero synthetic flavours.
                No syrupy residues or artificial glycemic spikes.
              </p>
            </div>

            <div className="flex flex-col p-6 rounded-xl bg-surface-container-low border border-surface-container-high/40 transition-colors hover:bg-surface-container">
              <div className="w-10 h-10 rounded-lg bg-surface-container-lowest flex items-center justify-center text-primary mb-4 shadow-sm">
                <Droplets className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-secondary mb-1">
                True Discretion
              </span>
              <h3 className="font-display text-xl font-semibold text-primary mb-2">
                Tastes Like Water
              </h3>
              <p className="text-[15px] leading-relaxed text-on-surface-variant">
                Completely clear with no viscosity or chalky mouthfeel. You drink it exactly as you
                would plain packaged drinking water.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. How It Works & Meal Pairing */}
      <section className="w-full py-12 lg:py-16 bg-surface scroll-mt-24" id="how-it-works">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-xl">
              <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-secondary">
                {copy.howKicker}
              </span>
              <h2 className="font-display text-2xl sm:text-[32px] font-semibold text-primary tracking-tight mt-1 text-balance">
                {copy.howTitle}
              </h2>
              <p className="text-[15px] text-on-surface-variant mt-2 leading-relaxed">
                {copy.howSub}
              </p>
            </div>
            <div className="text-xs font-semibold text-on-surface-variant px-4 py-2 bg-surface-container rounded-lg self-start md:self-auto whitespace-nowrap shrink-0">
              Daily Recommendation: <strong className="text-primary">1 Bottle / Day</strong>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* 3 Step Cards */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-4">
              <div className="flex gap-4 p-5 rounded-xl bg-surface-container-lowest border border-surface-container-high/50 shadow-sm">
                <div className="w-9 h-9 shrink-0 rounded-full bg-surface-container flex items-center justify-center font-display text-base font-bold text-primary tabular-nums">
                  1
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-primary">
                    Pick up a bottle
                  </h3>
                  <p className="text-[15px] text-on-surface-variant mt-1 leading-relaxed">
                    Keep a chilled 500ml bottle on your desk, in your commuter bag, or right by your
                    dining table. Ready to sip straight from the cap.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-5 rounded-xl bg-surface-container-lowest border border-surface-container-high/50 shadow-sm">
                <div className="w-9 h-9 shrink-0 rounded-full bg-surface-container flex items-center justify-center font-display text-base font-bold text-primary tabular-nums">
                  2
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-primary">
                    Drink it with a meal
                  </h3>
                  <p className="text-[15px] text-on-surface-variant mt-1 leading-relaxed">
                    Best enjoyed during lunch or dinner alongside your standard dal-rice, roti-subzi,
                    or weekend grain bowl. Soluble fibre dissolves cleanly in the gastrointestinal flow.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-5 rounded-xl bg-surface-container-lowest border border-surface-container-high/50 shadow-sm">
                <div className="w-9 h-9 shrink-0 rounded-full bg-surface-container flex items-center justify-center font-display text-base font-bold text-primary tabular-nums">
                  3
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-primary">
                    Make it your daily habit
                  </h3>
                  <p className="text-[15px] text-on-surface-variant mt-1 leading-relaxed">
                    Consistent intake of gentle prebiotic resistant dextrin supports balanced
                    microbiome nourishment without sudden gut friction.
                  </p>
                </div>
              </div>
            </div>

            {/* Meal Pairing Visual */}
            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-xl overflow-hidden bg-surface-container-lowest border border-surface-container-high/50 shadow-md flex flex-col">
                <div className="relative flex-1 min-h-[280px] lg:min-h-[360px] bg-surface-container-low">
                  <SafeImage
                    src={GENERATED_IMAGES.thaliPairing}
                    alt="FIBR functional water bottle placed next to a warm Indian thali meal with dal, rice, roti and vegetables"
                    fallbackTitle="Indian Thali & FIBR Pairing"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 sm:p-5 bg-surface-container-lowest flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-display text-base font-semibold text-primary">
                      Lunch Thali Pairing
                    </p>
                    <p className="text-[13px] text-on-surface-variant">
                      Neutral mouthfeel balances spices, lentils, and bread.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-secondary">
                    <Utensils className="w-3.5 h-3.5" />
                    <span>Optimal with Meal</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. What's Inside & Nutrition Facts */}
      <section
        className="w-full py-12 lg:py-16 bg-surface-container-lowest scroll-mt-24"
        id="ingredients"
      >
        <div className="max-w-[1280px] mx-auto px-5 lg:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Ingredients */}
            <div className="lg:col-span-6 flex flex-col gap-4">
              <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-secondary">
                {copy.ingredientsKicker}
              </span>
              <h2 className="font-display text-2xl sm:text-[32px] font-semibold text-primary tracking-tight leading-tight text-balance">
                {copy.ingredientsTitle}
              </h2>
              <p className="text-[15px] text-on-surface-variant leading-relaxed">
                Traditional functional drinks load themselves with stevia, citric acid, colourings,
                and gums to mask raw fibre flavours. FIBR utilizes ultra-purified Japanese-grade
                resistant dextrin that disappears entirely into fresh mineral-balanced water.
              </p>

              <div className="flex flex-col gap-3 mt-1">
                <div className="p-4 rounded-xl bg-surface-container-low flex items-start gap-4">
                  <div className="w-9 h-9 rounded-full bg-surface-container-lowest flex items-center justify-center text-secondary shrink-0 font-display font-bold text-sm tabular-nums shadow-sm">
                    01
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-primary">
                      Purified Drinking Water
                    </h3>
                    <p className="text-[13px] text-on-surface-variant mt-0.5">
                      Micro-filtered and remineralized for crisp, silky neutrality.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-surface-container-low flex items-start gap-4">
                  <div className="w-9 h-9 rounded-full bg-surface-container-lowest flex items-center justify-center text-secondary shrink-0 font-display font-bold text-sm tabular-nums shadow-sm">
                    02
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-primary">
                      Dietary Fibre (Resistant Dextrin from Corn)
                    </h3>
                    <p className="text-[13px] text-on-surface-variant mt-0.5">
                      Non-GMO, water-soluble prebiotic fibre that withstands digestion to nourish
                      natural microflora.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-surface-container flex items-start gap-3 mt-1">
                <Info className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <div className="text-[13px] text-on-surface leading-relaxed">
                  <strong className="font-semibold text-primary">Advisory:</strong> Excess
                  consumption may cause loose motions. Recommended intake is strictly 1 bottle
                  (500ml) per day. Consult your healthcare provider if pregnant or on targeted
                  medication.
                </div>
              </div>
            </div>

            {/* Right: Tokyo Apothecary Nutrition Table */}
            <div className="lg:col-span-6 bg-surface p-5 sm:p-6 rounded-xl border border-surface-container-high/60 shadow-md flex flex-col">
              <div className="flex items-center justify-between pb-3 mb-3">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-on-surface-variant">
                    FSSAI Formulation Table
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-primary">
                    Nutritional Information
                  </h3>
                </div>
                <span className="text-[11px] font-semibold text-primary">Standard Serve · 500ml</span>
              </div>

              <div className="grid grid-cols-12 py-2 px-3 text-[10px] font-semibold uppercase tracking-[0.08em] text-on-surface-variant bg-surface-container-low rounded">
                <div className="col-span-6">Nutrient Parameter</div>
                <div className="col-span-3 text-right">Per 100ml</div>
                <div className="col-span-3 text-right">Per 500ml</div>
              </div>

              <div className="flex flex-col text-[13px] mt-1">
                {NUTRITION_ROWS.map((row) => (
                  <div
                    key={row.nutrient}
                    className={`grid grid-cols-12 py-2.5 px-3 rounded transition-colors ${
                      row.highlighted
                        ? 'bg-surface-container-lowest font-semibold text-primary shadow-xs'
                        : 'hover:bg-surface-container-lowest/70'
                    } ${row.indented ? 'pl-6' : ''}`}
                  >
                    <div
                      className={`col-span-6 ${
                        row.highlighted
                          ? 'text-primary font-semibold'
                          : row.indented
                            ? 'text-on-surface-variant'
                            : 'font-semibold text-primary'
                      }`}
                    >
                      {row.nutrient}
                    </div>
                    <div
                      className={`col-span-3 text-right tabular-nums ${
                        row.highlighted ? 'text-secondary font-semibold' : 'text-on-surface-variant'
                      }`}
                    >
                      {row.per100ml}
                    </div>
                    <div
                      className={`col-span-3 text-right tabular-nums ${
                        row.highlighted
                          ? 'text-secondary font-semibold'
                          : row.indented
                            ? 'text-on-surface-variant'
                            : 'font-semibold text-primary'
                      }`}
                    >
                      {row.per500ml}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-surface-container-high/50 text-on-surface-variant text-[11px] font-semibold flex items-center justify-between">
                <span>Non-therapeutic dietary supplement.</span>
                <span>Shelf Life: 6 Months</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Why Fibre? Educational Section */}
      <section className="w-full py-12 lg:py-16 bg-surface">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-secondary">
              {copy.whyKicker}
            </span>
            <h2 className="font-display text-2xl sm:text-[32px] font-semibold text-primary tracking-tight mt-1 text-balance">
              {copy.whyTitle}
            </h2>
            <p className="text-[15px] text-on-surface-variant mt-2 leading-relaxed">
              Polished white grains, modern busy work schedules, and dining out have depleted
              essential roughage. Here is why non-viscous soluble fibre bridges the gap without
              bloating.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Pillar 1 with ICMR Bar */}
            <div className="bg-surface-container-lowest p-6 rounded-xl border border-surface-container-high/50 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-secondary">
                  Dietary Reality
                </span>
                <h3 className="font-display text-xl font-semibold text-primary mt-1 mb-2">
                  12g–15g Gap
                </h3>
                <p className="text-[15px] text-on-surface-variant leading-relaxed">
                  Indian Council of Medical Research (ICMR) recommends 25g–30g of daily dietary fibre
                  for adults. The average modern urban diet falls short by nearly 15 grams each day.
                </p>
              </div>
              <div className="mt-6 pt-3">
                <div className="flex justify-between text-[11px] font-semibold text-on-surface-variant mb-1.5 tabular-nums">
                  <span>Avg Urban Intake: 13g</span>
                  <span>ICMR Goal: 30g</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-surface-container-high overflow-hidden flex">
                  <div className="h-full bg-secondary" style={{ width: '43%' }} />
                  <div className="h-full bg-secondary-container" style={{ width: '25%' }} />
                </div>
                <p className="text-[11px] font-semibold text-secondary mt-2 tabular-nums">
                  +7.5g added by 1 bottle of FIBR (20.5g / 30g)
                </p>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="bg-surface-container-lowest p-6 rounded-xl border border-surface-container-high/50 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-secondary">
                  Resistant Dextrin
                </span>
                <h3 className="font-display text-xl font-semibold text-primary mt-1 mb-2">
                  Gentle Prebiotic
                </h3>
                <p className="text-[15px] text-on-surface-variant leading-relaxed">
                  Unlike insoluble psyllium husk or wheat bran which swell up aggressively, resistant
                  dextrin dissolves entirely in water and ferments smoothly in the colon without
                  excessive gas.
                </p>
              </div>
              <div className="mt-6 p-3.5 bg-surface-container-low rounded-lg">
                <p className="text-[11px] font-semibold text-primary uppercase tracking-wider">
                  Digestion Profile
                </p>
                <p className="text-[12px] text-on-surface-variant mt-1">
                  Zero thick gelatinous sludge. Absorbed alongside standard meal hydration fluids.
                </p>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="bg-surface-container-lowest p-6 rounded-xl border border-surface-container-high/50 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-secondary">
                  Zero Sugar Burden
                </span>
                <h3 className="font-display text-xl font-semibold text-primary mt-1 mb-2">
                  Clean Calorie Footprint
                </h3>
                <p className="text-[15px] text-on-surface-variant leading-relaxed">
                  Gummies, fibre bars, and powdered drink mixes often sneak in 8–18g of
                  carbohydrates, sucrose, or sugar alcohols. FIBR stays pure: 0g sugars, zero
                  aftertaste.
                </p>
              </div>
              <div className="mt-6 p-3.5 bg-surface-container-low rounded-lg">
                <p className="text-[11px] font-semibold text-primary uppercase tracking-wider">
                  Glycemic Neutral
                </p>
                <p className="text-[12px] text-on-surface-variant mt-1">
                  Safe to pair alongside regular diabetic and ketogenic dietary routines.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Made in India • Japanese Inspiration */}
      <section className="w-full py-12 lg:py-16 bg-surface-container-low">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex items-center gap-1.5 text-secondary text-[11px] font-semibold uppercase tracking-[0.08em]">
              <ShieldCheck className="w-4 h-4" />
              <span>{copy.originKicker}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-[32px] font-semibold text-primary tracking-tight leading-tight text-balance">
              {copy.originTitle}
            </h2>
            <p className="text-[15px] text-on-surface-variant leading-relaxed">
              In Japan, functional hydration (known under <em>FOSHU</em> or <em>Tokuho</em>) has
              been a daily lifestyle staple for decades—subtle, flavourless functional waters
              consumed alongside ramen, soba, or rice sets to maintain natural equilibrium.
            </p>
            <p className="text-[15px] text-on-surface-variant leading-relaxed">
              We brought this exact mastery to India: sourcing premium grade soluble dextrin,
              testing cold-clarity dissolution in high-grade facilities, and manufacturing proudly in
              Gujarat to serve modern urban professionals across India.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3.5 rounded-lg bg-surface-container-lowest shadow-sm">
                <p className="font-display text-lg font-semibold text-primary">Tokuho</p>
                <p className="text-[11px] text-on-surface-variant">Japanese functional heritage</p>
              </div>
              <div className="p-3.5 rounded-lg bg-surface-container-lowest shadow-sm">
                <p className="font-display text-lg font-semibold text-primary">Gujarat</p>
                <p className="text-[11px] text-on-surface-variant">Sterile bottling facility</p>
              </div>
              <div className="p-3.5 rounded-lg bg-surface-container-lowest shadow-sm">
                <p className="font-display text-lg font-semibold text-primary">FSSAI</p>
                <p className="text-[11px] text-on-surface-variant">Safety compliant standards</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md bg-surface-container-lowest p-6 rounded-xl shadow-md border border-surface-container-high/50 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-on-surface-variant">
                  Quality Manifest
                </span>
                <span className="text-[11px] font-semibold text-on-tertiary-container">
                  100% Vegan
                </span>
              </div>
              <div className="space-y-2.5 text-[13px]">
                <div className="flex justify-between py-1.5 border-b border-surface-container-low">
                  <span className="text-on-surface-variant">Solvent Purity</span>
                  <span className="font-semibold text-primary">Reverse Osmosis + UV</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-surface-container-low">
                  <span className="text-on-surface-variant">Fibre Source</span>
                  <span className="font-semibold text-primary">Non-GMO Corn Dextrin</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-surface-container-low">
                  <span className="text-on-surface-variant">Packaging Material</span>
                  <span className="font-semibold text-primary">100% Recyclable PET (500ml)</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-on-surface-variant">Sensory Residue</span>
                  <span className="font-semibold text-primary">Nil / Clear Crisp</span>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-surface-container-low flex items-center gap-2.5 text-on-surface-variant text-[11px] font-semibold">
                <Award className="w-4 h-4 text-secondary shrink-0" />
                <span>Batch Tested for Complete Microbial &amp; Heavy Metal Safety</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Pre-Launch Traction & Interactive City Rollout Selector */}
      <section className="w-full py-12 lg:py-16 bg-surface-container-lowest">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-6 text-center">
          <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-secondary">
            {copy.tractionKicker}
          </span>
          <h2 className="font-display text-2xl sm:text-[32px] font-semibold text-primary tracking-tight mt-1 text-balance max-w-2xl mx-auto">
            {copy.tractionTitle}
          </h2>

          <div className="mt-6 inline-flex flex-col sm:flex-row items-center gap-3 sm:gap-4 p-4 sm:px-6 bg-surface-container-low rounded-xl border border-surface-container-high/50">
            <span className="font-display text-2xl sm:text-3xl font-bold text-primary tracking-tight tabular-nums">
              {waitlistCount.toLocaleString('en-IN')}
            </span>
            <div className="h-6 w-px bg-outline-variant hidden sm:block" />
            <p className="text-[14px] text-on-surface-variant text-center sm:text-left">
              urban health enthusiasts already registered for Batch #01 priority dispatch.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 mt-6">
            {CITY_PILLS.map((c) => {
              const isSelected = selectedCityChip === c.name;
              return (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => {
                    handleCitySelect(c.name);
                    scrollToId('waitlist');
                  }}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-primary text-on-primary shadow-sm'
                      : c.active
                        ? 'bg-surface-container text-primary hover:bg-surface-container-high'
                        : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                  }`}
                >
                  {c.active ? (
                    <Check className="w-3.5 h-3.5 text-secondary-container" />
                  ) : (
                    <Clock className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {c.name} ({c.tag})
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Interactive Waitlist Form Section */}
      <section className="w-full py-12 lg:py-16 bg-surface scroll-mt-24" id="waitlist">
        <div className="max-w-[800px] mx-auto px-5 lg:px-6">
          <div className="bg-surface-container-lowest rounded-xl p-6 sm:p-8 lg:p-10 shadow-xl border border-surface-container-high/60 flex flex-col gap-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-secondary">
                  {copy.waitlistKicker}
                </span>
                <h2 className="font-display text-2xl sm:text-[32px] font-semibold text-primary mt-1">
                  {copy.waitlistTitle}
                </h2>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-tertiary-container/10 text-on-tertiary-container text-xs font-semibold shrink-0 self-start sm:self-auto">
                <Gift className="w-4 h-4" />
                <span>Early Access + Free 3-Day Trial Pack</span>
              </div>
            </div>

            <p className="text-[15px] text-on-surface-variant leading-relaxed">
              Sign up below to secure your early dispatch slot when our first production run rolls
              off the line. No spam, ever.
            </p>

            {submittedEntry ? (
              <div className="flex flex-col items-center justify-center text-center p-6 sm:p-8 rounded-xl bg-surface-container-low gap-3">
                <div className="w-12 h-12 rounded-full bg-tertiary-container/15 text-on-tertiary-container flex items-center justify-center">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-primary">
                  You are on the VIP allocation, {submittedEntry.name}!
                </h3>
                <p className="text-[15px] text-on-surface-variant max-w-md">
                  Your invitation for <strong>{submittedEntry.city}</strong> and complimentary 3-day
                  sample trial pass have been queued. We will ping your phone once delivery schedules
                  unlock.
                </p>
                <button
                  type="button"
                  onClick={handleResetWaitlist}
                  className="mt-2 px-4 py-2 rounded-lg bg-surface-container-lowest border border-surface-container-high text-xs font-semibold text-primary hover:bg-surface-container transition-colors cursor-pointer"
                >
                  Register another person
                </button>
              </div>
            ) : (
              <form className="flex flex-col gap-4" onSubmit={handleWaitlistSubmit} noValidate>
                {formError && (
                  <div
                    role="alert"
                    className="p-3 rounded-lg bg-error-container text-on-error-container text-[13px] font-medium"
                  >
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      className="text-[11px] font-semibold uppercase tracking-wider text-on-surface"
                      htmlFor="waitlist-name"
                    >
                      Full Name *
                    </label>
                    <input
                      id="waitlist-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Aarav Mehta"
                      required
                      className="w-full h-11 px-3.5 bg-surface-container-low border border-surface-container-high rounded-lg text-primary text-[15px] focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-secondary transition-all"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      className="text-[11px] font-semibold uppercase tracking-wider text-on-surface"
                      htmlFor="waitlist-email"
                    >
                      Email Address *
                    </label>
                    <input
                      id="waitlist-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="aarav@domain.com"
                      required
                      className="w-full h-11 px-3.5 bg-surface-container-low border border-surface-container-high rounded-lg text-primary text-[15px] focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-secondary transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      className="text-[11px] font-semibold uppercase tracking-wider text-on-surface"
                      htmlFor="waitlist-phone"
                    >
                      Mobile Number *
                    </label>
                    <div className="flex">
                      <span className="inline-flex items-center px-3.5 bg-surface-container border border-r-0 border-surface-container-high text-primary text-xs font-semibold rounded-l-lg tabular-nums">
                        +91
                      </span>
                      <input
                        id="waitlist-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="9876543210"
                        maxLength={10}
                        required
                        className="w-full h-11 px-3.5 bg-surface-container-low border border-surface-container-high rounded-r-lg text-primary text-[15px] focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-secondary transition-all tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      className="text-[11px] font-semibold uppercase tracking-wider text-on-surface"
                      htmlFor="waitlist-city"
                    >
                      Delivery City *
                    </label>
                    <select
                      id="waitlist-city"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      required
                      className="w-full h-11 px-3.5 bg-surface-container-low border border-surface-container-high rounded-lg text-primary text-[15px] focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-secondary transition-all cursor-pointer"
                    >
                      <option value="" disabled>
                        Select your city
                      </option>
                      <option value="Ahmedabad">Ahmedabad (Tier 1 Priority)</option>
                      <option value="Mumbai">Mumbai (Tier 1 Priority)</option>
                      <option value="Bengaluru">Bengaluru</option>
                      <option value="Delhi NCR">Delhi NCR</option>
                      <option value="Pune">Pune</option>
                      <option value="Hyderabad">Hyderabad</option>
                      <option value="Other">Other City</option>
                    </select>
                  </div>
                </div>

                <label className="flex items-start gap-2.5 pt-1 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="w-4 h-4 mt-0.5 rounded accent-primary cursor-pointer"
                  />
                  <span className="text-[13px] text-on-surface-variant leading-relaxed">
                    Notify me via WhatsApp / Email the instant pre-orders unlock with my free 3-day
                    sample allotment.
                  </span>
                </label>

                <button
                  type="submit"
                  className="w-full h-12 mt-1 bg-primary text-on-primary text-xs font-semibold uppercase tracking-[0.06em] rounded-lg hover:bg-primary-container transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Confirm Waitlist Reservation</span>
                  <ShieldCheck className="w-4 h-4" />
                </button>

                <p className="text-center text-[11px] text-on-surface-variant">
                  By joining, you agree to our respectful communication pledge. Unsubscribe with 1
                  click anytime.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 9. FAQ Accordion Section */}
      <section className="w-full py-12 lg:py-16 bg-surface-container-lowest scroll-mt-24" id="faq">
        <div className="max-w-[880px] mx-auto px-5 lg:px-6">
          <div className="text-center mb-8">
            <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-secondary">
              {copy.faqKicker}
            </span>
            <h2 className="font-display text-2xl sm:text-[32px] font-semibold text-primary mt-1">
              {copy.faqTitle}
            </h2>
            <p className="text-[15px] text-on-surface-variant mt-1.5">
              Pure facts, no marketing exaggerations or medical shortcuts.
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-surface rounded-xl border border-surface-container-high/50 shadow-xs overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="w-full p-4 sm:p-5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-secondary"
                  >
                    <span className="font-display text-base font-semibold text-primary">
                      {language === 'hi' ? item.questionHi : item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-secondary shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-4 sm:pb-5 text-on-surface-variant text-[15px] leading-relaxed">
                      {language === 'hi' ? item.answerHi : item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
