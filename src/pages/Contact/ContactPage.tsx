import React, { useState } from 'react';
import { Mail, CheckCircle2, ShieldCheck, Calendar, Layers } from 'lucide-react';
import { MEDIA } from '../../data/media';
import { Reveal } from '../../components/layout/Reveal';
import { Button } from '../../components/buttons/Button';
import { trackEvent } from '../../utils/analytics';

const ROLES = ['Athlete', 'Parent/Family', 'Coach/Recruiter', 'Club/Organization', 'Other'] as const;
const INTERESTS = [
  'Recruiting Tools',
  'Team Management',
  'Performance Testing',
  'Marketplace',
  'Facility Locator',
  'General Inquiry',
] as const;

interface FormState {
  fullName: string;
  email: string;
  organization: string;
  role: string;
  interest: string;
  message: string;
}

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    organization: '',
    role: 'Coach/Recruiter',
    interest: 'Performance Testing',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please share a brief note about your goals (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    trackEvent('contact_demo_submit_demo', 'conversion', {
      role: form.role,
      interest: form.interest,
    });
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 650);
  };

  return (
    <div className="bg-[#F7F7F3] text-[#171C20] pt-20">
      {/* Header */}
      <section className="py-16 sm:py-22 border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-[11px] font-display font-semibold uppercase tracking-[0.22em] text-[#C66A43]">
              <span className="h-[1px] w-6 bg-[#C66A43]" />
              Contact &amp; Book a Demo
            </span>
            <h1 className="mt-5 font-display text-4xl sm:text-6xl font-extrabold text-[#171C20] leading-[1.02]">
              LET&apos;S BUILD THE NEXT GENERATION OF SPORTS RECRUITING.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#64717B] leading-relaxed max-w-2xl">
              Tell us a little about your goals and discover how Sports Intel can support your athletes, teams, or organization.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Two-Column Contact & Interactive Demo Request Form */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Side: Contact Info + Editorial Sports Photo */}
            <Reveal className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <span className="text-[11px] font-display font-bold uppercase tracking-[0.18em] text-[#172B3A]">
                  Direct Contact
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#171C20]">
                  Book a personalized walkthrough or combine consultation.
                </h2>
                <p className="text-sm text-[#64717B] leading-relaxed">
                  Whether you are scheduling a mobile VALD combine for your club, evaluating recruiting tools for your college staff, or exploring athlete profiles for your family, we would love to connect.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href="mailto:contact@sportsintel.ai"
                  className="flex items-center gap-3.5 p-4 bg-[#F7F7F3] border border-[#E9ECE9] rounded-[4px] hover:border-[#172B3A] transition-colors"
                >
                  <div className="w-10 h-10 rounded-[3px] bg-[#172B3A] text-white flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-display font-semibold uppercase tracking-[0.14em] text-[#64717B]">
                      Email Sports Intel
                    </span>
                    <span className="font-display text-sm font-bold text-[#171C20]">
                      contact@sportsintel.ai
                    </span>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 p-4 bg-[#F7F7F3] border border-[#E9ECE9] rounded-[4px]">
                  <div className="w-10 h-10 rounded-[3px] bg-[#EFF2EE] text-[#172B3A] flex items-center justify-center shrink-0">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-display font-semibold uppercase tracking-[0.14em] text-[#64717B]">
                      Tailored Demonstrations
                    </span>
                    <span className="text-xs text-[#171C20]">
                      Platform · Recruiting · Team Management · Mobile Combines
                    </span>
                  </div>
                </div>
              </div>

              <div className="aspect-[4/3] rounded-[6px] overflow-hidden bg-[#171C20]">
                <img
                  src={MEDIA.pages.contactSide}
                  alt="Athletes training together on field"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Integration-ready note (Section 22) */}
              <div className="p-4 bg-[#F7F7F3] border border-[#E9ECE9] rounded-[4px] flex items-start gap-3">
                <Layers className="w-4 h-4 text-[#C66A43] shrink-0 mt-0.5" />
                <p className="text-xs text-[#64717B] leading-relaxed">
                  <strong className="text-[#171C20]">Integration-Ready Architecture:</strong> This form component is structured for direct HubSpot CRM submission or embedded Typeform workflows in production. No external data is transmitted in this frontend demo.
                </p>
              </div>
            </Reveal>

            {/* Right Side: Interactive Validated Form */}
            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="bg-[#F7F7F3] border border-[#E9ECE9] rounded-[6px] p-6 sm:p-10">
                {submitted ? (
                  <div className="py-12 text-center max-w-md mx-auto space-y-5">
                    <div className="mx-auto w-14 h-14 rounded-full bg-[#172B3A] text-white flex items-center justify-center">
                      <CheckCircle2 className="w-7 h-7 text-[#A7B5A5]" />
                    </div>
                    <span className="inline-block text-[11px] font-display font-semibold uppercase tracking-[0.18em] text-[#C66A43]">
                      Demo Inquiry Confirmed
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#171C20]">
                      Thank you, {form.fullName.split(' ')[0]}.
                    </h3>
                    <p className="text-sm text-[#64717B] leading-relaxed">
                      Your <strong className="text-[#171C20]">{form.interest}</strong> inquiry as a{' '}
                      <strong className="text-[#171C20]">{form.role}</strong> passed client-side validation. Because this is a frontend concept demo, no live message was sent to HubSpot or email.
                    </p>
                    <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                      <Button
                        onClick={() => {
                          setSubmitted(false);
                          setForm({
                            fullName: '',
                            email: '',
                            organization: '',
                            role: 'Coach/Recruiter',
                            interest: 'Performance Testing',
                            message: '',
                          });
                        }}
                        variant="outline"
                        size="md"
                      >
                        Submit Another Preview
                      </Button>
                      <Button to="/platform" variant="primary" size="md" withArrow>
                        Explore Platform
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <div className="flex items-center justify-between pb-4 border-b border-[#E9ECE9]">
                      <h3 className="font-display text-xl font-bold text-[#171C20]">
                        Request a Demo or Consultation
                      </h3>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#64717B]">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#172B3A]" />
                        HubSpot Ready Structure
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-display font-semibold uppercase tracking-[0.12em] text-[#171C20] mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={form.fullName}
                          onChange={(e) => {
                            setForm({ ...form, fullName: e.target.value });
                            if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                          }}
                          placeholder="Alex Morgan"
                          className={`w-full px-4 py-3 text-sm bg-white border rounded-[3px] focus:outline-none ${
                            errors.fullName
                              ? 'border-[#C66A43]'
                              : 'border-[#E9ECE9] focus:border-[#172B3A]'
                          }`}
                        />
                        {errors.fullName && (
                          <p className="mt-1.5 text-xs text-[#C66A43]">{errors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-display font-semibold uppercase tracking-[0.12em] text-[#171C20] mb-1.5"
                        >
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => {
                            setForm({ ...form, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: undefined });
                          }}
                          placeholder="name@organization.com"
                          className={`w-full px-4 py-3 text-sm bg-white border rounded-[3px] focus:outline-none ${
                            errors.email
                              ? 'border-[#C66A43]'
                              : 'border-[#E9ECE9] focus:border-[#172B3A]'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-[#C66A43]">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-org"
                        className="block text-xs font-display font-semibold uppercase tracking-[0.12em] text-[#171C20] mb-1.5"
                      >
                        Organization / School / Club
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        value={form.organization}
                        onChange={(e) => setForm({ ...form, organization: e.target.value })}
                        placeholder="Optional — Club, High School, University, or Facility"
                        className="w-full px-4 py-3 text-sm bg-white border border-[#E9ECE9] rounded-[3px] focus:border-[#172B3A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <span className="block text-xs font-display font-semibold uppercase tracking-[0.12em] text-[#171C20] mb-2">
                        I am a:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {ROLES.map((role) => (
                          <button
                            key={role}
                            type="button"
                            onClick={() => setForm({ ...form, role })}
                            className={`px-3.5 py-2 text-xs font-medium rounded-[3px] border transition-colors cursor-pointer ${
                              form.role === role
                                ? 'bg-[#172B3A] text-white border-[#172B3A]'
                                : 'bg-white text-[#171C20] border-[#E9ECE9] hover:border-[#D9D0C3]'
                            }`}
                          >
                            {role}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-interest"
                        className="block text-xs font-display font-semibold uppercase tracking-[0.12em] text-[#171C20] mb-1.5"
                      >
                        Interested In:
                      </label>
                      <select
                        id="contact-interest"
                        value={form.interest}
                        onChange={(e) => setForm({ ...form, interest: e.target.value })}
                        className="w-full px-4 py-3 text-sm bg-white border border-[#E9ECE9] rounded-[3px] focus:border-[#172B3A] focus:outline-none cursor-pointer"
                      >
                        {INTERESTS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-display font-semibold uppercase tracking-[0.12em] text-[#171C20] mb-1.5"
                      >
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => {
                          setForm({ ...form, message: e.target.value });
                          if (errors.message) setErrors({ ...errors, message: undefined });
                        }}
                        placeholder="Share your sport, team size, target dates, or questions..."
                        className={`w-full px-4 py-3 text-sm bg-white border rounded-[3px] focus:outline-none ${
                          errors.message
                            ? 'border-[#C66A43]'
                            : 'border-[#E9ECE9] focus:border-[#172B3A]'
                        }`}
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-[#C66A43]">{errors.message}</p>
                      )}
                    </div>

                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      withArrow
                      disabled={submitting}
                      className="w-full"
                    >
                      {submitting ? 'Submitting Inquiry...' : 'Send Inquiry'}
                    </Button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};
