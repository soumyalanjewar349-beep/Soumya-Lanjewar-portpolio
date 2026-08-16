import { ReactNode } from 'react';
import { motion } from 'motion/react';
import { 
  Flame, Package, Layout, Hexagon, Smartphone, Sparkles, Film, Compass, BarChart3, 
  ArrowUpRight, CheckCircle2 
} from 'lucide-react';
import { servicesData } from '../data/portfolioData';

interface ServicesProps {
  onSelectService?: (serviceName: string) => void;
}

const serviceIconMap: Record<string, ReactNode> = {
  Flame: <Flame className="w-4 h-4 text-blue-400" />,
  Package: <Package className="w-4 h-4 text-purple-400" />,
  Layout: <Layout className="w-4 h-4 text-emerald-400" />,
  Hexagon: <Hexagon className="w-4 h-4 text-amber-400" />,
  Smartphone: <Smartphone className="w-4 h-4 text-pink-400" />,
  Sparkles: <Sparkles className="w-4 h-4 text-blue-400" />,
  Film: <Film className="w-4 h-4 text-rose-400" />,
  Compass: <Compass className="w-4 h-4 text-indigo-400" />,
  BarChart3: <BarChart3 className="w-4 h-4 text-sky-400" />,
};

export default function Services({ onSelectService }: ServicesProps) {
  const handleServiceClick = (title: string) => {
    if (onSelectService) {
      onSelectService(title);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="pill mb-4 inline-flex items-center gap-2">
              <Sparkles className="w-3 h-3 text-blue-400" />
              <span>Full-Spectrum Solutions</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Commercial AI Services
            </h2>
          </div>
          <p className="text-zinc-400 text-sm sm:text-base max-w-md">
            Tailored creative deliverables engineered for luxury brands, innovative startups, e-commerce stores, and high-growth digital agencies.
          </p>
        </div>

        {/* 9 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group relative p-7 rounded-3xl glass-card glass-card-hover flex flex-col justify-between"
            >
              <div>
                {/* Header: Icon & Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center group-hover:scale-105 transition-transform">
                    {serviceIconMap[service.iconName] || <Sparkles className="w-4 h-4 text-blue-400" />}
                  </div>
                  <span className="pill">
                    {service.badge}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-zinc-200 transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Deliverables Checklist */}
                <div className="space-y-2 mb-6 pt-4 border-t border-white/10">
                  <span className="text-xs uppercase tracking-widest text-zinc-500 block mb-2 font-medium">
                    Key Deliverables
                  </span>
                  {service.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-zinc-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                      <span className="leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button
                id={`btn-service-${service.id}`}
                onClick={() => handleServiceClick(service.title)}
                className="btn-secondary w-full text-xs py-2.5 rounded-full flex items-center justify-center gap-2 group/btn"
              >
                <span>Request {service.title}</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 text-zinc-400" />
              </button>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
