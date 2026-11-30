'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageCircle, Globe } from 'lucide-react';
import { FadeIn } from '@/components/MotionPrimitives';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('https://formsubmit.co/ajax/nijamhossen64@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setStatus('success');
        form.reset();
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-x-hidden scroll-mt-14 md:scroll-mt-16 py-8 md:py-16 border-t border-white/5 bg-[radial-gradient(circle_at_bottom,rgba(59,130,246,0.07),transparent_65%)]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 md:px-8 w-full relative z-10">
        <FadeIn className="flex flex-col items-center mb-5 md:mb-12">
          <span className="text-[11px] md:text-xs font-semibold uppercase tracking-widest text-blue-400 mb-1">
            Contact
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-center text-white mb-2.5 md:mb-3">
            Get In Touch
          </h2>
          <div className="w-14 md:w-16 h-1 bg-blue-500 rounded-full" />
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-5 md:gap-12">
          <FadeIn delay={0.06} className="flex flex-col">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2 md:mb-3">
              Let&apos;s Work Together
            </h3>
            <p className="text-sm sm:text-base md:text-lg text-zinc-400 leading-relaxed mb-4 md:mb-7">
              Open to discussing web development projects, scalable architecture, and professional technical collaboration.
            </p>

            {/* Mobile App Quick-Tap Grid (<768px) */}
            <div className="grid grid-cols-2 gap-3 md:hidden mb-2">
              <a
                href="mailto:nijamhossen64@gmail.com"
                className="min-w-0 overflow-hidden flex flex-col gap-2 p-3.5 sm:p-4 rounded-2xl bg-[#0c1222]/90 border border-white/10 active:scale-[0.98] cursor-pointer"
              >
                <span className="w-9 h-9 rounded-xl bg-blue-500/15 text-blue-400 flex items-center justify-center">
                  <Mail size={18} />
                </span>
                <span className="text-xs font-semibold text-white">Email Me</span>
                <span className="text-[11px] text-zinc-400 truncate">nijamhossen64@gmail.com</span>
              </a>

              <a
                href="tel:01786469884"
                className="min-w-0 overflow-hidden flex flex-col gap-2 p-3.5 sm:p-4 rounded-2xl bg-[#0c1222]/90 border border-white/10 active:scale-[0.98] cursor-pointer"
              >
                <span className="w-9 h-9 rounded-xl bg-blue-500/15 text-blue-400 flex items-center justify-center">
                  <Phone size={18} />
                </span>
                <span className="text-xs font-semibold text-white">Call Direct</span>
                <span className="text-[11px] text-zinc-400 truncate">01786469884</span>
              </a>

              <a
                href="https://wa.me/8801786469884"
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-0 overflow-hidden flex flex-col gap-2 p-3.5 sm:p-4 rounded-2xl bg-[#0c1222]/90 border border-white/10 active:scale-[0.98] cursor-pointer"
              >
                <span className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
                  <MessageCircle size={18} />
                </span>
                <span className="text-xs font-semibold text-white">WhatsApp</span>
                <span className="text-[11px] text-zinc-400 truncate">01786469884</span>
              </a>

              <div className="min-w-0 overflow-hidden flex flex-col gap-2 p-3.5 sm:p-4 rounded-2xl bg-[#0c1222]/90 border border-white/10">
                <span className="w-9 h-9 rounded-xl bg-blue-500/15 text-blue-400 flex items-center justify-center">
                  <MapPin size={18} />
                </span>
                <span className="text-xs font-semibold text-white">Location</span>
                <span className="text-[11px] text-zinc-400 truncate">Khulna, Bangladesh</span>
              </div>
            </div>

            {/* Desktop Contact List (>=768px) */}
            <div className="hidden md:flex flex-col gap-5">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 shrink-0 bg-blue-500/10 text-blue-400 rounded-xl flex items-center justify-center border border-blue-500/20">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="text-xs text-zinc-400 mb-0.5 uppercase tracking-wider">Email</h4>
                  <a
                    href="mailto:nijamhossen64@gmail.com"
                    className="text-base text-white font-medium hover:text-blue-400 transition-colors cursor-pointer break-all"
                  >
                    nijamhossen64@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 shrink-0 bg-blue-500/10 text-blue-400 rounded-xl flex items-center justify-center border border-blue-500/20">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-xs text-zinc-400 mb-0.5 uppercase tracking-wider">Phone</h4>
                  <p className="text-base text-white font-medium">
                    <a href="tel:01786469884" className="hover:text-blue-400 transition-colors cursor-pointer">
                      01786469884
                    </a>
                    {', '}
                    <a href="tel:01581880956" className="hover:text-blue-400 transition-colors cursor-pointer">
                      01581880956
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 shrink-0 bg-blue-500/10 text-blue-400 rounded-xl flex items-center justify-center border border-blue-500/20">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-xs text-zinc-400 mb-0.5 uppercase tracking-wider">Location</h4>
                  <p className="text-base text-white font-medium">Khulna, Bangladesh</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 shrink-0 bg-blue-500/10 text-blue-400 rounded-xl flex items-center justify-center border border-blue-500/20">
                  <MessageCircle size={20} />
                </div>
                <div>
                  <h4 className="text-xs text-zinc-400 mb-0.5 uppercase tracking-wider">WhatsApp</h4>
                  <a
                    href="https://wa.me/8801786469884"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base text-white font-medium hover:text-blue-400 transition-colors cursor-pointer"
                  >
                    01786469884
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 shrink-0 bg-blue-500/10 text-blue-400 rounded-xl flex items-center justify-center border border-blue-500/20">
                  <Globe size={20} />
                </div>
                <div>
                  <h4 className="text-xs text-zinc-400 mb-0.5 uppercase tracking-wider">Business</h4>
                  <a
                    href="https://nhsoft.mrlegent99.xyz/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base text-white font-medium hover:text-blue-400 transition-colors cursor-pointer break-all"
                  >
                    nhsoft.mrlegent99.xyz
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.12}>
            <div className="bg-[#0c1222]/90 border border-white/10 rounded-2xl p-5 md:p-8 shadow-xl">
            <form className="flex flex-col gap-3.5 md:gap-4" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 md:py-3.5 text-white text-sm md:text-base transition-colors focus:outline-none focus:border-blue-500"
                placeholder="Your Name"
                required
              />
              <input
                type="email"
                name="email"
                className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 md:py-3.5 text-white text-sm md:text-base transition-colors focus:outline-none focus:border-blue-500"
                placeholder="Your Email"
                required
              />
              <input
                type="text"
                name="subject"
                className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 md:py-3.5 text-white text-sm md:text-base transition-colors focus:outline-none focus:border-blue-500"
                placeholder="Subject"
                required
              />
              <textarea
                name="message"
                className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 md:py-3.5 text-white text-sm md:text-base transition-colors focus:outline-none focus:border-blue-500 resize-y min-h-[110px] md:min-h-[120px]"
                placeholder="Your Message"
                rows={4}
                required
              />

              <input type="hidden" name="_captcha" value="false" />

              <button
                type="submit"
                className={`inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 active:scale-[0.99] text-white py-3.5 px-6 rounded-xl text-sm md:text-base font-semibold transition-colors mt-1 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed ${
                  status === 'success' ? '!bg-emerald-600 pointer-events-none' : ''
                }`}
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? (
                  'Sending...'
                ) : status === 'success' ? (
                  <>
                    <CheckCircle2 size={18} /> Sent Successfully
                  </>
                ) : (
                  <>
                    Send Message <Send size={18} />
                  </>
                )}
              </button>

              {status === 'error' && (
                <p className="text-red-400 text-sm text-center mt-1">
                  Oops! Something went wrong. Please try again.
                </p>
              )}
            </form>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
