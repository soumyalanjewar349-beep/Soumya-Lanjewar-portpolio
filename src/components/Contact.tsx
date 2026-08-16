import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { 
  Mail, Phone, Send, Copy, Check, MessageSquare, Instagram, 
  Linkedin, Youtube, Sparkles, Clock, Globe, ArrowUpRight 
} from 'lucide-react';
import { contactData } from '../data/portfolioData';

interface ContactProps {
  initialService?: string;
  onNotify: (msg: string) => void;
}

export default function Contact({ initialService = '', onNotify }: ContactProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: initialService || 'AI Advertising Campaigns',
    budget: '$1,000 - $3,000',
    timeline: 'Within 2-4 Weeks',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactData.email);
    setCopiedEmail(true);
    onNotify('Email copied to clipboard!');
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(contactData.phone);
    setCopiedPhone(true);
    onNotify('Phone number copied to clipboard!');
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate instant local handling
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      onNotify('Your inquiry has been sent! Soumya will reply within 24 hours.');
    }, 800);
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      {/* Glow */}
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="pill mb-4 inline-flex items-center gap-2">
            <Sparkles className="w-3 h-3 text-blue-400" />
            <span>Direct Collaboration</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
            Let's Bring Your Vision Into AI Reality
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg leading-relaxed">
            Have a commercial campaign, product launch, or creative brief? Send a direct message or connect through any preferred channel.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Info & Social Channels */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Contact Cards */}
            <div className="p-7 rounded-3xl glass-card space-y-6">
              <h3 className="text-xl font-bold text-white tracking-tight">
                Contact Information
              </h3>

              {/* Email card */}
              <div className="p-4 rounded-2xl glass-card-subtle flex items-center justify-between group hover:border-white/30 transition-all">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="overflow-hidden">
                    <span className="text-[10px] uppercase tracking-widest text-zinc-500 block font-medium">Email Address</span>
                    <a
                      href={`mailto:${contactData.email}`}
                      className="text-xs sm:text-sm font-semibold text-white hover:text-blue-400 transition-colors truncate block"
                    >
                      {contactData.email}
                    </a>
                  </div>
                </div>
                <button
                  id="btn-copy-email-contact"
                  onClick={handleCopyEmail}
                  className="p-2 rounded-xl glass-card text-zinc-400 hover:text-white hover:border-white/30 transition-all cursor-pointer shrink-0"
                  title="Copy email"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Phone card */}
              <div className="p-4 rounded-2xl glass-card-subtle flex items-center justify-between group hover:border-white/30 transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-zinc-500 block font-medium">Phone / WhatsApp</span>
                    <a
                      href={`tel:${contactData.phone.replace(/\s+/g, '')}`}
                      className="text-xs sm:text-sm font-semibold text-white hover:text-blue-400 transition-colors"
                    >
                      {contactData.phone}
                    </a>
                  </div>
                </div>
                <button
                  id="btn-copy-phone-contact"
                  onClick={handleCopyPhone}
                  className="p-2 rounded-xl glass-card text-zinc-400 hover:text-white hover:border-white/30 transition-all cursor-pointer shrink-0"
                  title="Copy phone number"
                >
                  {copiedPhone ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Response Time & Location */}
              <div className="pt-2 flex flex-col gap-2 text-xs text-zinc-400">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Response Time: Usually &lt; 12 Hours</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Location: {contactData.location}</span>
                </div>
              </div>
            </div>

            {/* Social Channels Card */}
            <div className="p-7 rounded-3xl glass-card">
              <h4 className="text-lg font-bold text-white mb-4 tracking-tight">
                Social Networks & Portfolios
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <a
                  id="social-link-instagram"
                  href={contactData.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3.5 rounded-2xl glass-card-subtle hover:border-white/30 hover:bg-white/[0.06] flex items-center gap-3 transition-all group"
                >
                  <Instagram className="w-4 h-4 text-pink-400 group-hover:scale-110 transition-transform" />
                  <div className="overflow-hidden">
                    <span className="text-xs font-semibold text-white block">Instagram</span>
                    <span className="text-[10px] text-zinc-500">@soumyalanjewar</span>
                  </div>
                </a>

                <a
                  id="social-link-linkedin"
                  href={contactData.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3.5 rounded-2xl glass-card-subtle hover:border-white/30 hover:bg-white/[0.06] flex items-center gap-3 transition-all group"
                >
                  <Linkedin className="w-4 h-4 text-blue-400 group-hover:scale-110 transition-transform" />
                  <div className="overflow-hidden">
                    <span className="text-xs font-semibold text-white block">LinkedIn</span>
                    <span className="text-[10px] text-zinc-500">Soumya Lanjewar</span>
                  </div>
                </a>

                <a
                  id="social-link-youtube"
                  href={contactData.socials.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3.5 rounded-2xl glass-card-subtle hover:border-white/30 hover:bg-white/[0.06] flex items-center gap-3 transition-all group"
                >
                  <Youtube className="w-4 h-4 text-red-400 group-hover:scale-110 transition-transform" />
                  <div className="overflow-hidden">
                    <span className="text-xs font-semibold text-white block">YouTube</span>
                    <span className="text-[10px] text-zinc-500">AI Video Channel</span>
                  </div>
                </a>

                <a
                  id="social-link-behance"
                  href={contactData.socials.behance}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3.5 rounded-2xl glass-card-subtle hover:border-white/30 hover:bg-white/[0.06] flex items-center gap-3 transition-all group"
                >
                  <div className="w-4 h-4 font-bold text-blue-400 flex items-center justify-center text-xs group-hover:scale-110 transition-transform">
                    Bē
                  </div>
                  <div className="overflow-hidden">
                    <span className="text-xs font-semibold text-white block">Behance</span>
                    <span className="text-[10px] text-zinc-500">Curated Work</span>
                  </div>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl glass-card">
              <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">
                Project Inquiry & Creative Brief
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 mb-8">
                Fill out the details below to receive a custom proposal and turnaround timeline.
              </p>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 px-6 text-center space-y-4"
                >
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 mx-auto flex items-center justify-center">
                    <Check className="w-7 h-7" />
                  </div>
                  <h4 className="text-2xl font-bold text-white">Inquiry Received!</h4>
                  <p className="text-zinc-300 text-sm max-w-md mx-auto">
                    Thank you for reaching out. Soumya has received your brief and will respond to <span className="text-white font-medium">{formData.email}</span> with creative proposals and pricing.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        service: 'AI Advertising Campaigns',
                        budget: '$1,000 - $3,000',
                        timeline: 'Within 2-4 Weeks',
                        message: ''
                      });
                    }}
                    className="mt-6 btn-secondary text-xs"
                  >
                    Send Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-2 font-medium">
                        Your Name / Brand *
                      </label>
                      <input
                        id="contact-form-name"
                        type="text"
                        required
                        placeholder="e.g. Alex Morgan"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-white/[0.03] border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white/40 transition-all"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-2 font-medium">
                        Email Address *
                      </label>
                      <input
                        id="contact-form-email"
                        type="email"
                        required
                        placeholder="e.g. alex@brand.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-white/[0.03] border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white/40 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Service */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-2 font-medium">
                        Interested Service
                      </label>
                      <select
                        id="contact-form-service"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-[#101018] border border-white/10 text-sm text-white focus:outline-none focus:border-white/40 transition-all"
                      >
                        <option value="AI Ad Design">AI Ad Design</option>
                        <option value="Product Advertising">Product Advertising</option>
                        <option value="Poster Design">Poster Design</option>
                        <option value="Logo Design">Logo Design</option>
                        <option value="Social Media Content">Social Media Content</option>
                        <option value="AI Image Generation">AI Image Generation</option>
                        <option value="Video Ad Creation">Video Ad Creation</option>
                        <option value="Creative Direction">Creative Direction</option>
                        <option value="Marketing Visuals">Marketing Visuals</option>
                      </select>
                    </div>

                    {/* Budget */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-2 font-medium">
                        Estimated Budget
                      </label>
                      <select
                        id="contact-form-budget"
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-[#101018] border border-white/10 text-sm text-white focus:outline-none focus:border-white/40 transition-all"
                      >
                        <option value="<$1,000">Under $1,000</option>
                        <option value="$1,000 - $3,000">$1,000 - $3,000</option>
                        <option value="$3,000 - $7,500">$3,000 - $7,500</option>
                        <option value="$7,500+">$7,500+ (Comprehensive Campaign)</option>
                        <option value="Retainer / Agency">Monthly Retainer</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-2 font-medium">
                      Project Goals & Requirements *
                    </label>
                    <textarea
                      id="contact-form-message"
                      rows={4}
                      required
                      placeholder="Describe your brand, desired deliverables, target launch date, or reference visual style..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-white/[0.03] border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white/40 transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    id="btn-submit-inquiry"
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full py-4 text-sm font-bold gap-2 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        Transmitting Brief...
                      </span>
                    ) : (
                      <>
                        <span>Submit Project Brief</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
