import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight } from 'lucide-react';

// ─── Design Tokens ─────────────────────────────────────────────────────────────
const FONT = "'Inter', 'SF Pro Display', system-ui, -apple-system, sans-serif";
const MONO = "'SF Mono', 'Menlo', 'Monaco', monospace";
const C = {
  bg: '#FFFFFF',
  bgAlt: '#F5F5F7',
  bgCard: 'rgba(255,255,255,0.72)',
  surface: '#FBFBFD',
  border: '#D2D2D7',
  borderSubtle: '#E8E8ED',
  text: '#1D1D1F',
  textSecondary: '#6E6E73',
  textTertiary: '#A1A1A6',
  blue: '#0066CC',
  blueLight: '#2997FF',
  white: '#FFFFFF'
};

// ─── Data ─────────────────────────────────────────────────────────────────────
const carouselItems = [{
  id: 'c1',
  title: "The Alchemist's Garden",
  tagline: 'Breathtaking environments at your command',
  video: 'https://videos.pexels.com/video-files/3129671/3129671-uhd_2560_1440_30fps.mp4',
  poster: 'https://images.pexels.com/videos/3129671/pictures/preview-0.jpg',
  badge: 'NEW',
  index: '01'
}, {
  id: 'c2',
  title: 'Selected Works from the Last Moon',
  tagline: 'Cinematic storytelling, redefined',
  video: 'https://videos.pexels.com/video-files/856029/856029-hd_1920_1080_25fps.mp4',
  poster: 'https://images.pexels.com/videos/856029/pictures/preview-0.jpg',
  badge: 'FEATURED',
  index: '02'
}, {
  id: 'c3',
  title: 'Otherworldly Places on Earth',
  tagline: 'Reality, elevated beyond imagination',
  video: 'https://videos.pexels.com/video-files/854669/854669-hd_1920_1080_30fps.mp4',
  poster: 'https://images.pexels.com/videos/854669/pictures/preview-0.jpg',
  badge: '',
  index: '03'
}, {
  id: 'c4',
  title: 'Visualizing Distorted Sound',
  tagline: 'Where audio meets visual poetry',
  video: 'https://videos.pexels.com/video-files/1093662/1093662-hd_1920_1080_30fps.mp4',
  poster: 'https://images.pexels.com/videos/1093662/pictures/preview-0.jpg',
  badge: 'PRO',
  index: '04'
}, {
  id: 'c5',
  title: 'Celestial Manuscript',
  tagline: 'The cosmos captured in a single frame',
  video: 'https://videos.pexels.com/video-files/3571264/3571264-uhd_2560_1440_30fps.mp4',
  poster: 'https://images.pexels.com/videos/3571264/pictures/preview-0.jpg',
  badge: 'NEW',
  index: '05'
}, {
  id: 'c6',
  title: 'The Archive Unveiled',
  tagline: 'Discover hidden creative dimensions',
  video: 'https://videos.pexels.com/video-files/5752729/5752729-uhd_2560_1440_30fps.mp4',
  poster: 'https://images.pexels.com/videos/5752729/pictures/preview-0.jpg',
  badge: '',
  index: '06'
}, {
  id: 'c7',
  title: 'Vermillion Dreams',
  tagline: 'Vivid, saturated, unforgettable',
  video: 'https://videos.pexels.com/video-files/3048163/3048163-hd_1920_1080_25fps.mp4',
  poster: 'https://images.pexels.com/videos/3048163/pictures/preview-0.jpg',
  badge: 'BETA',
  index: '07'
}, {
  id: 'c8',
  title: 'Emerald Codex',
  tagline: 'Ancient wisdom, futurist visuals',
  video: 'https://videos.pexels.com/video-files/2169880/2169880-uhd_2560_1440_30fps.mp4',
  poster: 'https://images.pexels.com/videos/2169880/pictures/preview-0.jpg',
  badge: '',
  index: '08'
}] as const;
type CarouselItem = (typeof carouselItems)[number];
const features = [{
  id: 'f1',
  title: 'Write a Prompt',
  description: 'Describe your vision in natural language. The more detail you give, the more refined the output.',
  icon: '✦'
}, {
  id: 'f2',
  title: 'Choose a Model',
  description: 'Select from 20 state-of-the-art AI models. Each excels in different styles and mediums.',
  icon: '◈'
}, {
  id: 'f3',
  title: 'Download & Share',
  description: 'Your creation is ready in seconds. Download in full resolution or share directly to any platform.',
  icon: '◎'
}] as const;
const navItems = [{
  id: 'n1',
  label: 'Explore'
}, {
  id: 'n2',
  label: 'Create'
}, {
  id: 'n3',
  label: 'Community'
}, {
  id: 'n4',
  label: 'Pricing'
}, {
  id: 'n5',
  label: 'About'
}] as {
  id: string;
  label: string;
}[];

// ─── Card Component ────────────────────────────────────────────────────────────
const CarouselCard = ({
  item,
  isActive
}: {
  item: CarouselItem;
  isActive: boolean;
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoError, setVideoError] = useState(false);
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.load();
    const onCanPlay = () => {
      setVideoReady(true);
      vid.play().catch(() => {});
    };
    vid.addEventListener('canplay', onCanPlay);
    return () => vid.removeEventListener('canplay', onCanPlay);
  }, []);
  return <div className="relative flex-shrink-0 overflow-hidden" style={{
    width: '320px',
    height: '420px',
    borderRadius: '24px',
    border: `1px solid ${isActive ? C.border : C.borderSubtle}`,
    boxShadow: isActive ? '0 20px 60px rgba(0,0,0,0.12), 0 4px 16px rgba(0,0,0,0.06)' : '0 4px 20px rgba(0,0,0,0.06)',
    background: C.bgCard,
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    transition: 'box-shadow 0.4s ease, transform 0.4s ease',
    transform: isActive ? 'scale(1.02)' : 'scale(1)'
  }}>
      {/* Media */}
      <div className="absolute inset-0 overflow-hidden" style={{
      borderRadius: '24px'
    }}>
        <img src={item.poster} alt={item.title} className="absolute inset-0 w-full h-full object-cover" style={{
        opacity: videoReady ? 0 : 1,
        transition: 'opacity 0.6s ease'
      }} />
        {!videoError && <video ref={videoRef} src={item.video} className="absolute inset-0 w-full h-full object-cover" autoPlay loop muted playsInline preload="none" onError={() => setVideoError(true)} style={{
        opacity: videoReady ? 1 : 0,
        transition: 'opacity 0.6s ease'
      }} />}
        {/* Gradient overlay */}
        <div className="absolute inset-0" style={{
        background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.1) 50%, transparent 100%)',
        borderRadius: '24px'
      }} />
      </div>

      {/* Badge */}
      {item.badge && <div className="absolute top-4 left-4 z-10" style={{
      background: 'rgba(255,255,255,0.18)',
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      border: '1px solid rgba(255,255,255,0.3)',
      borderRadius: '20px',
      padding: '4px 10px'
    }}>
          <span style={{
        fontFamily: FONT,
        fontSize: '10px',
        fontWeight: 600,
        color: C.white,
        letterSpacing: '0.08em'
      }}>
            {item.badge}
          </span>
        </div>}

      {/* Index */}
      <div className="absolute top-4 right-4 z-10">
        <span style={{
        fontFamily: MONO,
        fontSize: '11px',
        color: 'rgba(255,255,255,0.5)',
        letterSpacing: '0.1em'
      }}>
          {item.index}
        </span>
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
        <h3 style={{
        fontFamily: FONT,
        fontSize: '16px',
        fontWeight: 600,
        color: C.white,
        lineHeight: 1.3,
        marginBottom: '4px',
        letterSpacing: '-0.01em'
      }}>
          {item.title}
        </h3>
        <p style={{
        fontFamily: FONT,
        fontSize: '12px',
        color: 'rgba(255,255,255,0.65)',
        lineHeight: 1.5,
        letterSpacing: '0'
      }}>
          {item.tagline}
        </p>
      </div>
    </div>;
};

// ─── Infinite Auto-Scroll Carousel (Right to Left) ────────────────────────────
const CARD_W = 320;
const GAP = 16;
const SPEED = 0.5; // pixels per frame

const FlatScrollCarousel = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<number>(0);
  const [paused, setPaused] = useState(false);
  const offsetRef = useRef(0);

  const singleSetWidth = carouselItems.length * (CARD_W + GAP);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const animate = () => {
      if (!paused) {
        offsetRef.current += SPEED;
        if (offsetRef.current >= singleSetWidth) {
          offsetRef.current -= singleSetWidth;
        }
        track.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
      }
      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, [paused, singleSetWidth]);

  const doubled = [...carouselItems, ...carouselItems];

  return (
    <div
      className="relative w-full overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        ref={trackRef}
        className="flex"
        style={{
          gap: `${GAP}px`,
          paddingLeft: '24px',
          willChange: 'transform',
        }}
      >
        {doubled.map((item, i) => (
          <div key={`${item.id}-${i}`} style={{ flexShrink: 0 }}>
            <CarouselCard item={item} isActive={false} />
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Main Export ───────────────────────────────────────────────────────────────
export const RenaissancePixelCarousel = () => {
  return <section className="relative w-full overflow-hidden" style={{
    backgroundColor: C.bg
  }}>
      {/* Navigation */}
      <motion.nav initial={{
      opacity: 0,
      y: -8
    }} animate={{
      opacity: 1,
      y: 0
    }} transition={{
      duration: 0.5,
      ease: 'easeOut'
    }} className="relative z-30 flex items-center justify-between px-6 md:px-12 py-5" style={{
      borderBottom: `1px solid ${C.borderSubtle}`
    }}>
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div style={{
          width: '28px',
          height: '28px',
          borderRadius: '8px',
          background: C.text,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
            <span style={{
            fontFamily: FONT,
            color: C.white,
            fontSize: '12px',
            fontWeight: 700
          }}>V</span>
          </div>
          <span style={{
          fontFamily: FONT,
          color: C.text,
          fontWeight: 600,
          fontSize: '16px',
          letterSpacing: '-0.02em'
        }}>
            Vinci Lab
          </span>
        </div>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-7">
          {navItems.map(item => <a key={item.id} href="#" style={{
          fontFamily: FONT,
          fontSize: '14px',
          fontWeight: 400,
          color: C.textSecondary,
          textDecoration: 'none',
          transition: 'color 0.2s ease'
        }} onMouseEnter={e => e.currentTarget.style.color = C.text} onMouseLeave={e => e.currentTarget.style.color = C.textSecondary}>
              {item.label}
            </a>)}
        </div>

        {/* CTA */}
        <button style={{
        fontFamily: FONT,
        fontSize: '14px',
        fontWeight: 500,
        color: C.white,
        background: C.text,
        border: 'none',
        borderRadius: '980px',
        padding: '8px 18px',
        cursor: 'pointer',
        letterSpacing: '-0.01em'
      }}>
          Get started
        </button>
      </motion.nav>

      {/* Hero Text */}
      <div className="relative z-10 flex flex-col items-center text-center px-6" style={{
      paddingTop: '80px',
      paddingBottom: '56px'
    }}>
        {/* Eyebrow */}
        <motion.div initial={{
        opacity: 0,
        y: 8
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.5
      }} style={{
        fontFamily: FONT,
        fontSize: '13px',
        fontWeight: 500,
        color: C.blue,
        letterSpacing: '0.01em',
        marginBottom: '16px'
      }}>
          Studio Light — AI Creative Platform
        </motion.div>

        {/* Heading */}
        <motion.h1 initial={{
        opacity: 0,
        y: 24
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.7,
        ease: 'easeOut',
        delay: 0.08
      }} style={{
        fontFamily: FONT,
        color: C.text,
        lineHeight: 1.06,
        letterSpacing: '-0.035em',
        fontWeight: 700,
        fontSize: 'clamp(2.4rem, 6vw, 4.5rem)',
        maxWidth: '780px',
        marginBottom: '24px'
      }}>
          <span>Create stunning</span>
          <br />
          <span style={{
          color: C.textSecondary
        }}>videos and images</span>
          <br />
          <span>on demand.</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p initial={{
        opacity: 0,
        y: 16
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.6,
        delay: 0.18,
        ease: 'easeOut'
      }} style={{
        fontFamily: FONT,
        color: C.textSecondary,
        fontWeight: 400,
        letterSpacing: '-0.01em',
        lineHeight: '1.6',
        fontSize: '18px',
        maxWidth: '480px',
        marginBottom: '36px'
      }}>
          One platform, 20 state-of-the-art AI models. Luma, Kling, Veo, Flux — generate anything you imagine.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div initial={{
        opacity: 0,
        y: 16
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.6,
        delay: 0.3,
        ease: 'easeOut'
      }} className="flex items-center gap-4 flex-wrap justify-center">
          <button style={{
          fontFamily: FONT,
          fontSize: '16px',
          fontWeight: 500,
          color: C.white,
          background: C.text,
          border: 'none',
          borderRadius: '980px',
          padding: '14px 28px',
          cursor: 'pointer',
          letterSpacing: '-0.01em',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          boxShadow: '0 2px 12px rgba(0,0,0,0.15)'
        }}>
            <span>Generate Image</span>
            <ArrowRight style={{
            width: '16px',
            height: '16px'
          }} />
          </button>
          <a href="#" style={{
          fontFamily: FONT,
          fontSize: '16px',
          fontWeight: 500,
          color: C.blue,
          textDecoration: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '4px'
        }}>
            <span>View archive</span>
            <ChevronRight style={{
            width: '16px',
            height: '16px'
          }} />
          </a>
        </motion.div>
      </div>

      {/* Carousel */}
      <motion.div initial={{
      opacity: 0,
      y: 32
    }} animate={{
      opacity: 1,
      y: 0
    }} transition={{
      duration: 0.8,
      delay: 0.45,
      ease: 'easeOut'
    }} className="relative z-10" style={{
      paddingBottom: '24px'
    }}>
        <FlatScrollCarousel />
      </motion.div>

      {/* Feature Highlights */}
      <div style={{
      background: C.bgAlt,
      borderTop: `1px solid ${C.borderSubtle}`,
      borderBottom: `1px solid ${C.borderSubtle}`,
      padding: '64px 24px'
    }}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-0" style={{
        borderRadius: '18px',
        overflow: 'hidden'
      }}>
          {features.map((feature, i) => <motion.div key={feature.id} initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.5,
          delay: i * 0.1
        }} className="flex flex-col items-center text-center p-10" style={{
          background: C.white,
          borderRight: i < features.length - 1 ? `1px solid ${C.borderSubtle}` : 'none'
        }}>
              <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            background: C.bgAlt,
            border: `1px solid ${C.borderSubtle}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '20px',
            fontSize: '20px'
          }}>
                <span>{feature.icon}</span>
              </div>
              <h3 style={{
            fontFamily: FONT,
            fontSize: '16px',
            fontWeight: 600,
            color: C.text,
            letterSpacing: '-0.02em',
            marginBottom: '10px',
            lineHeight: 1.2
          }}>
                {feature.title}
              </h3>
              <p style={{
            fontFamily: FONT,
            fontSize: '14px',
            color: C.textSecondary,
            lineHeight: 1.6,
            fontWeight: 400,
            letterSpacing: '-0.005em',
            maxWidth: '240px'
          }}>
                {feature.description}
              </p>
            </motion.div>)}
        </div>
      </div>
    </section>;
};