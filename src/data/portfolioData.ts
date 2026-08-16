import { Project, Service, Skill, Achievement, Testimonial, ContactInfo, ToolItem, AIProductShot, AIVideoReel } from '../types';

// AI-Generated Product Image Assets
import watchImg from '../assets/images/luxury_watch_ai_1786859274025.jpg';
import serumImg from '../assets/images/skincare_serum_ai_1786859288357.jpg';
import headphoneImg from '../assets/images/futuristic_headphones_ai_1786859301449.jpg';
import drinkImg from '../assets/images/smart_drink_can_1786859317574.jpg';
import perfumeImg from '../assets/images/perfume_bottle_ai_1786859332913.jpg';

export const contactData: ContactInfo = {
  name: "Soumya Lanjewar",
  title: "AI Content Creator | AI Marketing Designer",
  tagline: "Turning Ideas Into AI Reality",
  email: "soumyalanjewar349@gmail.com",
  phone: "+91 9518921487",
  location: "India · Open to Global Remote & Agency Contracts",
  availability: "Available for Q3/Q4 Projects & Creative Direction",
  socials: {
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
    linkedin: "https://linkedin.com",
    behance: "https://behance.net"
  }
};

export const heroStats = [
  { value: 120, suffix: "+", label: "AI Ads & Creatives Produced" },
  { value: 45, suffix: "+", label: "Brand Campaigns Directed" },
  { value: 15, suffix: "M+", label: "Viral Impressions Generated" },
  { value: 99, suffix: "%", label: "Client Satisfaction Rate" }
];

export const specializations = [
  {
    title: "AI Videos",
    description: "Cinematic commercial video spots synthesized with Runway Gen-3, Kling AI, and Luma with frame-by-frame pacing.",
    icon: "Video",
    color: "from-cyan-500/20 to-blue-500/20",
    border: "group-hover:border-cyan-500/40"
  },
  {
    title: "AI Images",
    description: "Photorealistic key visuals, concept art, and high-fidelity assets created with tailored prompt architecture in Midjourney v6 and Flux.",
    icon: "Sparkles",
    color: "from-purple-500/20 to-indigo-500/20",
    border: "group-hover:border-purple-500/40"
  },
  {
    title: "AI Advertising",
    description: "Performance-focused ad visuals engineered for maximum CTR and emotional hook across Meta, Google, and TikTok ad networks.",
    icon: "TrendingUp",
    color: "from-emerald-500/20 to-teal-500/20",
    border: "group-hover:border-emerald-500/40"
  },
  {
    title: "Social Media Creatives",
    description: "Scroll-stopping static carousels, 3D interactive graphics, and viral motion graphics built for rapid brand engagement.",
    icon: "Share2",
    color: "from-amber-500/20 to-orange-500/20",
    border: "group-hover:border-amber-500/40"
  },
  {
    title: "Product Advertisements",
    description: "Hyper-realistic 3D product staging, zero-cost virtual photoshoots, and ambient luxury commercial setups.",
    icon: "Package",
    color: "from-rose-500/20 to-pink-500/20",
    border: "group-hover:border-rose-500/40"
  },
  {
    title: "Visual Storytelling",
    description: "Cohesive aesthetic narratives connecting brand ethos to audiences through high-emotion cinematic imagery.",
    icon: "Film",
    color: "from-sky-500/20 to-indigo-500/20",
    border: "group-hover:border-sky-500/40"
  }
];

export const servicesData: Service[] = [
  {
    id: "ai-ad-design",
    title: "AI Ad Design",
    description: "High-converting visual advertising for paid social (Meta, TikTok, Pinterest). Optimized for high ROAS and thumb-stopping resonance.",
    iconName: "Flame",
    badge: "Most Requested",
    highlightColor: "text-cyan-400",
    deliverables: [
      "Custom multi-hook ad variations (A/B testing)",
      "High-converting visual layouts & typography",
      "Platform-specific aspect ratios (9:16, 4:5, 1:1)",
      "Photorealistic commercial lighting & mockups"
    ]
  },
  {
    id: "product-advertising",
    title: "Product Advertising",
    description: "Studio-grade product photoshoots and commercial CGI without expensive physical sets, lighting crews, or physical prototyping.",
    iconName: "Package",
    badge: "E-Commerce",
    highlightColor: "text-purple-400",
    deliverables: [
      "3D product placement in exotic/luxury environments",
      "Dynamic liquid splash, powder, & ambient fx",
      "Packshot refinement with perfect branding",
      "Ultra 8K upscale for print and web banners"
    ]
  },
  {
    id: "poster-design",
    title: "Poster Design",
    description: "Striking editorial, cinematic, and event posters combining generative art with Swiss grid precision and modern typography.",
    iconName: "Layout",
    badge: "Print & Digital",
    highlightColor: "text-emerald-400",
    deliverables: [
      "High-concept event & concert posters",
      "Cinematic movie / documentary key visual art",
      "CMYK print-ready 300DPI vector/raster exports",
      "Typography hierarchy and minimalist layout"
    ]
  },
  {
    id: "logo-design",
    title: "Logo Design",
    description: "AI-assisted conceptual logo creation refined into clean, scalable vector marks with memorable brand symbolism.",
    iconName: "Hexagon",
    badge: "Branding",
    highlightColor: "text-amber-400",
    deliverables: [
      "Generative concept exploration & moodboards",
      "Precision vectorization in Illustrator/Figma",
      "Monochrome, dark, and light mode variations",
      "Complete Brand Mark Usage Guidelines"
    ]
  },
  {
    id: "social-media-content",
    title: "Social Media Content",
    description: "Comprehensive content packs including carousels, visual infographics, story templates, and engagement drivers.",
    iconName: "Smartphone",
    badge: "Engagement",
    highlightColor: "text-pink-400",
    deliverables: [
      "Weekly/monthly visual theme planning",
      "Interactive 5-10 slide storytelling carousels",
      "Branded Instagram & LinkedIn templates",
      "Viral hook design for short-form platforms"
    ]
  },
  {
    id: "ai-image-generation",
    title: "AI Image Generation",
    description: "Custom prompt engineering, LoRA training, and custom model synthesis for bespoke characters, environments, and surreal art.",
    iconName: "Sparkles",
    badge: "Custom Art",
    highlightColor: "text-cyan-400",
    deliverables: [
      "Advanced prompt architecture & weight tuning",
      "Consistent character & face preservation",
      "Inpainting, outpainting & composition splicing",
      "Ultra-high resolution 8K+ digital master files"
    ]
  },
  {
    id: "video-ad-creation",
    title: "Video Ad Creation",
    description: "Full-cycle AI video commercials integrating generative motion, sound design, rhythmic editing, and motion typography.",
    iconName: "Film",
    badge: "Motion",
    highlightColor: "text-rose-400",
    deliverables: [
      "Runway / Kling AI / Luma motion synthesis",
      "Dynamic camera movement & cinematic lighting",
      "Sound effects (SFX) & ambient sound design",
      "Color grading & premiere post-production"
    ]
  },
  {
    id: "creative-direction",
    title: "Creative Direction",
    description: "End-to-end conceptual guidance for brands adopting AI workflows, establishing unique visual identities and campaign guidelines.",
    iconName: "Compass",
    badge: "Strategy",
    highlightColor: "text-violet-400",
    deliverables: [
      "Comprehensive AI Brand Visual Guidelines",
      "Prompt stylebooks & visual token libraries",
      "Campaign moodboarding & narrative decks",
      "Creative team AI workflow consultation"
    ]
  },
  {
    id: "marketing-visuals",
    title: "Marketing Visuals",
    description: "Omni-channel marketing assets: website hero banners, newsletter graphics, pitch deck slides, and trade show displays.",
    iconName: "BarChart3",
    badge: "Growth",
    highlightColor: "text-teal-400",
    deliverables: [
      "Website hero backgrounds & 3D UI illustrations",
      "Investor pitch deck visual storytelling",
      "Email newsletter visual headers",
      "Digital billboard & display banner campaigns"
    ]
  }
];

export const skillsData: Skill[] = [
  {
    id: "ai-creative",
    name: "AI-Powered Creative Design",
    proficiency: 98,
    category: "Core AI",
    description: "Expertise in prompt architecture, multi-model synthesis (Midjourney v6, Flux, Stable Diffusion XL), controlnets, inpainting, and LoRA tuning.",
    tags: ["Midjourney v6", "Flux.1", "SDXL", "LoRA", "Prompt Engineering"]
  },
  {
    id: "brand-identity",
    name: "Brand Identity",
    proficiency: 92,
    category: "Design & Branding",
    description: "Developing unified visual languages, typographic hierarchy, color harmony, and memorable iconography for modern digital brands.",
    tags: ["Logo Systems", "Color Psychology", "Design Systems", "Figma", "Illustrator"]
  },
  {
    id: "ad-design",
    name: "Advertising Design",
    proficiency: 96,
    category: "Design & Branding",
    description: "Crafting direct-response marketing creatives with strong visual hierarchy, psychological visual triggers, and high conversion mechanics.",
    tags: ["Direct Response", "Meta Ads", "CTR Optimization", "A/B Creatives", "Ad Copy Staging"]
  },
  {
    id: "video-editing",
    name: "Video Editing",
    proficiency: 90,
    category: "Motion & Video",
    description: "Synthesizing AI generative clips into fluid cinematic commercials using Premiere Pro, After Effects, Topaz Video AI, and dynamic sound design.",
    tags: ["Runway Gen-3", "Kling AI", "Luma Dream", "Premiere Pro", "After Effects"]
  },
  {
    id: "graphic-design",
    name: "Graphic Design",
    proficiency: 94,
    category: "Design & Branding",
    description: "Fundamental mastery of Swiss grid systems, composition balance, negative space, print pre-press, and editorial aesthetics.",
    tags: ["Photoshop", "Typography", "Editorial Layout", "Vector Art", "Packaging"]
  },
  {
    id: "visual-comm",
    name: "Visual Communication",
    proficiency: 95,
    category: "Core AI",
    description: "Translating abstract business goals and marketing briefs into emotionally resonant, instantly understandable visual concepts.",
    tags: ["Moodboarding", "Storyboarding", "Creative Briefs", "Art Direction", "Data Graphics"]
  }
];

export const toolStack: ToolItem[] = [
  { name: "Midjourney v6", category: "AI Image Engine", icon: "✨", badge: "Prompt Master" },
  { name: "Flux.1 Pro", category: "Photorealism", icon: "⚡", badge: "Core Engine" },
  { name: "Runway Gen-3", category: "AI Video Motion", icon: "🎥", badge: "Video Suite" },
  { name: "Kling AI & Luma", category: "Cinematic Gen", icon: "🌌", badge: "High Fidelity" },
  { name: "Adobe Photoshop", category: "Post-Processing", icon: "🖌️", badge: "8K Retouching" },
  { name: "Adobe Premiere", category: "Editing & Sound", icon: "🎬", badge: "Timeline Editing" },
  { name: "Adobe After Effects", category: "Motion Graphics", icon: "💥", badge: "VFX & Compositing" },
  { name: "Figma", category: "UI & Layout", icon: "📐", badge: "Vector Design" },
  { name: "Topaz Gigapixel AI", category: "Upscaling", icon: "🔍", badge: "Lossless Detail" }
];

export const aiProductShots: AIProductShot[] = [
  {
    id: "prod-watch",
    title: "Chronos Obsidian Chronograph",
    category: "Luxury Horology",
    image: watchImg,
    brand: "Chronos Swiss Horology",
    lightingStyle: "Chiaroscuro & Water Refraction",
    environment: "Submerged Splash Void",
    renderEngine: "Midjourney v6 + Topaz Gigapixel",
    promptSnippet: "Macro lens 85mm f/1.4, luxury obsidian titanium watch suspended in crystal liquid splash, volumetric god-rays, 8k octane commercial lighting",
    dimensions: "3840 x 2160 (8K UHD)",
    tags: ["Titanium", "Splash Dynamics", "Sapphire Dial", "Luxury Commercial"]
  },
  {
    id: "prod-skincare",
    title: "Aura Botanical Radiance Serum",
    category: "Organic Cosmetics",
    image: serumImg,
    brand: "Aura Botanical Skincare",
    lightingStyle: "Soft Golden Hour Ambient",
    environment: "Wet River Stone & Morning Dew",
    renderEngine: "Flux.1 Pro + Photoshop CC",
    promptSnippet: "Commercial cosmetics photography of a frosted glass serum dropper bottle resting on smooth wet black river stone with fresh green botanical leaves and dewdrops",
    dimensions: "3840 x 2160 (8K UHD)",
    tags: ["Frosted Glass", "Botanical", "Natural Lighting", "Zero-Cost Photoshoot"]
  },
  {
    id: "prod-headphones",
    title: "Aeris Spatial Audio ANC Pro",
    category: "Consumer Tech",
    image: headphoneImg,
    brand: "Aeris Sound Labs",
    lightingStyle: "Bioluminescent Cyan Rim Light",
    environment: "Anti-Gravity Minimalist Studio",
    renderEngine: "Flux.1 Pro + Lightroom CC",
    promptSnippet: "Commercial tech product photography of sleek matte black wireless headphones floating weightlessly against dark minimalist background, subtle glowing cyan sound wave rings",
    dimensions: "3840 x 2160 (8K UHD)",
    tags: ["Anti-Gravity", "Matte Carbon", "Sonic Waves", "Apple Aesthetic"]
  },
  {
    id: "prod-beverage",
    title: "Pulse Zero Hyper-Energy Can",
    category: "Beverage & FMCG",
    image: drinkImg,
    brand: "Pulse Nutrition Global",
    lightingStyle: "High-Speed Strobe Flash",
    environment: "Exploding Ice & Condensation",
    renderEngine: "Midjourney v6 + After Effects",
    promptSnippet: "Commercial product photography of a sleek matte black and electric blue energy beverage can covered in crisp ice condensation droplets bursting out of crystal clear ice cubes",
    dimensions: "3840 x 2160 (8K UHD)",
    tags: ["Condensation", "Ice Burst", "Action Shot", "Thumb-Stopper"]
  },
  {
    id: "prod-perfume",
    title: "Elysium No. 9 Celestial Flacon",
    category: "Haute Parfumerie",
    image: perfumeImg,
    brand: "Maison Elysium Paris",
    lightingStyle: "Prismatic Nebula Caustics",
    environment: "Black Mirror & Stardust Void",
    renderEngine: "Midjourney v6 + Topaz AI",
    promptSnippet: "Luxury commercial perfume ad of a geometric crystal perfume bottle resting on black polished mirror surface reflecting a starry nebula galaxy with glowing stardust particles",
    dimensions: "3840 x 2160 (8K UHD)",
    tags: ["Crystal Flacon", "Nebula", "Caustics", "Editorial Luxury"]
  }
];

export const aiVideoReels: AIVideoReel[] = [
  {
    id: "vid-nexus-hypercar",
    title: "Nexus Cyber-GT — Electric Hypercar Midnight Drive",
    brand: "Nexus Mobility Concepts",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
    posterUrl: "https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=1200&auto=format&fit=crop",
    duration: "0:24",
    model: "Runway Gen-3 Alpha",
    resolution: "4K UHD · 60 FPS",
    aspectRatio: "16:9",
    cameraMotion: "FPV Tracking Shot, low angle sweeping along wet asphalt with neon reflections",
    prompt: "Cinematic drone tracking shot following sleek futuristic electric hypercar speeding down neon rain-drenched Tokyo avenue, anamorphic lens flare, photorealistic 24fps",
    category: "Automotive Commercial",
    metrics: "4.8M Organic Views",
    tags: ["Automotive", "Runway Gen-3", "Anamorphic", "4K 60FPS"]
  },
  {
    id: "vid-chronos-splash",
    title: "Chronos Obsidian — Liquid Dynamics Watch Commercial",
    brand: "Chronos Swiss Horology",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    posterUrl: watchImg,
    duration: "0:15",
    model: "Runway Gen-3 + After Effects",
    resolution: "4K UHD · 60 FPS",
    aspectRatio: "16:9",
    cameraMotion: "Micro 360° Slow Orbit through suspended water droplets",
    prompt: "Extreme macro slow-motion 120fps, obsidian luxury timepiece emerging through crystalline liquid water vortex, caustics refractions, studio commercial lighting",
    category: "Luxury Product Spot",
    metrics: "2.4M Impressions",
    tags: ["Horology", "Liquid Physics", "Macro Slow-Mo", "Runway Gen-3"]
  },
  {
    id: "vid-aura-dew",
    title: "Aura Botanical — Pure Morning Dew Skin Commercial",
    brand: "Aura Botanical Skincare",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4",
    posterUrl: serumImg,
    duration: "0:12",
    model: "Kling AI 1.5",
    resolution: "4K UHD · 60 FPS",
    aspectRatio: "9:16",
    cameraMotion: "Smooth Dolly Zoom-In with ambient sunlight ray transitions",
    prompt: "Vertical commercial video, golden hour sunlight panning across frosted glass dropper bottle on wet river stone, dewdrop rolling down leaf in slow motion",
    category: "Beauty & D2C",
    metrics: "+42% Conversion Rate",
    tags: ["Kling AI 1.5", "Skincare", "9:16 Reel", "Beauty"]
  },
  {
    id: "vid-pulse-burst",
    title: "Pulse Zero — Kinetic Ice Shatter Ad Spot",
    brand: "Pulse Nutrition Global",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    posterUrl: drinkImg,
    duration: "0:14",
    model: "Runway Gen-3 Alpha",
    resolution: "4K UHD · 60 FPS",
    aspectRatio: "9:16",
    cameraMotion: "High-Speed Whip Pan with dynamic velocity ramping",
    prompt: "Dynamic high-energy beverage ad, aluminum can bursting out of freezing crystal ice with lightning sparks, rapid speed ramp to 1000fps slow motion",
    category: "Beverage Advertising",
    metrics: "+68% Engagement",
    tags: ["High Velocity", "Ice Explosion", "TikTok Hook", "Beverage"]
  },
  {
    id: "vid-elysium-nebula",
    title: "Elysium No. 9 — Celestial Fragrance Reveal",
    brand: "Maison Elysium Paris",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    posterUrl: perfumeImg,
    duration: "0:20",
    model: "Luma Dream Machine + Kling",
    resolution: "4K UHD · 60 FPS",
    aspectRatio: "16:9",
    cameraMotion: "Weightless Cosmic Floating Pan with rotational light sweep",
    prompt: "Cinematic perfume commercial, multifaceted crystal flacon floating in deep interstellar nebula, stardust particles swirling in zero gravity, ambient gold luminescence",
    category: "Haute Parfumerie",
    metrics: "1.8M Reach",
    tags: ["Luma Dream Machine", "Cosmic", "Perfume", "Cinematic"]
  },
  {
    id: "vid-aeris-spatial",
    title: "Aeris Spatial Audio — Anti-Gravity Soundscape",
    brand: "Aeris Sound Labs",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    posterUrl: headphoneImg,
    duration: "0:18",
    model: "Runway Gen-3 Alpha",
    resolution: "4K UHD · 60 FPS",
    aspectRatio: "1:1",
    cameraMotion: "Continuous 3D Axial Spin with radiating frequency rings",
    prompt: "Matte black noise-canceling headphones hovering in dark studio void, glowing cyan sound waves pulse outwards in sync with heavy sub-bass beat, seamless loop",
    category: "Tech Hardware",
    metrics: "+38% Pre-Orders",
    tags: ["Spatial Audio", "Seamless Loop", "Tech Ad", "Square Ad"]
  }
];

export const projectsData: Project[] = [
  {
    id: "lumina-hyper-watch",
    title: "Chronos Obsidian — Luxury AI Watch Campaign",
    category: "AI Product Ads",
    mediaType: "mixed",
    shortDescription: "Cinematic global ad campaign for a futuristic timepiece brand rendered with water-splash dynamics and obsidian crystal lighting.",
    fullDescription: "Developed the full visual identity and launch ad campaign for Chronos Obsidian. Utilized Midjourney v6 for pristine micro-mechanical details and custom texture mapping in Photoshop. Generated over 12 multi-format ad assets and video commercials achieving a 34% higher click-through rate compared to traditional 3D rendering pipelines.",
    image: watchImg,
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    videoDuration: "0:15",
    videoModel: "Runway Gen-3 Alpha + Midjourney v6",
    videoFps: 60,
    cameraMotion: "Micro 360° Slow Orbit through suspended water droplets",
    tools: ["Midjourney v6", "Runway Gen-3", "Photoshop CC", "Topaz Gigapixel AI"],
    metrics: "+34% CTR · 2.4M Impressions",
    client: "Chronos Swiss Horology",
    promptTechnique: "Macro lens 85mm f/1.4, luxury obsidian watch submerged in crystal liquid splash, volumetric god-rays, 8k octane render aesthetics",
    featured: true
  },
  {
    id: "aura-glow-skincare",
    title: "Aura Botanical — Organic Serum Staging & Video Reel",
    category: "AI Product Ads",
    mediaType: "mixed",
    shortDescription: "Zero-cost virtual photoshoot & video reel for an organic skincare line with morning dew lighting, floating botanical petals, and frosted glass realism.",
    fullDescription: "Created a comprehensive product showcase and vertical TikTok/Reel motion spot for Aura Botanical without physical sets. Accurately matched real bottle proportions and label typography onto ethereal organic nature backgrounds with simulated morning dew rolling down fresh eucalyptus leaves.",
    image: serumImg,
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4",
    videoDuration: "0:12",
    videoModel: "Kling AI 1.5 + Flux.1 Pro",
    videoFps: 60,
    cameraMotion: "Smooth Dolly Zoom-In with ambient sunlight ray transitions",
    tools: ["Flux.1 Pro", "Kling AI 1.5", "Photoshop", "Figma"],
    metrics: "100% Studio Cost Saved · +42% CTR",
    client: "Aura Botanical Skincare",
    promptTechnique: "Studio lighting, minimalist frosted glass dropper bottle on wet slate stone, fresh eucalyptus leaves, soft morning glow, hyper-realistic",
    featured: true
  },
  {
    id: "nexus-automotive-ad",
    title: "Nexus Cyber-GT — Electric Hypercar Commercial Spot",
    category: "AI Videos",
    mediaType: "video",
    shortDescription: "High-octane commercial video spot for an electric hypercar concept traversing neon rainy streets of Neo-Seoul with 60fps pacing.",
    fullDescription: "Produced a cinematic commercial video reveal for the concept electric hypercar. Combined synthetic vehicle motion with wet asphalt reflections, anamorphic lens flares, and thunderous synthetic sound design, driving rapid community excitement and viral reach.",
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=1200&auto=format&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
    videoDuration: "0:24",
    videoModel: "Runway Gen-3 Alpha",
    videoFps: 60,
    cameraMotion: "FPV Tracking Shot, low angle sweeping along wet asphalt with neon reflections",
    tools: ["Runway Gen-3", "Midjourney v6", "After Effects", "Premiere Pro"],
    metrics: "4.8M Viral Views on Instagram Reels",
    client: "Nexus Mobility Concepts",
    promptTechnique: "Hyper-realistic aerodynamic titanium sports car drifting on rain-slicked asphalt, neon city reflections, cinematic motion blur 24fps",
    featured: true
  },
  {
    id: "aeris-audio-headphone",
    title: "Aeris Spatial Audio — Next-Gen Acoustic Product Ad",
    category: "AI Product Ads",
    mediaType: "mixed",
    shortDescription: "Weightless floating composition demonstrating active noise cancellation through sonic soundwaves and matte carbon textures.",
    fullDescription: "Designed an Apple-style minimal product ad and motion loop showcasing spatial audio engineering. Visualized acoustic pressure waves through translucent glowing cyan rings surrounding the matte black carbon headphones.",
    image: headphoneImg,
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    videoDuration: "0:18",
    videoModel: "Runway Gen-3 Alpha + Flux.1 Pro",
    videoFps: 60,
    cameraMotion: "Continuous 3D Axial Spin with radiating frequency rings",
    tools: ["Flux.1 Pro", "Runway Gen-3", "Photoshop", "Lightroom"],
    metrics: "+42% Conversion Rate on Landing Page",
    client: "Aeris Sound Labs",
    promptTechnique: "Matte black wireless luxury headphones floating in anti-gravity void, subtle cyan neon soundwave halos, extreme texture detail",
    featured: true
  },
  {
    id: "pulse-energy-drink",
    title: "Pulse Zero — Extreme Ice-Burst Social Video Ad",
    category: "AI Videos",
    mediaType: "video",
    shortDescription: "High-intensity social media video spot and creative kit packed with shattering ice dynamics, condensation droplets, and speed ramping.",
    fullDescription: "Produced a high-converting video ad and creative kit for a beverage brand. Engineered to maximize retention in the first 0.5 seconds on TikTok and Instagram feeds with high-contrast explosive ice shatter dynamics.",
    image: drinkImg,
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    videoDuration: "0:14",
    videoModel: "Runway Gen-3 Alpha",
    videoFps: 60,
    cameraMotion: "High-Speed Whip Pan with dynamic velocity ramping",
    tools: ["Midjourney v6", "Runway Gen-3", "After Effects", "Photoshop"],
    metrics: "+68% Engagement Rate vs Industry Average",
    client: "Pulse Nutrition Global",
    promptTechnique: "Aluminum slim beverage can exploding out of crystal ice cubes, neon blue electricity arcs, macro water droplets, extreme action shot",
    featured: true
  },
  {
    id: "elysium-fragrance",
    title: "Elysium No. 9 — Celestial Perfume Campaign & Spot",
    category: "AI Product Ads",
    mediaType: "mixed",
    shortDescription: "Haute luxury perfume advertisement blending midnight starfields, glowing stardust nebula, and geometric crystal flacon bottle.",
    fullDescription: "Created a celestial advertising narrative and video commercial for luxury fragrance Elysium. Translated the fragrance notes (amber, bergamot, starlight) into visible atmospheric luminescence and swirling galactic caustics.",
    image: perfumeImg,
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    videoDuration: "0:20",
    videoModel: "Luma Dream Machine + Midjourney v6",
    videoFps: 60,
    cameraMotion: "Weightless Cosmic Floating Pan with rotational light sweep",
    tools: ["Midjourney v6", "Luma Dream Machine", "Photoshop", "Topaz AI"],
    metrics: "1.8M Reach · 9.4% Ad Click Rate",
    client: "Maison Elysium Paris",
    promptTechnique: "Crystal perfume bottle resting on black mirror water under starry night sky with glowing nebula dust, ultra-luxury aesthetic",
    featured: true
  },
  {
    id: "future-cinema-festival",
    title: "Cybernetic Genesis — Sci-Fi Film Festival Poster",
    category: "Posters",
    mediaType: "image",
    shortDescription: "Minimalist brutalist typography meets surreal AI humanoid art for the 2025 International AI Film Festival.",
    fullDescription: "Designed the official poster series for the Cybernetic Genesis Film Festival. Merged generative synthetic human figures with precise Swiss typographic hierarchy to celebrate the intersection of cinema and machine intelligence.",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=1200&auto=format&fit=crop",
    tools: ["Midjourney v6", "Illustrator", "Photoshop"],
    metrics: "Selected as Official Festival Key Visual",
    client: "Neo-Tokyo Film Guild",
    promptTechnique: "Surreal chrome android sculpture emerging from liquid mercury, stark high-contrast studio shadows, David Fincher lighting, 300DPI aesthetic",
    featured: false
  },
  {
    id: "solaris-energy-identity",
    title: "Solaris AI — Generative Energy Brand Identity",
    category: "Brand Identity",
    mediaType: "image",
    shortDescription: "Complete brand visual architecture and generative dynamic logo system for a clean-tech AI startup.",
    fullDescription: "Crafted the brand marks, typography system, color palettes, and social media visual guidelines. Incorporated generative solar flare geometries that scale seamlessly from app icons to building signage.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop",
    tools: ["Illustrator", "Figma", "Midjourney v6"],
    metrics: "Complete 45-Page Brand Design System",
    client: "Solaris Clean Energy Corp",
    promptTechnique: "Abstract generative geometric solar energy rings, iridescence, minimalist gradient on deep void background, vector precision",
    featured: false
  },
  {
    id: "vogue-ai-fashion",
    title: "Metamorphosis — Digital Haute Couture Series",
    category: "AI Visuals",
    mediaType: "image",
    shortDescription: "Experimental editorial series exploring fluid organic fabrics woven from bioluminescent mycelium and iridescent silk.",
    fullDescription: "A fine art visual study exploring the future of sustainable haute couture. Exhibited digitally across design publications and featured on curated digital art channels.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop",
    tools: ["Midjourney v6", "Photoshop", "Lightroom"],
    metrics: "Featured in Digital Art & Fashion Week",
    client: "Personal Conceptual Series",
    promptTechnique: "High fashion editorial portrait, model wearing liquid glass garment with iridescent optical refraction, soft diffused studio lighting, Vogue Italia style",
    featured: true
  },
  {
    id: "zenith-architectural-poster",
    title: "Zenith Biophilic — Futuristic Architecture Poster",
    category: "Posters",
    mediaType: "image",
    shortDescription: "Architectural exhibition poster featuring organic curved megastructures integrated with lush vertical forests.",
    fullDescription: "Designed for an international architectural symposium. Highlights the future of biophilic sustainable skyscrapers designed via algorithmic AI architectural modeling.",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop",
    tools: ["Midjourney v6", "Illustrator", "InDesign"],
    metrics: "Printed & Exhibited in 14 Architecture Schools",
    client: "Biophilic Urban Design Forum",
    promptTechnique: "Parametric Zaha Hadid inspired spiral tower enveloped in lush vertical rainforest, golden hour architectural rendering, clean typography",
    featured: false
  },
  {
    id: "synapse-ai-identity",
    title: "Synapse Labs — Cognitive Tech Brand Suite",
    category: "Brand Identity",
    mediaType: "image",
    shortDescription: "Visual brand system comprising dynamic neural logos, holographic stationery, and executive presentation visuals.",
    fullDescription: "Designed an authoritative yet visionary identity for an AI enterprise infrastructure company. Built responsive logos that morph depending on the product context.",
    image: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=1200&auto=format&fit=crop",
    tools: ["Figma", "Illustrator", "Midjourney v6"],
    metrics: "Raised $4.2M Seed Round with Pitch Identity",
    client: "Synapse Cognitive Systems",
    promptTechnique: "Minimalist glowing neural node vector logo, gradient violet to cyan, glass card stationery mockup, high-end branding",
    featured: false
  },
  {
    id: "quantum-realm-visual",
    title: "Quantum Dimensions — Infinite Horizons Visual",
    category: "AI Visuals",
    mediaType: "image",
    shortDescription: "Surreal visual exploration of higher spatial dimensions, glowing hyper-torus geometry, and cosmic reflections.",
    fullDescription: "Conceptual artwork representing multi-dimensional physics. Commissioned for the cover of an AI & Quantum Computing whitepaper.",
    image: "https://images.unsplash.com/photo-1507499739999-097706ad8914?q=80&w=1200&auto=format&fit=crop",
    tools: ["Midjourney v6", "Photoshop", "Lightroom"],
    metrics: "Over 50,000 Wallpaper Downloads",
    client: "Quantum Horizons Research",
    promptTechnique: "Intricate glowing quantum singularity torus with prismatic color refraction, floating in deep velvet space, mathematical perfection",
    featured: false
  }
];

export const achievementsData: Achievement[] = [
  {
    id: "cert-prompt-mastery",
    title: "Certified AI Creative Director & Prompt Architect",
    issuer: "Global AI Creative Institute",
    year: "2025",
    type: "certification",
    description: "Honored for mastering multi-model prompt syntax, LoRA fine-tuning, commercial controlnet pipelines, and ethical AI creative workflows.",
    badgeText: "Gold Honor",
    iconName: "Award"
  },
  {
    id: "award-behance-featured",
    title: "Behance Curated Gallery — Best in AI Marketing",
    issuer: "Behance AI Curators",
    year: "2025",
    type: "award",
    description: "Recognized in the top 1% of international AI advertising campaigns for the Chronos Obsidian luxury commercial project.",
    badgeText: "Curator Pick",
    iconName: "Trophy"
  },
  {
    id: "award-ad-performance",
    title: "Top Performance Creative of the Year (E-Commerce)",
    issuer: "Growth & D2C Marketing Summit",
    year: "2024",
    type: "award",
    description: "Awarded for delivering an average 3.2x ROAS boost for D2C skincare and consumer electronics brands through AI-generated creative variations.",
    badgeText: "3.2x ROAS Benchmark",
    iconName: "TrendingUp"
  },
  {
    id: "highlight-speaking",
    title: "Keynote Speaker: 'The Generative Creative Pipeline'",
    issuer: "Design & AI Summit India",
    year: "2024",
    type: "highlight",
    description: "Trained over 500+ traditional graphic designers and agency marketers on integrating Midjourney, Runway, and Kling into enterprise commercial work.",
    badgeText: "500+ Attendees",
    iconName: "Mic"
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: "test-1",
    name: "Vikram Malhotra",
    role: "Head of Growth & Marketing",
    company: "Aura Botanical D2C",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
    feedback: "Soumya cut our product launch visual budget by 80% while delivering visual fidelity that exceeded our previous $30k physical photoshoots. The CTR on our Meta ad sets jumped by 42% within the first week.",
    rating: 5,
    projectTag: "Product Advertising"
  },
  {
    id: "test-2",
    name: "Elena Rostova",
    role: "Creative Director",
    company: "Vanguard Studio Berlin",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop",
    feedback: "Working with Soumya was an absolute game-changer. His ability to translate complex conceptual briefs into breathtaking, photorealistic AI assets with perfect brand typography is world-class.",
    rating: 5,
    projectTag: "AI Advertising Campaigns"
  },
  {
    id: "test-3",
    name: "Arjun Singhania",
    role: "Founder & CEO",
    company: "Synapse AI Labs",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    feedback: "Soumya built our entire brand identity, pitch deck visuals, and launch video using AI in just 10 days. The investors at our seed round specifically complimented how modern and premium our visuals looked.",
    rating: 5,
    projectTag: "Brand Identity"
  }
];
