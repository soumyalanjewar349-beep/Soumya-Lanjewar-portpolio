import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Eye, ArrowUpRight, Search, TrendingUp, Play, Film, Package, Layers } from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { Project, ProjectCategory } from '../types';

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

const filterCategories: ProjectCategory[] = [
  'All',
  'AI Videos',
  'AI Product Ads',
  'AI Advertising Campaigns',
  'Posters',
  'Brand Identity',
  'Social Media Creatives',
  'AI Visuals'
];

type MediaFormatFilter = 'all' | 'image' | 'video';

export default function Projects({ onSelectProject }: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [mediaFilter, setMediaFilter] = useState<MediaFormatFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = projectsData.filter((project) => {
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
    const matchesMedia = 
      mediaFilter === 'all' ||
      (mediaFilter === 'video' && (project.mediaType === 'video' || project.videoUrl !== undefined)) ||
      (mediaFilter === 'image' && (project.mediaType === 'image' || project.category === 'AI Product Ads'));
    
    const matchesSearch = searchQuery === '' || 
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tools.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesMedia && matchesSearch;
  });

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="pill mb-4 inline-flex items-center gap-2">
              <Sparkles className="w-3 h-3 text-blue-400" />
              <span>Commercial Portfolio</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Selected Works
            </h2>
            <p className="text-zinc-400 text-sm max-w-xl mt-2">
              Explore AI product staging, cinematic video commercials, brand identities, and high-converting performance creatives.
            </p>
          </div>

          {/* Search bar & Format Toggle */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Format quick toggle */}
            <div className="flex items-center p-1 rounded-full glass-card border border-white/15">
              <button
                id="btn-media-filter-all"
                onClick={() => setMediaFilter('all')}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  mediaFilter === 'all' ? 'bg-white text-black font-bold' : 'text-zinc-400 hover:text-white'
                }`}
              >
                All Works
              </button>
              <button
                id="btn-media-filter-video"
                onClick={() => setMediaFilter('video')}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                  mediaFilter === 'video' ? 'bg-white text-black font-bold' : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Film className="w-3 h-3" />
                <span>AI Videos</span>
              </button>
              <button
                id="btn-media-filter-image"
                onClick={() => setMediaFilter('image')}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                  mediaFilter === 'image' ? 'bg-white text-black font-bold' : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Package className="w-3 h-3" />
                <span>Product Staging</span>
              </button>
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-60">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="input-project-search"
                type="text"
                placeholder="Search campaigns..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-full glass-card text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-white/40 transition-all"
              />
              {searchQuery && (
                <button
                  id="btn-clear-project-search"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Filter Tabs Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {filterCategories.map((category) => {
            const isSelected = selectedCategory === category;
            const count = category === 'All' 
              ? projectsData.length 
              : projectsData.filter(p => p.category === category).length;

            return (
              <button
                key={category}
                id={`btn-filter-${category.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer transition-all duration-200 flex items-center gap-2 shrink-0 ${
                  isSelected
                    ? 'pill bg-white text-black font-bold border-transparent shadow-sm'
                    : 'pill hover:border-white/30 hover:text-white'
                }`}
              >
                <span>{category}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  isSelected ? 'bg-black/10 text-black font-bold' : 'bg-white/10 text-zinc-400'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects Gallery Grid */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-20 rounded-3xl glass-card">
            <p className="text-zinc-400 text-sm">No campaigns match your search or filter.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setMediaFilter('all');
                setSearchQuery('');
              }}
              className="mt-4 btn-secondary text-xs py-2 px-4"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            <AnimatePresence>
              {filteredProjects.map((project, index) => (
                <motion.div
                  layout
                  key={project.id}
                  id={`project-card-${project.id}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.04 }}
                  onClick={() => onSelectProject(project)}
                  className="group relative rounded-3xl glass-card glass-card-hover overflow-hidden cursor-pointer flex flex-col justify-between"
                >
                  {/* Image/Video Container with Hover Zoom */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-950">
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-black/30 opacity-80 group-hover:opacity-60 transition-opacity" />

                    {/* Top tags */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                      <span className="pill text-[10px] bg-black/70 backdrop-blur-md border-white/25 text-white">
                        {project.category}
                      </span>

                      {project.videoUrl ? (
                        <span className="pill text-[9px] bg-cyan-500/20 border-cyan-400/40 text-cyan-200 flex items-center gap-1 font-mono">
                          <Play className="w-2.5 h-2.5 fill-current" />
                          <span>{project.videoDuration || 'Video Spot'}</span>
                        </span>
                      ) : project.featured ? (
                        <span className="pill text-[9px] bg-blue-500/30 border-blue-400/40 text-blue-200">
                          Featured
                        </span>
                      ) : null}
                    </div>

                    {/* Hover Quick View Trigger Icon */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px]">
                      <div className="btn-primary text-xs py-2 px-4 gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                        {project.videoUrl ? <Play className="w-3.5 h-3.5 fill-black" /> : <Eye className="w-3.5 h-3.5" />}
                        <span>{project.videoUrl ? 'Watch Video & Inspect' : 'Inspect Campaign'}</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-6 flex flex-col justify-between flex-grow">
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-zinc-200 transition-colors flex items-center justify-between">
                        <span>{project.title}</span>
                        <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                      </h3>
                      <p className="text-xs text-zinc-400 leading-relaxed line-clamp-2 mb-4">
                        {project.shortDescription}
                      </p>
                    </div>

                    <div>
                      {/* Metric Tag if available */}
                      {project.metrics && (
                        <div className="mb-3 flex items-center gap-1.5 text-[11px] text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 w-fit">
                          <TrendingUp className="w-3 h-3" />
                          <span>{project.metrics}</span>
                        </div>
                      )}

                      {/* Tool Tags */}
                      <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-1.5">
                        {project.tools.slice(0, 3).map((tool, tIdx) => (
                          <span
                            key={tIdx}
                            className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.04] text-zinc-400"
                          >
                            {tool}
                          </span>
                        ))}
                        {project.tools.length > 3 && (
                          <span className="text-[10px] text-zinc-500">
                            +{project.tools.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

      </div>
    </section>
  );
}

