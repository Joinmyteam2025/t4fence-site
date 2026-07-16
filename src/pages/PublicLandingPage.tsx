import { useState, useRef } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Phone, Mail, MapPin, Fence, PaintBucket, Wrench, ChevronRight, CheckCircle2, Star, Shield, Clock } from "lucide-react";

export function PublicLandingPage() {
  const submitLead = useMutation(api.leads.submit);
  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    address: "",
    serviceType: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.firstName || !formState.lastName || !formState.phone || !formState.email || !formState.address) return;
    setSubmitting(true);
    try {
      await submitLead({
        firstName: formState.firstName,
        lastName: formState.lastName,
        phone: formState.phone,
        email: formState.email,
        address: formState.address || undefined,
        serviceType: formState.serviceType || undefined,
        message: formState.message || undefined,
      });
      setSubmitted(true);
    } catch {
      alert("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* ── HEADER ── */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 py-4">
          <a href="/" className="flex items-center gap-3">
            <img src="/t4-logo.png" alt="T4 Fence Co." className="h-14 sm:h-16 md:h-18 w-auto" />
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#1B2A5B]">
            <a href="#services" className="hover:text-[#2d4494] transition-colors">Services</a>
            <a href="#about" className="hover:text-[#2d4494] transition-colors">About</a>
            <a href="#contact" className="hover:text-[#2d4494] transition-colors">Contact</a>
          </nav>
          <button
            onClick={scrollToForm}
            className="bg-[#1B2A5B] text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#253672] transition-colors shadow-md hover:shadow-lg"
          >
            Get a Free Quote
          </button>
        </div>
      </header>

      {/* ── HERO ── */}
      <section className="relative overflow-hidden text-white min-h-[600px] md:min-h-[700px] flex items-center">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="/hero-fence.webp"
            alt="Beautiful cedar fence installation in the Treasure Valley"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1B2A5B]/90 via-[#1B2A5B]/75 to-[#1B2A5B]/40" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 md:py-28 w-full">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-xs font-medium tracking-wide mb-6 border border-white/10">
              <MapPin className="size-3.5" />
              NOW SERVING THE TREASURE VALLEY
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.08] tracking-tight mb-6">
              Treasure Valley
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-200 to-white">
                Fence Professionals
              </span>
            </h1>
            <p className="text-lg md:text-xl text-blue-100/90 max-w-xl leading-relaxed mb-8">
              Expert fence installation, refinishing, and repair for residential and commercial
              properties across the Treasure Valley. <em className="not-italic font-semibold text-white">Your fence, to a T.</em>
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={scrollToForm}
                className="inline-flex items-center justify-center gap-2 bg-white text-[#1B2A5B] px-8 py-4 rounded-xl text-base font-bold hover:bg-blue-50 transition-colors shadow-lg hover:shadow-xl"
              >
                Request a Free Estimate
                <ChevronRight className="size-4" />
              </button>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white px-8 py-4 rounded-xl text-base font-semibold hover:bg-white/10 transition-colors backdrop-blur-sm"
              >
                Our Services
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-10 text-sm text-blue-100/80">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="size-4 text-green-400" /> Licensed &amp; Insured</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="size-4 text-green-400" /> Free Estimates</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="size-4 text-green-400" /> Residential &amp; Commercial</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <p className="text-sm font-bold tracking-[0.2em] uppercase text-[#1B2A5B]/60 mb-3">What We Do</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1B2A5B] tracking-tight">
              Professional Fence Services
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto mt-4 text-lg">
              From new installations to restoring and repairing existing fences, T4 Fence delivers
              expert craftsmanship across the Treasure Valley.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {/* Install */}
            <div className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:border-[#1B2A5B]/20 transition-all duration-300">
              <div className="relative h-56 overflow-hidden">
                <img
                  src="/service-install.webp"
                  alt="New white vinyl picket fence installation"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                <div className="absolute bottom-4 left-4 inline-flex size-12 items-center justify-center rounded-xl bg-white/90 backdrop-blur-sm">
                  <Fence className="size-6 text-[#1B2A5B]" />
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold text-[#1B2A5B] mb-3">Install</h3>
                <p className="text-gray-500 leading-relaxed">
                  New fence installations tailored to your property. Wood, vinyl, chain-link,
                  ornamental iron — we build it right the first time, built to last in Idaho's climate.
                </p>
                <ul className="mt-5 space-y-2 text-sm text-gray-500">
                  <li className="flex items-center gap-2"><CheckCircle2 className="size-4 text-[#1B2A5B]/60 shrink-0" /> Privacy &amp; picket fences</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="size-4 text-[#1B2A5B]/60 shrink-0" /> Commercial perimeter fencing</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="size-4 text-[#1B2A5B]/60 shrink-0" /> Custom gates &amp; entryways</li>
                </ul>
              </div>
            </div>

            {/* Refinish */}
            <div className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:border-[#1B2A5B]/20 transition-all duration-300">
              <div className="relative h-56 overflow-hidden">
                <img
                  src="/service-refinish.webp"
                  alt="Before and after fence refinishing"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                <div className="absolute bottom-4 left-4 inline-flex size-12 items-center justify-center rounded-xl bg-white/90 backdrop-blur-sm">
                  <PaintBucket className="size-6 text-[#1B2A5B]" />
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold text-[#1B2A5B] mb-3">Refinish</h3>
                <p className="text-gray-500 leading-relaxed">
                  Restore your fence to its original beauty. Staining, painting, sealing,
                  and power washing — we revive weathered fences and protect them for years to come.
                </p>
                <ul className="mt-5 space-y-2 text-sm text-gray-500">
                  <li className="flex items-center gap-2"><CheckCircle2 className="size-4 text-[#1B2A5B]/60 shrink-0" /> Staining &amp; sealing</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="size-4 text-[#1B2A5B]/60 shrink-0" /> Power washing &amp; prep</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="size-4 text-[#1B2A5B]/60 shrink-0" /> Weather protection coating</li>
                </ul>
              </div>
            </div>

            {/* Repair */}
            <div className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:border-[#1B2A5B]/20 transition-all duration-300">
              <div className="relative h-56 overflow-hidden">
                <img
                  src="/service-repair.webp"
                  alt="Quality fence repair work"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                <div className="absolute bottom-4 left-4 inline-flex size-12 items-center justify-center rounded-xl bg-white/90 backdrop-blur-sm">
                  <Wrench className="size-6 text-[#1B2A5B]" />
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold text-[#1B2A5B] mb-3">Repair</h3>
                <p className="text-gray-500 leading-relaxed">
                  Damaged boards, leaning posts, broken gates — we fix it all. Fast, reliable fence
                  repairs that keep your property secure and looking great.
                </p>
                <ul className="mt-5 space-y-2 text-sm text-gray-500">
                  <li className="flex items-center gap-2"><CheckCircle2 className="size-4 text-[#1B2A5B]/60 shrink-0" /> Storm &amp; wind damage</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="size-4 text-[#1B2A5B]/60 shrink-0" /> Post &amp; board replacement</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="size-4 text-[#1B2A5B]/60 shrink-0" /> Gate hardware &amp; alignment</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY T4 FENCE ── */}
      <section id="about" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <p className="text-sm font-bold tracking-[0.2em] uppercase text-[#1B2A5B]/60 mb-3">Why Choose Us</p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1B2A5B] tracking-tight mb-6">
                Built for Idaho.<br />Built to Last.
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                T4 Fence is a locally owned and operated fence company based in the Treasure Valley.
                We understand the unique demands of Idaho's climate — from hot summers to heavy
                snowfall — and build fences that stand the test of time.
              </p>
              <div className="space-y-5">
                <div className="flex gap-4">
                  <div className="shrink-0 size-11 rounded-lg bg-[#1B2A5B]/10 flex items-center justify-center">
                    <Star className="size-5 text-[#1B2A5B]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1B2A5B] mb-1">Quality Materials</h4>
                    <p className="text-sm text-gray-500">We source premium lumber, vinyl, and metal built to withstand Idaho&apos;s four-season climate.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="shrink-0 size-11 rounded-lg bg-[#1B2A5B]/10 flex items-center justify-center">
                    <Shield className="size-5 text-[#1B2A5B]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1B2A5B] mb-1">Licensed &amp; Insured</h4>
                    <p className="text-sm text-gray-500">Fully licensed and insured for your peace of mind on every residential and commercial project.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="shrink-0 size-11 rounded-lg bg-[#1B2A5B]/10 flex items-center justify-center">
                    <Clock className="size-5 text-[#1B2A5B]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1B2A5B] mb-1">On-Time, On-Budget</h4>
                    <p className="text-sm text-gray-500">We show up when we say we will and deliver the project at the price we quoted. No surprises.</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Right side — Treasure Valley service area */}
            <div className="relative">
              <div className="bg-gradient-to-br from-[#1B2A5B] to-[#0f1c3d] rounded-3xl p-8 md:p-12 text-white shadow-2xl">
                <div className="space-y-8">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-4">
                      <MapPin className="size-5 text-blue-300" />
                      <span className="text-blue-200 font-medium text-sm tracking-wide uppercase">Proudly Serving</span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold mb-2">The Treasure Valley</h3>
                    <p className="text-blue-200/70 text-sm">Your local fence professionals</p>
                  </div>

                  <div className="grid grid-cols-2 gap-x-8 gap-y-3 max-w-xs mx-auto">
                    {["Boise", "Meridian", "Nampa", "Caldwell", "Eagle", "Kuna", "Middleton", "Star"].map((city) => (
                      <div key={city} className="flex items-center gap-2">
                        <div className="size-1.5 rounded-full bg-blue-400 shrink-0" />
                        <span className="text-sm font-medium">{city}{city === "Nampa" ? " (HQ)" : ""}</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-white/10 pt-6 space-y-3">
                    <div className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="size-4 text-green-400 shrink-0" />
                      <span className="text-blue-100">Residential fence installation &amp; repair</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="size-4 text-green-400 shrink-0" />
                      <span className="text-blue-100">Commercial perimeter &amp; security fencing</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="size-4 text-green-400 shrink-0" />
                      <span className="text-blue-100">Free on-site estimates across the valley</span>
                    </div>
                  </div>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 size-24 bg-[#1B2A5B]/10 rounded-2xl -z-10 rotate-6" />
              <div className="absolute -bottom-4 -left-4 size-20 bg-[#1B2A5B]/5 rounded-2xl -z-10 -rotate-3" />
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT / FORM ── */}
      <section id="contact" ref={formRef} className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left — CTA text */}
            <div className="flex flex-col justify-center">
              <p className="text-sm font-bold tracking-[0.2em] uppercase text-[#1B2A5B]/60 mb-3">Get Started</p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1B2A5B] tracking-tight mb-6">
                Ready for a<br />New Fence?
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                Tell us about your project and we'll get back to you with a free, no-obligation
                estimate. Whether it's a brand new installation, a refinish, or a quick repair —
                we're here to help.
              </p>
              <div className="space-y-4">
                <a href="tel:2084129619" className="flex items-center gap-3 text-gray-600 hover:text-[#1B2A5B] transition-colors">
                  <div className="shrink-0 size-10 rounded-lg bg-[#1B2A5B]/10 flex items-center justify-center">
                    <Phone className="size-4 text-[#1B2A5B]" />
                  </div>
                  <span className="font-medium">(208) 412-9619</span>
                </a>
                <a href="mailto:t4fence@gmail.com" className="flex items-center gap-3 text-gray-600 hover:text-[#1B2A5B] transition-colors">
                  <div className="shrink-0 size-10 rounded-lg bg-[#1B2A5B]/10 flex items-center justify-center">
                    <Mail className="size-4 text-[#1B2A5B]" />
                  </div>
                  <span className="font-medium">t4fence@gmail.com</span>
                </a>
                <div className="flex items-center gap-3 text-gray-600">
                  <div className="shrink-0 size-10 rounded-lg bg-[#1B2A5B]/10 flex items-center justify-center">
                    <MapPin className="size-4 text-[#1B2A5B]" />
                  </div>
                  <span className="font-medium">Nampa, ID &bull; Serving the Treasure Valley</span>
                </div>
              </div>
            </div>

            {/* Right — Form */}
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 md:p-10">
              {submitted ? (
                <div className="flex flex-col items-center justify-center text-center py-12">
                  <div className="size-16 rounded-full bg-green-100 flex items-center justify-center mb-5">
                    <CheckCircle2 className="size-8 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#1B2A5B] mb-2">Thank You!</h3>
                  <p className="text-gray-500 max-w-sm">
                    We've received your information and will be in touch shortly with your free estimate.
                  </p>
                </div>
              ) : (
                <>
                  <h3 className="text-xl font-bold text-[#1B2A5B] mb-1">Request a Free Estimate</h3>
                  <p className="text-gray-400 text-sm mb-6">Fill out the form below and we'll get back to you quickly.</p>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">First Name *</label>
                        <input
                          type="text"
                          required
                          value={formState.firstName}
                          onChange={(e) => setFormState((s) => ({ ...s, firstName: e.target.value }))}
                          className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#1B2A5B]/40 focus:border-[#1B2A5B] transition-colors bg-gray-100 placeholder:text-gray-400"
                          placeholder="John"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Last Name *</label>
                        <input
                          type="text"
                          required
                          value={formState.lastName}
                          onChange={(e) => setFormState((s) => ({ ...s, lastName: e.target.value }))}
                          className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#1B2A5B]/40 focus:border-[#1B2A5B] transition-colors bg-gray-100 placeholder:text-gray-400"
                          placeholder="Doe"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={formState.phone}
                        onChange={(e) => setFormState((s) => ({ ...s, phone: e.target.value }))}
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#1B2A5B]/40 focus:border-[#1B2A5B] transition-colors bg-gray-100 placeholder:text-gray-400"
                        placeholder="(208) 555-0123"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#1B2A5B]/40 focus:border-[#1B2A5B] transition-colors bg-gray-100 placeholder:text-gray-400"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Service Type</label>
                      <select
                        value={formState.serviceType}
                        onChange={(e) => setFormState((s) => ({ ...s, serviceType: e.target.value }))}
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#1B2A5B]/40 focus:border-[#1B2A5B] transition-colors bg-gray-100 placeholder:text-gray-400"
                      >
                        <option value="">Select a service...</option>
                        <option value="Fence Install">Fence Install</option>
                        <option value="Fence Refinish">Fence Refinish</option>
                        <option value="Fence Repair">Fence Repair</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Project Address *</label>
                      <input
                        type="text"
                        required
                        value={formState.address}
                        onChange={(e) => setFormState((s) => ({ ...s, address: e.target.value }))}
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#1B2A5B]/40 focus:border-[#1B2A5B] transition-colors bg-gray-100 placeholder:text-gray-400"
                        placeholder="123 Main St, Nampa, ID 83651"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Tell Us About Your Project</label>
                      <textarea
                        value={formState.message}
                        onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                        rows={3}
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#1B2A5B]/40 focus:border-[#1B2A5B] transition-colors bg-gray-100 placeholder:text-gray-400 resize-none"
                        placeholder="What type of fence? Any details help..."
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full bg-[#1B2A5B] text-white py-3.5 rounded-lg text-sm font-bold hover:bg-[#253672] transition-colors shadow-md hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {submitting ? "Submitting..." : "Get My Free Estimate"}
                    </button>
                    <p className="text-xs text-gray-400 text-center">
                      No spam. We'll only use your info to contact you about your project.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#1B2A5B] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <img src="/t4-logo-white.png" alt="T4 Fence Co." className="h-12 w-auto" />
              <div className="h-8 w-px bg-white/20" />
              <div className="text-sm text-blue-200/70">
                <div className="font-medium text-white">T4 Fence Co.</div>
                <div className="italic">Your fence, to a T.</div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4 text-sm text-blue-200/70">
              <a href="tel:2084129619" className="hover:text-white transition-colors">(208) 412-9619</a>
              <span className="hidden sm:inline text-white/30">&bull;</span>
              <a href="mailto:t4fence@gmail.com" className="hover:text-white transition-colors">t4fence@gmail.com</a>
              <span className="hidden sm:inline text-white/30">&bull;</span>
              <span>Nampa, ID &bull; Treasure Valley</span>
            </div>
          </div>
          <div className="border-t border-white/10 mt-8 pt-8 text-center text-xs text-blue-200/50">
            &copy; {new Date().getFullYear()} T4 Fence Co. All rights reserved. Proudly serving the Treasure Valley.
          </div>
        </div>
      </footer>
    </div>
  );
}
