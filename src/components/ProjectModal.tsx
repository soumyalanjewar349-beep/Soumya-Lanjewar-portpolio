import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Wrench, CheckCircle2, ArrowUpRight, TrendingUp, User, Terminal, Play, Pause, Volume2, VolumeX, Film, Image as ImageIcon, Clapperboard } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onInquire: (projectName: string) => void;
}

export default function ProjectModal({ project, onClose, onInquire }: ProjectModalProps) {
  const [activeMediaTab, setActiveMediaTab] = useState<'image' | 'video'>('video');
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  if (!project) return null;

  const hasVideo = Boolean(project.videoUrl);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-xl"
        />

        {/* Modal Dialog */}
        <motion.div
          id="project-detail-modal"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto glass-card border border-white/20 rounded-3xl shadow-2xl z-10 text-zinc-100"
        >
          {/* Close Button */}
          <button
            id="btn-close-project-modal"
            onClick={onClose}
            className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-black/70 border border-white/20 text-zinc-300 hover:text-white hover:border-white/40 transition-all cursor-pointer shadow-lg"
            aria-label="Close project modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Project Media Hero */}
          <div className="relative w-full aspect-video sm:h-[420px] overflow-hidden rounded-t-3xl bg-zinc-950">
            {hasVideo && activeMediaTab === 'video' ? (
              <div className="relative w-full h-full bg-black">
                <video
                  ref={videoRef}
                  src={project.videoUrl}
                  poster={project.image}
                  loop
                  muted={isMuted}
                  playsInline
                  autoPlay
                  className="w-full h-full object-cover cursor-pointer"
                  onClick={togglePlay}
                />
                
                {/* Overlay Controls */}
                <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
                  <span className="pill text-[10px] bg-black/70 backdrop-blur-md border-white/20 text-white">
                    {project.videoModel || 'AI Video'}
                  </span>
                  {project.videoDuration && (
                    <span className="pill text-[10px] bg-blue-500/20 border-blue-400/30 text-blue-300 font-mono">
                      {project.videoDuration}
                    </span>
                  )}
                </div>

                <div className="absolute top-4 right-16 z-20 flex items-center gap-2">
                  <button
                    onClick={toggleMute}
                    className="p-2 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-zinc-200 hover:text-white transition-all cursor-pointer"
                    title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={togglePlay}
                    className="p-2 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-zinc-200 hover:text-white transition-all cursor-pointer"
                    title={isPlaying ? 'Pause' : 'Play'}
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                  </button>
                </div>
              </div>
            ) : (
              <img
                src={project.image}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            )}

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-transparent to-black/30 pointer-events-none" />
            
            {/* Bottom Title Bar inside Media */}
            <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4 pointer-events-none">
              <div>
                <span className="pill text-xs bg-black/70 backdrop-blur-md border-white/20 text-white mb-2 inline-block">
                  {project.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {project.title}
                </h3>
              </div>

              {project.metrics && (
                <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium backdrop-blur-md">
                  <TrendingUp className="w-4 h-4" />
                  <span>{project.metrics}</span>
                </div>
              )}
            </div>
          </div>

          {/* Media Switcher Tab (If both video & image exist) */}
          {hasVideo && (
            <div className="px-6 pt-4 flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveMediaTab('video')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeMediaTab === 'video'
                      ? 'bg-white text-black font-bold shadow-sm'
                      : 'pill text-zinc-400 hover:text-white'
                  }`}
                >
                  <Film className="w-3.5 h-3.5" />
                  <span>Play Commercial Video</span>
                </button>

                <button
                  onClick={() => setActiveMediaTab('image')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeMediaTab === 'image'
                      ? 'bg-white text-black font-bold shadow-sm'
                      : 'pill text-zinc-400 hover:text-white'
                  }`}
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>8K Still Staging</span>
                </button>
              </div>

              <span className="text-[11px] text-zinc-400 hidden sm:inline font-mono">
                {project.videoFps ? `${project.videoFps} FPS · 4K UHD` : '4K UHD Asset'}
              </span>
            </div>
          )}

          {/* Modal Content Details */}
          <div className="p-6 sm:p-8 space-y-6">
            
            {/* Overview description */}
            <div>
              <h4 className="text-xs uppercase tracking-widest text-zinc-400 mb-2 font-medium">
                Campaign Overview & Technical Execution
              </h4>
              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                {project.fullDescription}
              </p>
            </div>

            {/* Camera Motion Specs (If Video exists) */}
            {project.cameraMotion && (
              <div className="p-4 rounded-2xl glass-card-subtle space-y-1">
                <span className="text-[10px] uppercase tracking-wider text-cyan-400 font-semibold flex items-center gap-1.5">
                  <Clapperboard className="w-3.5 h-3.5" />
                  <span>Synthesized Camera Choreography</span>
                </span>
                <p className="text-xs text-zinc-200 font-medium leading-relaxed">
                  {project.cameraMotion}
                </p>
              </div>
            )}

            {/* Prompt Architecture Box */}
            {project.promptTechnique && (
              <div className="p-5 rounded-2xl glass-card-subtle text-xs">
                <div className="flex items-center gap-2 text-zinc-300 font-semibold mb-2 uppercase tracking-wider">
                  <Terminal className="w-4 h-4 text-blue-400" />
                  <span>Prompt Syntax & Visual Direction</span>
                </div>
                <p className="text-zinc-300 leading-relaxed bg-black/40 p-3 rounded-xl border border-white/5 font-mono text-xs">
                  "{project.promptTechnique}"
                </p>
              </div>
            )}

            {/* Meta Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {/* Client Info */}
              {project.client && (
                <div className="p-4 rounded-2xl glass-card-subtle flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.04] flex items-center justify-center text-blue-400">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-zinc-500 block font-medium">Client / Brand</span>
                    <span className="text-sm font-semibold text-white">{project.client}</span>
                  </div>
                </div>
              )}

              {/* Tools Used */}
              <div className="p-4 rounded-2xl glass-card-subtle">
                <span className="text-[10px] uppercase tracking-widest text-zinc-500 block font-medium mb-2">Integrated Tool Stack</span>
                <div className="flex flex-wrap gap-1.5">
                  {project.tools.map((tool, idx) => (
                    <span
                      key={idx}
                      className="pill text-xs"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-end gap-3">
              <button
                id="btn-modal-close-footer"
                onClick={onClose}
                className="btn-secondary w-full sm:w-auto text-xs py-2.5 px-6"
              >
                Close Window
              </button>
              <button
                id="btn-modal-inquire-project"
                onClick={() => {
                  onClose();
                  onInquire(project.title);
                }}
                className="btn-primary w-full sm:w-auto text-xs py-2.5 px-6 gap-2"
              >
                <span>Request Similar Campaign</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

