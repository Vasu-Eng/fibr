import { FormEvent, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Droplets,
  Filter,
  Flag,
  FlaskConical,
  Infinity as InfinityIcon,
  Lock,
  PlusCircle,
  Scale,
  ShieldCheck,
  Wheat,
} from 'lucide-react';
import { Language } from '../types';
import { GENERATED_IMAGES, MEAL_OPTIONS, UI_COPY } from '../data/content';
import { SafeImage } from './SafeImage';

interface AboutViewProps {
  language: Language;
  onWaitlistSuccess: () => void;
}

export function AboutView({ language, onWaitlistSuccess }: AboutViewProps) {
  const copy = UI_COPY[language];
  const [selectedMealId, setSelectedMealId] = useState(MEAL_OPTIONS[0].id);
  const [bannerEmail, setBannerEmail] = useState('');
  const [bannerStatus, setBannerStatus] = useState<'idle' | 'error' | 'success'>('idle');

  const selectedMeal =
    MEAL_OPTIONS.find((m) => m.id === selectedMealId) ?? MEAL_OPTIONS[0];
  const combinedFibre = (selectedMeal.fibre + 7.5).toFixed(1);

  const handleBannerSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = bannerEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setBannerStatus('error');
      return;
    }
    setBannerStatus('success');
    setBannerEmail('');
    onWaitlistSuccess();
  };

  return (
    <div className="flex flex-col w-full">
      {/* Minimalist Editorial Hero */}
      <section className="w-full max-w-[1280px] mx-auto px-5 lg:px-6 pt-10 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-secondary">
              {copy.aboutHeroKicker}
            </span>
            <h1 className="font-display text-[36px] sm:text-[48px] lg:text-[54px] font-bold text-primary tracking-[-0.03em] leading-[1.08] max-w-xl text-balance">
              {copy.aboutHeroTitle}
            </h1>
            <p className="text-[17px] leading-relaxed text-on-surface-variant max-w-xl">
              FIBR was born from a simple realization: Indian urban diets are delicious and rich,
              but severely deficient in dietary fibre. We wanted to fix that without pills, powders,
              or gritty shakes.
            </p>

            {/* Metric Anchors */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-3 max-w-lg">
              <div className="bg-surface-container-lowest p-4 rounded-xl border border-surface-container-high/50 shadow-sm">
                <span className="block font-display text-2xl sm:text-3xl text-primary font-bold tabular-nums">
                  12g
                </span>
                <span className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider">
                  Avg. Urban Deficit
                </span>
              </div>
              <div className="bg-surface-container-lowest p-4 rounded-xl border border-surface-container-high/50 shadow-sm">
                <span className="block font-display text-2xl sm:text-3xl text-primary font-bold tabular-nums">
                  7.5g
                </span>
                <span className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider">
                  Per FIBR Bottle
                </span>
              </div>
              <div className="bg-surface-container-lowest p-4 rounded-xl border border-surface-container-high/50 shadow-sm">
                <span className="block font-display text-2xl sm:text-3xl text-secondary font-bold tabular-nums">
                  100%
                </span>
                <span className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider">
                  Crystal Clear Water
                </span>
              </div>
            </div>
          </div>

          {/* Hero Lifestyle Visual */}
          <div className="lg:col-span-5 relative">
            <div className="relative bg-surface-container-lowest p-2.5 rounded-xl shadow-[0_8px_30px_rgba(11,37,69,0.06)] border border-surface-container-high/50 overflow-hidden">
              <div className="w-full h-[380px] sm:h-[440px] rounded-lg overflow-hidden bg-surface-container-low">
                <SafeImage
                  src={GENERATED_IMAGES.aboutLifestyle}
                  alt="Modern Indian lunch thali meal on a warm light oak dining table beside a sunlit window with FIBR bottle"
                  fallbackTitle="FIBR Midday Meal Pairing"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute bottom-5 left-5 right-5 bg-surface-container-lowest/95 backdrop-blur-md p-4 rounded-lg shadow-sm flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-on-surface-variant">
                    Everyday Precision Hydration
                  </span>
                  <p className="font-display text-base text-primary font-semibold">
                    Effortless with warm midday meals.
                  </p>
                </div>
                <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-primary shrink-0">
                  <Droplets className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Story & Tokyo Inspiration */}
      <section className="w-full bg-surface-container-lowest py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-[420px]">
                <div className="aspect-[4/5] bg-surface-container rounded-xl overflow-hidden shadow-md">
                  <SafeImage
                    src={GENERATED_IMAGES.founderPortrait}
                    alt="Editorial portrait of the founder of FIBR in a minimalist architectural laboratory studio"
                    fallbackTitle="FIBR Founder & Formulation Studio"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mt-4 lg:mt-0 lg:absolute lg:-bottom-4 lg:-left-4 bg-surface-container-high/95 backdrop-blur-md p-4 rounded-xl max-w-[300px] shadow-sm border border-surface-container-high">
                  <p className="text-[13px] text-on-surface italic leading-relaxed">
                    &ldquo;Tokyo showed me that wellness doesn&apos;t need to be punishing. It just
                    needs to dissolve seamlessly into everyday life.&rdquo;
                  </p>
                  <div className="mt-1.5 text-[10px] text-primary font-bold uppercase tracking-wider">
                    — Founder &amp; Food Innovator
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-4 lg:pl-4">
              <div className="inline-flex items-center gap-1.5 text-secondary text-xs font-semibold uppercase tracking-wider">
                <BookOpen className="w-4 h-4" />
                <span>The Tokyo Revelation</span>
              </div>
              <h2 className="font-display text-2xl sm:text-[32px] text-primary tracking-tight font-bold leading-tight text-balance">
                From Roppongi Convenience Stores to Modern Indian Kitchens.
              </h2>
              <div className="space-y-4 text-on-surface-variant text-[15px] leading-relaxed">
                <p>
                  During a three-month research stint in Tokyo, our founder encountered something
                  quietly revolutionary: everyday functional bottled waters lined up in corner
                  convenience stores. Clear, crisp, completely sugar-free waters infused with
                  invisible prebiotic resistant dextrins — drunk effortlessly with ramen, bento
                  boxes, and grilled skewers.
                </p>
                <p>
                  Returning to Bengaluru, the dietary juxtaposition was stark. Indian cuisine is an
                  aromatic celebration of legumes, spices, and grains, yet modern urban lifestyle
                  shifts — polished white rices, refined flours, and quick delivery meals — leave
                  over 80% of urban Indians missing their daily 30g dietary fibre requirement by
                  nearly half.
                </p>
                <p>
                  The existing solutions felt archaic: chalky psyllium husks that congeal within
                  minutes, cloying synthetic gummy supplements, or heavy shakes that disrupt your
                  palate.
                </p>
                <p className="text-primary font-semibold">
                  We partnered with leading food technologists in Pune and fermentation scientists to
                  formulate FIBR: pure spring-profile water carrying 7.5g of soluble resistant
                  dextrin. No viscosity. No aftertaste. Zero sugar. Just drink water with your
                  lunch.
                </p>
              </div>

              <div className="pt-2 grid grid-cols-3 gap-3">
                <div className="p-3 bg-surface-container-low rounded-lg">
                  <span className="text-[10px] font-semibold uppercase text-on-surface-variant block">
                    Viscosity
                  </span>
                  <span className="font-display text-base text-primary font-semibold">
                    Water-Thin
                  </span>
                </div>
                <div className="p-3 bg-surface-container-low rounded-lg">
                  <span className="text-[10px] font-semibold uppercase text-on-surface-variant block">
                    Glycemic Spike
                  </span>
                  <span className="font-display text-base text-primary font-semibold">
                    Zero Impact
                  </span>
                </div>
                <div className="p-3 bg-surface-container-low rounded-lg">
                  <span className="text-[10px] font-semibold uppercase text-on-surface-variant block">
                    Sensory Profile
                  </span>
                  <span className="font-display text-base text-primary font-semibold">
                    Neutral &amp; Pure
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement Banner */}
      <section className="w-full bg-primary-container text-on-primary py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-6 text-center flex flex-col items-center">
          <span className="text-xs uppercase tracking-[0.12em] text-on-primary-container font-semibold mb-2">
            Our Mission
          </span>
          <h2 className="font-display text-3xl sm:text-[44px] lg:text-[52px] font-bold tracking-tight max-w-3xl leading-tight text-balance">
            &ldquo;Make healthy daily habits effortless.&rdquo;
          </h2>
          <p className="text-[16px] lg:text-[18px] text-primary-fixed-dim max-w-2xl mt-4 leading-relaxed">
            We do not ask you to alter your beloved food traditions, count restrictive calories, or
            endure unpalatable health rituals. We upgrade the one thing you already reach for: your
            water bottle.
          </p>
        </div>
      </section>

      {/* Brand Values: 3 Clean Cards */}
      <section className="w-full max-w-[1280px] mx-auto px-5 lg:px-6 py-12 lg:py-16">
        <div className="flex flex-col items-center text-center mb-10">
          <span className="text-xs uppercase tracking-[0.08em] text-secondary font-semibold">
            Guiding Tenets
          </span>
          <h2 className="font-display text-2xl sm:text-[32px] text-primary font-bold mt-1">
            Built on Uncompromising Principles.
          </h2>
          <p className="text-[15px] text-on-surface-variant max-w-lg mt-1.5">
            How we design, formulate, and deliver functional purity to your desk and dining table.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-surface-container-lowest p-6 rounded-xl border border-surface-container-high/50 shadow-sm flex flex-col justify-between">
            <div className="flex flex-col gap-3">
              <div className="w-11 h-11 rounded-lg bg-surface-container flex items-center justify-center text-primary">
                <InfinityIcon className="w-5 h-5" />
              </div>
              <span className="text-[10px] text-secondary font-bold uppercase tracking-wider">
                01. Principle
              </span>
              <h3 className="font-display text-xl text-primary font-bold">Radical Simplicity</h3>
              <p className="text-[15px] text-on-surface-variant leading-relaxed">
                No complicated morning regimes, no mixing shakers, and no thick sediments settling at
                the bottom of your tumbler. Just open the cap and drink crisp, refreshing water with
                lunch.
              </p>
            </div>
            <div className="pt-4 mt-5 border-t border-surface-container-high/40 flex items-center gap-2 text-primary text-xs font-semibold">
              <CheckCircle2 className="w-4 h-4 text-on-tertiary-container" />
              <span>Zero preparation time required</span>
            </div>
          </div>

          <div className="bg-surface-container-lowest p-6 rounded-xl border border-surface-container-high/50 shadow-sm flex flex-col justify-between">
            <div className="flex flex-col gap-3">
              <div className="w-11 h-11 rounded-lg bg-surface-container flex items-center justify-center text-primary">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="text-[10px] text-secondary font-bold uppercase tracking-wider">
                02. Principle
              </span>
              <h3 className="font-display text-xl text-primary font-bold">Honest Formulation</h3>
              <p className="text-[15px] text-on-surface-variant leading-relaxed">
                No hidden sucralose, no deceptive &ldquo;fruit essence&rdquo; masks, and strictly no
                pseudo-scientific weight-loss claims. Only certified prebiotic soluble fibre your gut
                flora genuinely feeds on.
              </p>
            </div>
            <div className="pt-4 mt-5 border-t border-surface-container-high/40 flex items-center gap-2 text-primary text-xs font-semibold">
              <CheckCircle2 className="w-4 h-4 text-on-tertiary-container" />
              <span>Transparent 2-ingredient label</span>
            </div>
          </div>

          <div className="bg-surface-container-lowest p-6 rounded-xl border border-surface-container-high/50 shadow-sm flex flex-col justify-between">
            <div className="flex flex-col gap-3">
              <div className="w-11 h-11 rounded-lg bg-surface-container flex items-center justify-center text-primary">
                <Flag className="w-5 h-5" />
              </div>
              <span className="text-[10px] text-secondary font-bold uppercase tracking-wider">
                03. Principle
              </span>
              <h3 className="font-display text-xl text-primary font-bold">Made in India</h3>
              <p className="text-[15px] text-on-surface-variant leading-relaxed">
                Proudly formulated and bottled within state-of-the-art sterile facilities in India.
                Tailored directly for the carbohydrate-dense macro profiles of modern subcontinental
                urban life.
              </p>
            </div>
            <div className="pt-4 mt-5 border-t border-surface-container-high/40 flex items-center gap-2 text-primary text-xs font-semibold">
              <CheckCircle2 className="w-4 h-4 text-on-tertiary-container" />
              <span>FSSAI &amp; ISO 22000 certified plants</span>
            </div>
          </div>
        </div>
      </section>

      {/* Sourcing & Quality Architecture */}
      <section className="w-full bg-surface-container-low py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs uppercase tracking-wider text-secondary font-semibold">
                Laboratory Rigour
              </span>
              <h2 className="font-display text-2xl sm:text-[32px] text-primary font-bold mt-1">
                Sourcing &amp; Quality Architecture
              </h2>
            </div>
            <p className="text-[15px] text-on-surface-variant max-w-md">
              Every batch undergoes rigorous 4-tier chromatography verification to guarantee molecular
              clarity and microbiome bioavailability.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-surface-container-lowest p-5 rounded-xl border border-surface-container-high/40 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold text-secondary uppercase tracking-wider">
                    01. Purification
                  </span>
                  <Filter className="w-4 h-4 text-secondary" />
                </div>
                <h3 className="font-display text-base text-primary font-semibold">
                  7-Stage Water Purification
                </h3>
                <p className="text-[13px] text-on-surface-variant mt-1.5 leading-relaxed">
                  Sub-micron filtration, activated carbon adsorption, dual reverse osmosis, and UV-C
                  sterilization calibrated to neutral pH 7.2.
                </p>
              </div>
              <div className="mt-4 pt-2.5 border-t border-surface-container text-[11px] font-semibold text-outline tabular-nums">
                TDS: &lt; 40 ppm
              </div>
            </div>

            <div className="bg-surface-container-lowest p-5 rounded-xl border border-surface-container-high/40 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold text-secondary uppercase tracking-wider">
                    02. Extraction
                  </span>
                  <Wheat className="w-4 h-4 text-secondary" />
                </div>
                <h3 className="font-display text-base text-primary font-semibold">
                  Non-GMO Corn Dextrin
                </h3>
                <p className="text-[13px] text-on-surface-variant mt-1.5 leading-relaxed">
                  Enzymatically hydrolyzed, pure water-soluble resistant starch derived strictly from
                  certified non-genetically-modified harvests.
                </p>
              </div>
              <div className="mt-4 pt-2.5 border-t border-surface-container text-[11px] font-semibold text-outline tabular-nums">
                Purity: &gt; 94.2% Dry Matter
              </div>
            </div>

            <div className="bg-surface-container-lowest p-5 rounded-xl border border-surface-container-high/40 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold text-secondary uppercase tracking-wider">
                    03. Regulatory
                  </span>
                  <Scale className="w-4 h-4 text-secondary" />
                </div>
                <h3 className="font-display text-base text-primary font-semibold">
                  FSSAI Compliance
                </h3>
                <p className="text-[13px] text-on-surface-variant mt-1.5 leading-relaxed">
                  Formulated in accordance with statutory FSSAI Proprietary Food categories with full
                  nutritional traceability documentation.
                </p>
              </div>
              <div className="mt-4 pt-2.5 border-t border-surface-container text-[11px] font-semibold text-outline tabular-nums">
                Lic. No. 10020011000842
              </div>
            </div>

            <div className="bg-surface-container-lowest p-5 rounded-xl border border-surface-container-high/40 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold text-secondary uppercase tracking-wider">
                    04. Verification
                  </span>
                  <FlaskConical className="w-4 h-4 text-secondary" />
                </div>
                <h3 className="font-display text-base text-primary font-semibold">
                  Batch Lab Reports
                </h3>
                <p className="text-[13px] text-on-surface-variant mt-1.5 leading-relaxed">
                  Every production lot is tested by NABL-accredited labs for zero heavy metals, zero
                  microbial contaminants, and exact fibre potency.
                </p>
              </div>
              <div className="mt-4 pt-2.5 border-t border-surface-container text-[11px] font-semibold text-outline">
                QR Verified on Every Cap
              </div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4 items-center bg-surface-container-lowest p-5 rounded-xl border border-surface-container-high/40">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-surface-container-low flex items-center justify-center shrink-0">
                <FlaskConical className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <span className="font-display text-base text-primary font-semibold block">
                  Independent Third-Party Verification
                </span>
                <p className="text-[13px] text-on-surface-variant">
                  We make our complete Certificate of Analysis (CoA) public for each batch code.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-start md:justify-end gap-4 text-[12px] font-semibold text-on-tertiary-container tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Lead &amp; Arsenic &lt; 0.001ppm
              </span>
              <span aria-hidden="true" className="text-outline-variant">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Yeast/Mold: Absent
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Meal Fibre Calculator */}
      <section className="w-full max-w-[1280px] mx-auto px-5 lg:px-6 py-12 lg:py-16">
        <div className="bg-surface-container-lowest rounded-xl p-6 sm:p-8 lg:p-10 shadow-[0_4px_30px_rgba(11,37,69,0.05)] border border-surface-container-high/50 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-3">
            <span className="text-xs text-secondary uppercase font-semibold tracking-wider">
              The Science of Your Meal
            </span>
            <h2 className="font-display text-2xl sm:text-[32px] text-primary font-bold leading-tight text-balance">
              Why drinking fibre with food works better.
            </h2>
            <p className="text-[15px] text-on-surface-variant leading-relaxed">
              Consuming water-soluble resistant dextrin in solution during meals slows gastric
              emptying. This dampens the sudden glucose spike typically induced by refined white
              rice, parathas, and naan, preventing the notorious afternoon slump.
            </p>

            <div className="pt-2">
              <div className="text-[11px] uppercase tracking-wider text-on-surface-variant font-semibold mb-2">
                Select your regular lunch:
              </div>
              <div className="flex flex-wrap gap-2">
                {MEAL_OPTIONS.map((meal) => {
                  const isActive = meal.id === selectedMeal.id;
                  return (
                    <button
                      key={meal.id}
                      type="button"
                      onClick={() => setSelectedMealId(meal.id)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-primary text-on-primary shadow-sm'
                          : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                      }`}
                    >
                      {language === 'hi' ? meal.labelHi : meal.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-surface-container-low p-5 sm:p-6 rounded-xl flex flex-col gap-4">
            <div className="flex justify-between items-center pb-2.5 border-b border-surface-container-high">
              <span className="text-[11px] font-semibold uppercase text-on-surface-variant">
                Carb Density
              </span>
              <span className="font-display text-base font-bold text-primary tabular-nums">
                {selectedMeal.carbs}
              </span>
            </div>
            <div className="flex justify-between items-center pb-2.5 border-b border-surface-container-high">
              <span className="text-[11px] font-semibold uppercase text-on-surface-variant">
                Natural Food Fibre
              </span>
              <span className="font-display text-base font-bold text-error tabular-nums">
                {selectedMeal.fibre}g ({selectedMeal.deficit})
              </span>
            </div>
            <div className="flex justify-between items-center pb-2.5 border-b border-surface-container-high">
              <span className="text-[11px] font-semibold uppercase text-on-surface-variant">
                Post-Meal Glycemic Curve
              </span>
              <span className="font-display text-base font-bold text-on-surface">
                {selectedMeal.spike}
              </span>
            </div>
            <div className="p-3.5 bg-surface-container-lowest rounded-lg flex flex-wrap items-center justify-between gap-2 shadow-xs">
              <div className="flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-secondary shrink-0" />
                <span className="text-xs font-bold text-primary">+ 1 Bottle FIBR</span>
              </div>
              <span className="text-xs font-bold text-on-tertiary-container bg-surface-container px-2.5 py-1 rounded tabular-nums">
                {combinedFibre}g Total Fibre · {selectedMeal.outcomeNote}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="w-full max-w-[1280px] mx-auto px-5 lg:px-6 pb-12 lg:pb-16">
        <div className="relative bg-gradient-to-br from-primary via-primary-container to-primary text-on-primary rounded-xl p-6 sm:p-8 lg:p-12 overflow-hidden shadow-xl">
          <div className="relative z-10 max-w-2xl flex flex-col gap-4">
            <span className="text-secondary-fixed text-xs font-semibold uppercase tracking-[0.08em]">
              Priority Allocation Batch 01
            </span>
            <h2 className="font-display text-3xl sm:text-[42px] font-bold tracking-tight text-on-primary leading-tight text-balance">
              Experience FIBR first. Join our launch community.
            </h2>
            <p className="text-[16px] lg:text-[17px] text-primary-fixed-dim leading-relaxed">
              We are launching initial batch deliveries across Ahmedabad, Mumbai, Bengaluru, and
              Delhi NCR. Reserve your spot to receive an exclusive trial box and direct tasting
              notes from our formulation lab.
            </p>

            {bannerStatus === 'success' ? (
              <div className="p-4 rounded-lg bg-surface-container-lowest/10 border border-secondary-container/40 text-on-primary text-sm font-medium flex items-center gap-2.5 max-w-md">
                <CheckCircle2 className="w-5 h-5 text-tertiary-fixed shrink-0" />
                <span>You&apos;re queued for Batch 01! Check your inbox for tasting pack details.</span>
              </div>
            ) : (
              <form
                onSubmit={handleBannerSubmit}
                className="pt-1 flex flex-col sm:flex-row gap-3 max-w-md"
                noValidate
              >
                <input
                  type="email"
                  value={bannerEmail}
                  onChange={(e) => {
                    setBannerEmail(e.target.value);
                    if (bannerStatus === 'error') setBannerStatus('idle');
                  }}
                  placeholder="Enter your email address"
                  aria-label="Email address for waitlist"
                  className="flex-1 h-11 px-4 rounded-lg bg-surface-container-lowest text-primary placeholder:text-on-surface-variant text-[15px] focus:outline-none focus:ring-2 focus:ring-secondary-container"
                />
                <button
                  type="submit"
                  className="h-11 bg-secondary text-on-secondary text-xs font-semibold uppercase tracking-wider px-6 rounded-lg hover:bg-secondary-container hover:text-on-secondary-container transition-colors shrink-0 shadow-md cursor-pointer"
                >
                  Join Waitlist
                </button>
              </form>
            )}
            {bannerStatus === 'error' && (
              <p className="text-xs text-error-container font-medium">
                Please enter a valid email address.
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3 text-primary-fixed-dim text-[13px] pt-1">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-tertiary-fixed" /> No spam ever
              </span>
              <span aria-hidden="true">·</span>
              <span>Early batch access</span>
              <span aria-hidden="true">·</span>
              <span>Free doorstep tasting pack</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
