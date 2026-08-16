import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Cpu, Layers, Wrench, CheckCircle } from 'lucide-react';
import { skillsData, toolStack } from '../data/portfolioData';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const categories = ['All', 'Core AI', 'Design & Branding', 'Motion & Video'];

  const filteredSkills = selectedCategory === 'All'
    ? skillsData
    : skillsData.filter(s => s.category === selectedCategory);

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      {/* Glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="pill mb-4 inline-flex items-center gap-2">
            <Cpu className="w-3 h-3 text-blue-400" />
            <span>Technical & Creative Mastery</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
            Professional Skills & Tools
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg leading-relaxed">
            A battle-tested blend of prompt engineering, art direction, high-resolution rendering pipelines, and post-production software.
          </p>
        </div>

        {/* Skill Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                id={`btn-skill-cat-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setSelectedCategory(cat)}
                className={`cursor-pointer transition-all duration-200 ${
                  isSelected
                    ? 'pill bg-white text-black font-bold border-transparent shadow-sm'
                    : 'pill hover:border-white/30 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Skills Progress Indicator Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              onMouseEnter={() => setHoveredSkill(skill.id)}
              onMouseLeave={() => setHoveredSkill(null)}
              className="p-6 sm:p-7 rounded-3xl glass-card glass-card-hover"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <span>{skill.name}</span>
                </h3>
                <div className="flex items-baseline gap-1 font-bold text-white text-base">
                  <span>{skill.proficiency}</span>
                  <span className="text-xs text-zinc-500">%</span>
                </div>
              </div>

              <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                {skill.description}
              </p>

              {/* Interactive Progress Bar */}
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden mb-4">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.proficiency}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 * index }}
                  className="h-full rounded-full bg-blue-500"
                />
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {skill.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/[0.03] border border-white/10 text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* AI & Software Tool Stack Matrix */}
        <div className="p-8 sm:p-10 rounded-3xl glass-card">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4 pb-4 border-b border-white/10">
            <div>
              <div className="text-xs uppercase tracking-widest text-zinc-500 mb-1 font-medium">Ecosystem Matrix</div>
              <h3 className="text-2xl font-bold text-white tracking-tight">
                Core AI & Design Software Stack
              </h3>
            </div>
            <span className="pill">9 Integrated Platforms</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4">
            {toolStack.map((tool, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl glass-card-subtle hover:border-white/30 hover:bg-white/[0.06] transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl group-hover:scale-110 transition-transform">{tool.icon}</span>
                  <div>
                    <h4 className="font-semibold text-white text-sm group-hover:text-zinc-200 transition-colors">
                      {tool.name}
                    </h4>
                    <span className="text-[11px] text-zinc-400 block">{tool.category}</span>
                  </div>
                </div>
                <span className="hidden sm:inline-block text-[10px] text-zinc-400 bg-white/[0.04] border border-white/10 px-2 py-0.5 rounded-full">
                  {tool.badge}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
