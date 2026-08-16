import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Film, Play, Pause, Volume2, VolumeX, Sparkles, TrendingUp, ArrowUpRight, Copy, Check, Video, Clapperboard, RefreshCw } from 'lucide-react';
import { aiVideoReels } from '../data/portfolioData';
import { AIVideoReel } from '../types';

interface AIVideoTheaterProps {
  onInquireVideo?: (videoTitle: string) => void;
}

export default function AIVideoTheater({ onInquireVideo }: AIVideoTheaterProps) {
  const [selectedVideo, setSelectedVideo] = useState<AIVideoReel>(aiVideoReels[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [activeFormatFilter, setActiveFormatFilter] = useState<'All' | '16:9' | '9:16' | '1:1'>('All');
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // When selected video changes, play it
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {
        setIsPlaying(false);
      });
    }
  }, [selectedVideo]);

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

  const handleCopyPrompt = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2500);
  };

  const filteredVideos = activeFormatFilter === 'All'
    ? aiVideoReels
    : aiVideoReels.filter(v => v.aspectRatio === activeFormatFilter);

  return (
    <section id="ai-videos" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="pill mb-4 inline-flex items-center gap-2">
              <Film className="w-3.5 h-3.5 text-cyan-400" />
              <span>Cinematic Generative Motion</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              AI Video Commercials
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base max-w-2xl mt-3">
              Broadcast-grade commercial video spots synthesized with Runway Gen-3, Kling AI, and Luma. Frame-by-frame pacing, camera direction, and sonic sound design.
            </p>
          </div>

          {/* Format Filter Switcher */}
          <div className="flex items-center gap-1.5 p-1 rounded-full glass-card border border-white/15">
            {(['All', '16:9', '9:16', '1:1'] as const).map((fmt) => (
              <button
                key={fmt}
                id={`btn-video-fmt-${fmt}`}
                onClick={() => setActiveFormatFilter(fmt)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  activeFormatFilter === fmt
                    ? 'bg-white text-black font-bold shadow-sm'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {fmt === 'All' ? 'All Formats' : fmt === '16:9' ? '16:9 Cinematic' : fmt === '9:16' ? '9:16 Vertical Reels' : '1:1 Square'}
              </button>
            ))}
          </div>
        </div>

        {/* Cinematic Main Player & Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          
          {/* Main Stage Video Player (8 cols) */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            <div className="relative w-full aspect-video rounded-3xl glass-card border border-white/20 overflow-hidden bg-black shadow-2xl group">
              <video
                ref={videoRef}
                key={selectedVideo.id}
                src={selectedVideo.videoUrl}
                poster={selectedVideo.posterUrl}
                loop
                muted={isMuted}
                playsInline
                autoPlay
                className="w-full h-full object-cover"
                onClick={togglePlay}
              />

              {/* Gradient Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

              {/* Top Video Header */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                <div className="flex items-center gap-2">
                  <span className="pill text-[11px] bg-black/70 backdrop-blur-md border-white/25 text-white font-medium">
                    {selectedVideo.model}
                  </span>
                  <span className="pill text-[10px] bg-blue-500/20 border-blue-400/30 text-blue-300">
                    {selectedVideo.resolution}
                  </span>
                </div>

                <div className="flex items-center gap-2 pointer-events-auto">
                  <button
                    id="btn-video-toggle-mute"
                    onClick={toggleMute}
                    className="p-2.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-zinc-300 hover:text-white hover:border-white/40 transition-all cursor-pointer"
                    aria-label="Toggle Sound"
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Floating Big Play/Pause Toggle Indicator */}
              <div 
                onClick={togglePlay}
                className="absolute inset-0 flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              >
                <div className="p-4 rounded-full bg-white/10 backdrop-blur-md border border-white/30 text-white shadow-lg hover:scale-110 transition-transform">
                  {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 fill-white ml-0.5" />}
                </div>
              </div>

              {/* Bottom Video Metadata Bar */}
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 pointer-events-none">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-zinc-400 block font-medium">
                    {selectedVideo.brand}
                  </span>
                  <h3 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
                    {selectedVideo.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <span className="pill text-xs bg-emerald-500/10 border-emerald-500/20 text-emerald-400">
                    <TrendingUp className="w-3.5 h-3.5 inline mr-1" />
                    {selectedVideo.metrics}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Prompt Architecture & Motion Breakdown (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="p-6 rounded-3xl glass-card border border-white/15 space-y-5">
              
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs uppercase tracking-widest text-cyan-400 font-semibold">
                    Generative Motion Spec
                  </span>
                  <span className="pill text-[10px] font-mono">
                    {selectedVideo.duration}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white tracking-tight">
                  {selectedVideo.title}
                </h3>
              </div>

              {/* Camera Movement Matrix */}
              <div className="p-3.5 rounded-2xl glass-card-subtle space-y-1">
                <span className="text-[10px] uppercase tracking-wider text-zinc-500 block font-medium flex items-center gap-1.5">
                  <Clapperboard className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Synthesized Camera Motion</span>
                </span>
                <p className="text-xs font-semibold text-zinc-200 leading-relaxed">
                  {selectedVideo.cameraMotion}
                </p>
              </div>

              {/* Video Prompt */}
              <div className="p-4 rounded-2xl glass-card-subtle border border-white/10 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-zinc-300 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Motion Prompt</span>
                  </span>
                  <button
                    id="btn-copy-video-prompt"
                    onClick={() => handleCopyPrompt(selectedVideo.prompt)}
                    className="flex items-center gap-1 text-[11px] text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {copiedPrompt ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-xs text-zinc-300 font-mono bg-black/40 p-3 rounded-xl border border-white/5 leading-relaxed">
                  "{selectedVideo.prompt}"
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {selectedVideo.tags.map((tag, idx) => (
                  <span key={idx} className="pill text-[11px]">
                    {tag}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <button
                id="btn-inquire-video-spot"
                onClick={() => {
                  if (onInquireVideo) {
                    onInquireVideo(selectedVideo.title);
                  } else {
                    const contactEl = document.getElementById('contact');
                    if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="btn-primary w-full text-xs py-3 gap-2"
              >
                <span>Produce AI Video Commercial</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

            </div>
          </div>

        </div>

        {/* Video Commercials Grid Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map((video) => {
            const isCurrent = selectedVideo.id === video.id;
            return (
              <div
                key={video.id}
                id={`video-card-${video.id}`}
                onClick={() => setSelectedVideo(video)}
                className={`group rounded-3xl glass-card overflow-hidden cursor-pointer transition-all duration-300 p-4 flex flex-col justify-between ${
                  isCurrent
                    ? 'ring-2 ring-cyan-400/80 shadow-[0_0_20px_rgba(6,182,212,0.15)] bg-white/[0.05]'
                    : 'hover:border-white/30'
                }`}
              >
                <div className="relative aspect-video rounded-2xl overflow-hidden bg-zinc-950 mb-3">
                  <img
                    src={video.posterUrl}
                    alt={video.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />

                  {/* Play badge */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className={`p-3 rounded-full backdrop-blur-md transition-transform ${
                      isCurrent ? 'bg-cyan-500 text-black scale-110' : 'bg-black/60 text-white group-hover:scale-110'
                    }`}>
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </div>
                  </div>

                  {/* Duration pill */}
                  <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-full bg-black/80 text-[10px] font-mono text-zinc-300">
                    {video.duration}
                  </div>

                  {/* Aspect Ratio pill */}
                  <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-black/80 text-[10px] text-zinc-300">
                    {video.aspectRatio}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] uppercase tracking-wider text-cyan-400 font-semibold block mb-1">
                    {video.category}
                  </span>
                  <h4 className="text-sm font-bold text-white leading-snug group-hover:text-zinc-200 transition-colors line-clamp-1">
                    {video.title}
                  </h4>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/10 text-[11px] text-zinc-400">
                    <span>{video.model}</span>
                    <span className="text-emerald-400">{video.metrics}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
