import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react';
import { RenaissancePixelCarousel } from './RenaissancePixelCarousel';

// ─── Design Tokens ─────────────────────────────────────────────────────────────
const FONT = "'Inter', 'SF Pro Display', system-ui, -apple-system, sans-serif";
const MONO = "'SF Mono', 'Menlo', 'Monaco', monospace";
const C = {
  bg: '#FFFFFF',
  bgAlt: '#F5F5F7',
  bgCard: 'rgba(255,255,255,0.8)',
  bgDeep: '#FBFBFD',
  surface: '#E8E8ED',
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

const FEATURE_CARDS = [{
  id: 'fc1',
  label: 'NEW',
  title: 'Soul Cast',
  subtitle: 'Build your perfect movie cast in Soul Cinema Studio.',
  image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&h=420&fit=crop',
  tag: 'CHARACTER'
}, {
  id: 'fc2',
  label: 'PREVIEW',
  title: 'Cinema Studio',
  subtitle: 'Create film-style images with cinematic lighting and color.',
  image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600&h=420&fit=crop',
  tag: 'IMAGE'
}, {
  id: 'fc3',
  label: 'NEW',
  title: 'Vinci Audio',
  subtitle: 'Voice synthesis, multilingual localization. Eleven Labs, VibeVoice.',
  image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=600&h=420&fit=crop',
  tag: 'AUDIO'
}, {
  id: 'fc4',
  label: 'PRO',
  title: 'Flux Ultra 2',
  subtitle: 'Pro-level quality at flash speed with subject consistency.',
  image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=420&fit=crop',
  tag: 'IMAGE'
}, {
  id: 'fc5',
  label: 'BETA',
  title: 'Moodboard',
  subtitle: 'Define your style, tone, and creative direction with references.',
  image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=600&h=420&fit=crop',
  tag: 'TOOL'
}];
const TRENDING_WORKS = [{
  id: 'tw1',
  title: 'BLADE.',
  author: 'paperwolf',
  views: '25,128',
  image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&h=560&fit=crop',
  wide: true
}, {
  id: 'tw2',
  title: 'Mylo the Many',
  author: 'charming_computer',
  views: '16,990',
  image: 'https://images.unsplash.com/photo-1549490349-8643362247b5?w=400&h=560&fit=crop',
  wide: false
}, {
  id: 'tw3',
  title: 'HAVE FUN!',
  author: 'craneofilms',
  views: '56,288',
  image: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=400&h=560&fit=crop',
  wide: false
}, {
  id: 'tw4',
  title: 'In Despair',
  author: 'jaemin_yoo',
  views: '112,987',
  image: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=400&h=560&fit=crop',
  wide: false
}];
const CREATE_TOOLS = [{
  id: 'ct1',
  label: 'Create Image',
  tag: '',
  image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=320&h=400&fit=crop'
}, {
  id: 'ct2',
  label: 'Create Video',
  tag: '',
  image: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=320&h=400&fit=crop'
}, {
  id: 'ct3',
  label: 'Soul Cinema',
  tag: 'NEW',
  image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=320&h=400&fit=crop'
}, {
  id: 'ct4',
  label: 'Kling 3.0',
  tag: 'NEW',
  image: 'https://images.unsplash.com/photo-1574182245530-967d9b3831af?w=320&h=400&fit=crop'
}, {
  id: 'ct5',
  label: 'Moodboard',
  tag: 'NEW',
  image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=320&h=400&fit=crop'
}, {
  id: 'ct6',
  label: 'Soul ID',
  tag: '',
  image: 'https://images.unsplash.com/photo-1604871000636-074fa5117945?w=320&h=400&fit=crop'
}, {
  id: 'ct7',
  label: 'Flux Ultra 2',
  tag: 'NEW',
  image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=320&h=400&fit=crop'
}];
const TOP_CHOICE_TOOLS = [{
  id: 'tc1',
  label: 'Flux Ultra Pro',
  desc: 'Best 4K image model ever',
  image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=360&h=440&fit=crop',
  badge: ''
}, {
  id: 'tc2',
  label: 'Kling 3.0 Motion',
  desc: 'Precise control of character actions',
  image: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=360&h=440&fit=crop',
  badge: ''
}, {
  id: 'tc3',
  label: 'AI Influencer',
  desc: 'Create viral characters',
  image: 'https://images.unsplash.com/photo-1604871000636-074fa5117945?w=360&h=440&fit=crop',
  badge: ''
}, {
  id: 'tc4',
  label: 'Skin Enhancer',
  desc: 'Natural, realistic skin textures',
  image: 'https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?w=360&h=440&fit=crop',
  badge: 'PRO'
}, {
  id: 'tc5',
  label: 'Kling 2.6',
  desc: 'Cinematic videos with audio',
  image: 'https://images.unsplash.com/photo-1574182245530-967d9b3831af?w=360&h=440&fit=crop',
  badge: ''
}, {
  id: 'tc6',
  label: 'Angles 2.0',
  desc: 'Generate any angle view for any image',
  image: 'https://images.unsplash.com/photo-1549490349-8643362247b5?w=360&h=440&fit=crop',
  badge: 'PRO'
}];
const SOUL_GALLERY = [{
  id: 'sg1',
  src: 'https://images.unsplash.com/photo-1604871000636-074fa5117945?w=400&h=520&fit=crop',
  alt: 'Fashion portrait with dramatic lighting'
}, {
  id: 'sg2',
  src: 'https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?w=400&h=520&fit=crop',
  alt: 'Cosmic nebula in deep blue'
}, {
  id: 'sg3',
  src: 'https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=400&h=520&fit=crop',
  alt: 'Iridescent mineral texture'
}, {
  id: 'sg4',
  src: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=400&h=520&fit=crop',
  alt: 'Fluid color abstraction'
}, {
  id: 'sg5',
  src: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=400&h=520&fit=crop',
  alt: 'Abstract golden forms'
}, {
  id: 'sg6',
  src: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=400&h=520&fit=crop',
  alt: 'Neon light trails'
}];
const MIXED_MEDIA_TAGS = [{
  id: 'mm1',
  label: 'Layer Mixed Media'
}, {
  id: 'mm2',
  label: 'Sketch'
}, {
  id: 'mm3',
  label: 'Canvas'
}, {
  id: 'mm4',
  label: 'Flash Comic'
}, {
  id: 'mm5',
  label: 'Overexposed'
}, {
  id: 'mm6',
  label: 'Paper'
}, {
  id: 'mm7',
  label: 'Noir'
}, {
  id: 'mm8',
  label: 'Particles'
}, {
  id: 'mm9',
  label: 'Hand Paint'
}, {
  id: 'mm10',
  label: 'Toxic'
}, {
  id: 'mm11',
  label: 'Ultraviolet'
}, {
  id: 'mm12',
  label: 'Acid'
}, {
  id: 'mm13',
  label: 'Comic'
}, {
  id: 'mm14',
  label: 'Multiverse'
}, {
  id: 'mm15',
  label: 'Origami'
}];
const MIXED_MEDIA_GALLERY = [{
  id: 'mg1',
  src: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=360&h=360&fit=crop',
  alt: 'Abstract dark architecture'
}, {
  id: 'mg2',
  src: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=360&h=360&fit=crop',
  alt: 'Classical sculpture detail'
}, {
  id: 'mg3',
  src: 'https://images.unsplash.com/photo-1574182245530-967d9b3831af?w=360&h=360&fit=crop',
  alt: 'Abstract color burst'
}, {
  id: 'mg4',
  src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=360&h=360&fit=crop',
  alt: 'Amber luminous geometry'
}, {
  id: 'mg5',
  src: 'https://images.unsplash.com/photo-1549490349-8643362247b5?w=360&h=360&fit=crop',
  alt: 'Monochromatic portrait'
}, {
  id: 'mg6',
  src: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=360&h=360&fit=crop',
  alt: 'Swirling abstract forms'
}, {
  id: 'mg7',
  src: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=360&h=360&fit=crop',
  alt: 'Neon streaks motion'
}, {
  id: 'mg8',
  src: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=360&h=360&fit=crop',
  alt: 'Fluid purple abstraction'
}, {
  id: 'mg9',
  src: 'https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=360&h=360&fit=crop',
  alt: 'Mineral close-up iridescent'
}, {
  id: 'mg10',
  src: 'https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?w=360&h=360&fit=crop',
  alt: 'Nebula cosmic deep violet'
}];
const VISUAL_FX_TAGS = [{
  id: 'vt1',
  label: 'Raven Transition'
}, {
  id: 'vt2',
  label: 'Air Bending'
}, {
  id: 'vt3',
  label: 'Animalization'
}, {
  id: 'vt4',
  label: 'Water Bending'
}, {
  id: 'vt5',
  label: 'Earth Wave'
}, {
  id: 'vt6',
  label: 'Giant Grab'
}, {
  id: 'vt7',
  label: 'Shadow Smoke'
}, {
  id: 'vt8',
  label: 'Splash Transition'
}, {
  id: 'vt9',
  label: 'Firelava'
}, {
  id: 'vt10',
  label: 'Explosion'
}, {
  id: 'vt11',
  label: 'Flame On'
}, {
  id: 'vt12',
  label: 'Melt Transition'
}, {
  id: 'vt13',
  label: 'Train Rush'
}];
const VISUAL_FX_GALLERY = [{
  id: 'vg1',
  src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=360&h=360&fit=crop',
  alt: 'Amber fire effect'
}, {
  id: 'vg2',
  src: 'https://images.unsplash.com/photo-1574182245530-967d9b3831af?w=360&h=360&fit=crop',
  alt: 'Color burst visual effect'
}, {
  id: 'vg3',
  src: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=360&h=360&fit=crop',
  alt: 'Dark architecture transition'
}, {
  id: 'vg4',
  src: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=360&h=360&fit=crop',
  alt: 'Sculpture transformation'
}, {
  id: 'vg5',
  src: 'https://images.unsplash.com/photo-1549490349-8643362247b5?w=360&h=360&fit=crop',
  alt: 'Portrait visual effect'
}, {
  id: 'vg6',
  src: 'https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?w=360&h=360&fit=crop',
  alt: 'Cosmic animation effect'
}, {
  id: 'vg7',
  src: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=360&h=360&fit=crop',
  alt: 'Light trace visual'
}, {
  id: 'vg8',
  src: 'https://images.unsplash.com/photo-1604871000636-074fa5117945?w=360&h=360&fit=crop',
  alt: 'Character transition effect'
}];
const EXPLORE_TAGS = [{
  id: 'et1',
  label: 'Cinema Studio'
}, {
  id: 'et2',
  label: 'Visual Effects'
}, {
  id: 'et3',
  label: 'Vinci Soul'
}, {
  id: 'et4',
  label: 'Vinci Apps'
}, {
  id: 'et5',
  label: 'Kling 3.0 Master'
}, {
  id: 'et6',
  label: 'Camera Controls'
}, {
  id: 'et7',
  label: 'Viral'
}, {
  id: 'et8',
  label: 'Action Movements'
}, {
  id: 'et9',
  label: 'Commercial'
}, {
  id: 'et10',
  label: 'MiniMax Hailuo'
}, {
  id: 'et11',
  label: 'Community'
}, {
  id: 'et12',
  label: 'Flux Kontext'
}, {
  id: 'et13',
  label: 'GPT Image'
}, {
  id: 'et14',
  label: 'Google Veo3'
}, {
  id: 'et15',
  label: 'Kling Avatars'
}, {
  id: 'et16',
  label: 'Sora 2'
}, {
  id: 'et17',
  label: 'Product Placement'
}, {
  id: 'et18',
  label: 'Edit Image'
}, {
  id: 'et19',
  label: 'Multi Reference'
}, {
  id: 'et20',
  label: 'Upscale'
}, {
  id: 'et21',
  label: 'YouTube Shorts'
}, {
  id: 'et22',
  label: 'Instagram Reels'
}, {
  id: 'et23',
  label: 'Kling o1'
}, {
  id: 'et24',
  label: 'Nano Banana Pro'
}];
const FOOTER_COLS = [{
  id: 'fca',
  heading: 'Vinci Lab',
  items: [{
    id: 'fi1',
    label: 'About'
  }, {
    id: 'fi2',
    label: 'Trust'
  }, {
    id: 'fi3',
    label: 'Careers'
  }, {
    id: 'fi4',
    label: 'Contact'
  }, {
    id: 'fi5',
    label: 'Pricing'
  }, {
    id: 'fi6',
    label: 'Apps'
  }, {
    id: 'fi7',
    label: 'Blog'
  }, {
    id: 'fi8',
    label: 'Discord'
  }]
}, {
  id: 'fcb',
  heading: 'Image',
  items: [{
    id: 'fi9',
    label: 'Create Image'
  }, {
    id: 'fi10',
    label: 'AI Image'
  }, {
    id: 'fi11',
    label: 'Soul ID Character'
  }, {
    id: 'fi12',
    label: 'Draw to Edit'
  }, {
    id: 'fi13',
    label: 'Fashion Factory'
  }, {
    id: 'fi14',
    label: 'Image Upscale'
  }, {
    id: 'fi15',
    label: 'Flux Pro'
  }, {
    id: 'fi16',
    label: 'Nano Banana'
  }]
}, {
  id: 'fcc',
  heading: 'Video',
  items: [{
    id: 'fi17',
    label: 'AI Video'
  }, {
    id: 'fi18',
    label: 'Mixed Media'
  }, {
    id: 'fi19',
    label: 'Sora 2 Intro'
  }, {
    id: 'fi20',
    label: 'Veo 3.1 Intro'
  }, {
    id: 'fi21',
    label: 'Create Video'
  }, {
    id: 'fi22',
    label: 'Lipsync Studio'
  }, {
    id: 'fi23',
    label: 'Video Upscale'
  }, {
    id: 'fi24',
    label: 'Kling Models'
  }]
}, {
  id: 'fcd',
  heading: 'Edit',
  items: [{
    id: 'fi25',
    label: 'Banana Placement'
  }, {
    id: 'fi26',
    label: 'Product Placement'
  }, {
    id: 'fi27',
    label: 'Edit Image'
  }, {
    id: 'fi28',
    label: 'Multi Reference'
  }, {
    id: 'fi29',
    label: 'Upscale'
  }, {
    id: 'fi30',
    label: 'Sora 2 Upscale'
  }]
}];

// ─── Badge ─────────────────────────────────────────────────────────────────────
const Badge = ({
  label
}: {
  label: string;
}) => <span style={{
  fontFamily: FONT,
  fontSize: '11px',
  fontWeight: 600,
  color: C.blue,
  background: 'rgba(0,102,204,0.08)',
  borderRadius: '980px',
  padding: '3px 10px',
  letterSpacing: '0.01em'
}}>
    {label}
  </span>;

// ─── Section Header ────────────────────────────────────────────────────────────
const SectionHeader = ({
  eyebrow,
  title,
  subtitle,
  cta
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  cta?: string;
}) => <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
    <div>
      {eyebrow && <p style={{
      fontFamily: FONT,
      fontSize: '13px',
      fontWeight: 500,
      color: C.blue,
      marginBottom: '8px',
      letterSpacing: '0.01em'
    }}>
          {eyebrow}
        </p>}
      <h2 style={{
      fontFamily: FONT,
      fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
      fontWeight: 700,
      color: C.text,
      letterSpacing: '-0.03em',
      lineHeight: 1.1,
      marginBottom: subtitle ? '8px' : '0'
    }}>
        {title}
      </h2>
      {subtitle && <p style={{
      fontFamily: FONT,
      fontSize: '15px',
      color: C.textSecondary,
      letterSpacing: '-0.01em',
      lineHeight: 1.5
    }}>
          {subtitle}
        </p>}
    </div>
    {cta && <a href="#" className="flex items-center gap-1" style={{
    textDecoration: 'none',
    flexShrink: 0
  }}>
        <span style={{
      fontFamily: FONT,
      fontSize: '15px',
      fontWeight: 400,
      color: C.blue,
      letterSpacing: '-0.01em'
    }}>
          {cta}
        </span>
        <ChevronRight style={{
      width: '16px',
      height: '16px',
      color: C.blue
    }} />
      </a>}
  </div>;

// ─── 1. FeatureCardsRow ────────────────────────────────────────────────────────
const FeatureCardsRow = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  return <section style={{
    backgroundColor: C.bgAlt,
    padding: '64px 0'
  }}>
      <div className="px-6 md:px-12 lg:px-16">
        <motion.div initial={{
        opacity: 0,
        y: 16
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.5
      }}>
          <SectionHeader eyebrow="What's New" title="Explore Our Latest Tools" subtitle="State-of-the-art AI features, always improving." cta="See all" />
        </motion.div>

        <div className="flex gap-4 overflow-x-auto pb-3" style={{
        scrollbarWidth: 'none'
      }}>
          {FEATURE_CARDS.map((card, i) => {
          const isHov = hoveredId === card.id;
          return <motion.article key={card.id} className="relative flex-shrink-0 cursor-pointer overflow-hidden" style={{
            width: '280px',
            height: '340px',
            borderRadius: '20px',
            border: `1px solid ${isHov ? C.border : C.borderSubtle}`,
            boxShadow: isHov ? '0 20px 60px rgba(0,0,0,0.10), 0 4px 16px rgba(0,0,0,0.05)' : '0 2px 12px rgba(0,0,0,0.04)',
            background: C.white,
            transition: 'box-shadow 0.3s ease, border-color 0.3s ease, transform 0.3s ease',
            transform: isHov ? 'translateY(-4px)' : 'translateY(0)'
          }} initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.4,
            delay: i * 0.07
          }} onMouseEnter={() => setHoveredId(card.id)} onMouseLeave={() => setHoveredId(null)}>
                <img src={card.image} alt={card.title} className="w-full object-cover" style={{
              height: '200px',
              borderRadius: '20px 20px 0 0',
              transition: 'transform 0.5s ease',
              transform: isHov ? 'scale(1.04)' : 'scale(1)'
            }} />
                {/* Gradient */}
                <div style={{
              height: '60px',
              marginTop: '-60px',
              background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.9))',
              position: 'relative',
              zIndex: 1
            }} />
                <div className="px-5 pb-5 pt-1">
                  <div className="flex items-center justify-between mb-2">
                    <Badge label={card.label} />
                    <span style={{
                  fontFamily: MONO,
                  fontSize: '10px',
                  color: C.textTertiary,
                  letterSpacing: '0.06em'
                }}>
                      {card.tag}
                    </span>
                  </div>
                  <h3 style={{
                fontFamily: FONT,
                fontSize: '16px',
                fontWeight: 600,
                color: C.text,
                letterSpacing: '-0.02em',
                lineHeight: 1.3,
                marginBottom: '5px'
              }}>
                    {card.title}
                  </h3>
                  <p style={{
                fontFamily: FONT,
                fontSize: '13px',
                color: C.textSecondary,
                lineHeight: 1.5,
                letterSpacing: '-0.005em'
              }}>
                    {card.subtitle}
                  </p>
                </div>
              </motion.article>;
        })}
        </div>
      </div>
    </section>;
};

// ─── 2. PromoBanner ───────────────────────────────────────────────────────────
const PromoBanner = () => {
  const [hovered, setHovered] = useState(false);
  return <section className="relative w-full overflow-hidden cursor-pointer" style={{
    height: '480px',
    background: C.text
  }} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <img src="https://images.unsplash.com/photo-1604871000636-074fa5117945?w=1600&h=800&fit=crop" alt="Different Scenes Same Star — photodump feature" className="w-full h-full object-cover" style={{
      opacity: hovered ? 0.55 : 0.45,
      transform: hovered ? 'scale(1.03)' : 'scale(1)',
      transition: 'opacity 0.6s ease, transform 0.7s ease'
    }} />
      <div className="absolute inset-0 flex flex-col justify-center" style={{
      background: 'linear-gradient(to right, rgba(29,29,31,0.92) 0%, rgba(29,29,31,0.6) 55%, rgba(29,29,31,0.1) 100%)',
      padding: '0 48px'
    }}>
        <span style={{
        fontFamily: FONT,
        fontSize: '12px',
        fontWeight: 600,
        color: 'rgba(255,255,255,0.5)',
        letterSpacing: '0.08em',
        textTransform: 'uppercase' as const,
        marginBottom: '14px',
        display: 'block'
      }}>
          Photodump
        </span>
        <h2 style={{
        fontFamily: FONT,
        fontSize: 'clamp(2rem, 5vw, 3.6rem)',
        fontWeight: 700,
        color: C.white,
        lineHeight: 1.06,
        letterSpacing: '-0.03em',
        marginBottom: '16px',
        maxWidth: '520px'
      }}>
          <span>Different Scenes,</span>
          <br />
          <span style={{
          color: 'rgba(255,255,255,0.65)'
        }}>Same Star.</span>
        </h2>
        <p style={{
        fontFamily: FONT,
        fontSize: '17px',
        color: 'rgba(255,255,255,0.6)',
        lineHeight: 1.5,
        letterSpacing: '-0.01em',
        marginBottom: '28px',
        maxWidth: '380px'
      }}>
          Build your character. One click does the rest.
        </p>
        <motion.button whileHover={{
        scale: 1.02
      }} whileTap={{
        scale: 0.98
      }} className="inline-flex items-center gap-2 cursor-pointer self-start" style={{
        fontFamily: FONT,
        fontSize: '15px',
        fontWeight: 500,
        color: C.text,
        background: C.white,
        border: 'none',
        borderRadius: '980px',
        padding: '12px 24px',
        letterSpacing: '-0.01em'
      }}>
          <span>Try Photodump</span>
          <ArrowRight style={{
          width: '16px',
          height: '16px'
        }} />
        </motion.button>
      </div>
    </section>;
};

// ─── 3. ContestAndTrending ────────────────────────────────────────────────────
const ContestAndTrending = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  return <section style={{
    backgroundColor: C.bg,
    padding: '80px 0'
  }}>
      <div className="px-6 md:px-12 lg:px-16">
        <div className="flex gap-6 flex-col md:flex-row items-start">
          {/* Contest Card */}
          <motion.div initial={{
          opacity: 0,
          x: -16
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.5
        }} className="flex-shrink-0 flex flex-col justify-between p-8" style={{
          width: '260px',
          minWidth: '260px',
          borderRadius: '20px',
          border: `1px solid ${C.borderSubtle}`,
          backgroundColor: C.bgAlt,
          minHeight: '300px'
        }}>
            <div>
              <p style={{
              fontFamily: FONT,
              fontSize: '12px',
              fontWeight: 500,
              color: C.blue,
              letterSpacing: '0.01em',
              marginBottom: '12px'
            }}>
                Vinci Contest
              </p>
              <h3 style={{
              fontFamily: FONT,
              fontSize: '28px',
              fontWeight: 700,
              color: C.text,
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              marginBottom: '12px'
            }}>
                Action Contest
              </h3>
              <div className="flex items-center gap-2 mb-10">
                <span style={{
                fontFamily: FONT,
                fontSize: '13px',
                fontWeight: 600,
                color: C.text,
                background: C.surface,
                borderRadius: '980px',
                padding: '4px 12px'
              }}>
                  $500,000
                </span>
                <span style={{
                fontFamily: FONT,
                fontSize: '13px',
                fontWeight: 500,
                color: C.textTertiary,
                background: C.bgAlt,
                border: `1px solid ${C.border}`,
                borderRadius: '980px',
                padding: '4px 12px'
              }}>
                  Ended
                </span>
              </div>
              <p style={{
              fontFamily: FONT,
              fontSize: '14px',
              color: C.textSecondary,
              lineHeight: 1.6,
              letterSpacing: '-0.005em'
            }}>
                Build a world, pick your hero, raise the stakes, and cut a scene that makes people wish your film was real.
              </p>
            </div>
            <button className="mt-6 inline-flex items-center justify-center gap-2 cursor-pointer" style={{
            fontFamily: FONT,
            fontSize: '14px',
            fontWeight: 500,
            color: C.text,
            background: C.white,
            border: `1px solid ${C.border}`,
            borderRadius: '980px',
            padding: '10px 20px',
            width: '100%'
          }}>
              See All Entries
            </button>
          </motion.div>

          {/* Trending Grid */}
          <div className="flex-1 flex flex-col gap-4">
            <SectionHeader title="Trending Submissions" cta="Browse all" />
            <div className="grid gap-3" style={{
            gridTemplateColumns: '2fr 1fr 1fr 1fr'
          }}>
              {TRENDING_WORKS.map((work, i) => {
              const isHov = hoveredId === work.id;
              return <motion.article key={work.id} className="relative overflow-hidden cursor-pointer" style={{
                height: '260px',
                borderRadius: '16px',
                border: `1px solid ${isHov ? C.border : C.borderSubtle}`,
                boxShadow: isHov ? '0 16px 48px rgba(0,0,0,0.10)' : '0 2px 8px rgba(0,0,0,0.04)',
                transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
                overflow: 'hidden'
              }} onMouseEnter={() => setHoveredId(work.id)} onMouseLeave={() => setHoveredId(null)}>
                    <img src={work.image} alt={work.title} className="w-full h-full object-cover" style={{
                  transform: isHov ? 'scale(1.05)' : 'scale(1)',
                  transition: 'transform 0.5s ease'
                }} />
                    <div className="absolute inset-0" style={{
                  background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 55%)'
                }} />
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h4 style={{
                    fontFamily: FONT,
                    fontSize: i === 0 ? '15px' : '13px',
                    fontWeight: 600,
                    color: C.white,
                    letterSpacing: '-0.02em',
                    lineHeight: 1.2,
                    marginBottom: '3px'
                  }}>
                        {work.title}
                      </h4>
                      <div className="flex items-center justify-between">
                        <span style={{
                      fontFamily: FONT,
                      fontSize: '12px',
                      color: 'rgba(255,255,255,0.6)',
                      letterSpacing: '-0.005em'
                    }}>
                          {work.author}
                        </span>
                        <span style={{
                      fontFamily: MONO,
                      fontSize: '10px',
                      color: 'rgba(255,255,255,0.45)'
                    }}>
                          {work.views}
                        </span>
                      </div>
                    </div>
                  </motion.article>;
            })}
            </div>
          </div>
        </div>
      </div>
    </section>;
};

// ─── 4. WhatWillYouCreate ─────────────────────────────────────────────────────
const WhatWillYouCreate = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  return <section style={{
    backgroundColor: C.bgAlt,
    padding: '80px 0'
  }}>
      <div className="px-6 md:px-12 lg:px-16">
        <div className="flex flex-col md:flex-row gap-12 items-start">
          {/* Left label */}
          <div className="flex-shrink-0" style={{
          maxWidth: '280px'
        }}>
            <motion.div initial={{
            opacity: 0,
            y: 16
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.5
          }}>
              <p style={{
              fontFamily: FONT,
              fontSize: '13px',
              fontWeight: 500,
              color: C.blue,
              marginBottom: '10px',
              letterSpacing: '0.01em'
            }}>
                Creative Suite
              </p>
              <h2 style={{
              fontFamily: FONT,
              fontSize: 'clamp(1.6rem, 3vw, 2.4rem)',
              fontWeight: 700,
              color: C.text,
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              marginBottom: '14px'
            }}>
                What Will You Create Today?
              </h2>
              <p style={{
              fontFamily: FONT,
              fontSize: '15px',
              color: C.textSecondary,
              lineHeight: 1.6,
              letterSpacing: '-0.01em',
              marginBottom: '24px'
            }}>
                Create authentic images and videos with natural texture and easy style.
              </p>
              <button className="inline-flex items-center gap-2 cursor-pointer" style={{
              fontFamily: FONT,
              fontSize: '14px',
              fontWeight: 500,
              color: C.white,
              background: C.text,
              border: 'none',
              borderRadius: '980px',
              padding: '11px 22px',
              letterSpacing: '-0.01em'
            }}>
                <span>Explore all tools</span>
                <ArrowRight style={{
                width: '15px',
                height: '15px'
              }} />
              </button>
            </motion.div>
          </div>

          {/* Tools scroll row */}
          <div className="flex-1 overflow-hidden">
            <div className="flex gap-4 overflow-x-auto pb-3" style={{
            scrollbarWidth: 'none'
          }}>
              {CREATE_TOOLS.map((tool, i) => {
              const isHov = hoveredId === tool.id;
              return <motion.article key={tool.id} className="relative flex-shrink-0 cursor-pointer overflow-hidden" style={{
                width: '180px',
                height: '240px',
                borderRadius: '16px',
                border: `1px solid ${isHov ? C.border : C.borderSubtle}`,
                boxShadow: isHov ? '0 16px 48px rgba(0,0,0,0.10)' : '0 2px 8px rgba(0,0,0,0.04)',
                background: C.white,
                transition: 'all 0.3s ease',
                transform: isHov ? 'translateY(-4px)' : 'translateY(0)'
              }} initial={{
                opacity: 0,
                y: 16
              }} whileInView={{
                opacity: 1,
                y: 0
              }} viewport={{
                once: true
              }} transition={{
                duration: 0.4,
                delay: i * 0.05
              }} onMouseEnter={() => setHoveredId(tool.id)} onMouseLeave={() => setHoveredId(null)}>
                    <img src={tool.image} alt={tool.label} className="w-full object-cover" style={{
                  height: '160px',
                  borderRadius: '16px 16px 0 0',
                  transition: 'transform 0.5s ease',
                  transform: isHov ? 'scale(1.06)' : 'scale(1)'
                }} />
                    {tool.tag && <div style={{
                  position: 'absolute',
                  top: '10px',
                  left: '10px'
                }}>
                        <Badge label={tool.tag} />
                      </div>}
                    <div className="p-3 flex items-center justify-between">
                      <span style={{
                    fontFamily: FONT,
                    fontSize: '13px',
                    fontWeight: 500,
                    color: C.text,
                    letterSpacing: '-0.01em'
                  }}>
                        {tool.label}
                      </span>
                      <ChevronRight style={{
                    width: '14px',
                    height: '14px',
                    color: C.textTertiary
                  }} />
                    </div>
                  </motion.article>;
            })}
            </div>
          </div>
        </div>
      </div>
    </section>;
};

// ─── 5. TopChoice ─────────────────────────────────────────────────────────────
const TopChoice = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  return <section style={{
    backgroundColor: C.bg,
    padding: '80px 0'
  }}>
      <div className="px-6 md:px-12 lg:px-16">
        <motion.div initial={{
        opacity: 0,
        y: 16
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.5
      }}>
          <SectionHeader eyebrow="Editor's Pick" title="Top Choice" subtitle="Creator-recommended tools tailored for you." cta="See all" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {TOP_CHOICE_TOOLS.map((tool, i) => {
          const isHov = hoveredId === tool.id;
          return <motion.article key={tool.id} className="relative cursor-pointer overflow-hidden" style={{
            height: '220px',
            borderRadius: '16px',
            border: `1px solid ${isHov ? C.border : C.borderSubtle}`,
            boxShadow: isHov ? '0 16px 48px rgba(0,0,0,0.10)' : '0 2px 8px rgba(0,0,0,0.04)',
            background: C.white,
            transition: 'all 0.3s ease',
            transform: isHov ? 'translateY(-4px)' : 'translateY(0)'
          }} initial={{
            opacity: 0,
            y: 16
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.4,
            delay: i * 0.05
          }} onMouseEnter={() => setHoveredId(tool.id)} onMouseLeave={() => setHoveredId(null)}>
                <img src={tool.image} alt={tool.label} className="w-full h-full object-cover" style={{
              borderRadius: '16px',
              transition: 'transform 0.5s ease',
              transform: isHov ? 'scale(1.06)' : 'scale(1)'
            }} />
                <div className="absolute inset-0" style={{
              background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 50%)',
              borderRadius: '16px'
            }} />
                {tool.badge && <div className="absolute top-3 left-3">
                    <Badge label={tool.badge} />
                  </div>}
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <div className="flex items-center gap-1 mb-1">
                    <span style={{
                  fontFamily: FONT,
                  fontSize: '12px',
                  fontWeight: 600,
                  color: C.white,
                  letterSpacing: '-0.01em'
                }}>
                      {tool.label}
                    </span>
                    <ArrowRight style={{
                  width: '11px',
                  height: '11px',
                  color: 'rgba(255,255,255,0.6)'
                }} />
                  </div>
                  <p style={{
                fontFamily: FONT,
                fontSize: '11px',
                color: 'rgba(255,255,255,0.55)',
                lineHeight: 1.4,
                letterSpacing: '-0.005em'
              }}>
                    {tool.desc}
                  </p>
                </div>
              </motion.article>;
        })}
        </div>
      </div>
    </section>;
};

// ─── 6. GallerySection ───────────────────────────────────────────────────────
const GallerySection = ({
  eyebrow,
  title,
  subtitle,
  ctaLabel,
  tags,
  images,
  bgColor,
  promoTitle,
  promoDesc,
  promoBtn
}: {
  eyebrow?: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  tags: {
    id: string;
    label: string;
  }[];
  images: {
    id: string;
    src: string;
    alt: string;
  }[];
  bgColor: string;
  promoTitle?: string;
  promoDesc?: string;
  promoBtn?: string;
}) => {
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [hoveredImg, setHoveredImg] = useState<string | null>(null);
  return <section style={{
    backgroundColor: bgColor,
    padding: '80px 0'
  }}>
      <div className="px-6 md:px-12 lg:px-16">
        <motion.div initial={{
        opacity: 0,
        y: 16
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.5
      }} className="mb-7">
          <SectionHeader eyebrow={eyebrow} title={title} subtitle={subtitle} />
          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {tags.map(tag => <button key={tag.id} onClick={() => setActiveTag(activeTag === tag.id ? null : tag.id)} style={{
            fontFamily: FONT,
            fontSize: '13px',
            fontWeight: activeTag === tag.id ? 500 : 400,
            color: activeTag === tag.id ? C.text : C.textSecondary,
            background: activeTag === tag.id ? C.white : 'transparent',
            border: `1px solid ${activeTag === tag.id ? C.border : C.borderSubtle}`,
            borderRadius: '980px',
            padding: '6px 16px',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            boxShadow: activeTag === tag.id ? '0 2px 8px rgba(0,0,0,0.06)' : 'none',
            letterSpacing: '-0.01em'
          }}>
                {tag.label}
              </button>)}
          </div>
        </motion.div>

        <div className="flex gap-6 flex-col md:flex-row">
          {/* Promo card */}
          {promoTitle && <motion.div initial={{
          opacity: 0,
          x: -12
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.5
        }} className="flex-shrink-0 flex flex-col justify-between p-8" style={{
          width: '260px',
          minWidth: '260px',
          borderRadius: '20px',
          border: `1px solid ${C.borderSubtle}`,
          backgroundColor: C.bgDeep,
          boxShadow: '0 2px 12px rgba(0,0,0,0.04)'
        }}>
              <div>
                <p style={{
              fontFamily: FONT,
              fontSize: '12px',
              fontWeight: 500,
              color: C.blue,
              marginBottom: '10px',
              letterSpacing: '0.01em'
            }}>
                  Exclusively on Vinci
                </p>
                <h3 style={{
              fontFamily: FONT,
              fontSize: '24px',
              fontWeight: 700,
              color: C.text,
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              marginBottom: '12px'
            }}>
                  {promoTitle}
                </h3>
                <p style={{
              fontFamily: FONT,
              fontSize: '14px',
              color: C.textSecondary,
              lineHeight: 1.6,
              letterSpacing: '-0.005em'
            }}>
                  {promoDesc}
                </p>
              </div>
              <div className="flex flex-col gap-3 mt-8">
                <button style={{
              fontFamily: FONT,
              fontSize: '14px',
              fontWeight: 500,
              color: C.white,
              background: C.text,
              border: 'none',
              borderRadius: '980px',
              padding: '11px 20px',
              cursor: 'pointer',
              letterSpacing: '-0.01em'
            }}>
                  {promoBtn}
                </button>
                <button style={{
              fontFamily: FONT,
              fontSize: '14px',
              fontWeight: 400,
              color: C.blue,
              background: 'none',
              border: 'none',
              padding: '8px 20px',
              cursor: 'pointer',
              letterSpacing: '-0.01em'
            }}>
                  Explore
                </button>
              </div>
            </motion.div>}

          {/* Image grid */}
          <div className="flex-1">
            <div className="grid gap-3" style={{
            gridTemplateColumns: 'repeat(5, 1fr)'
          }}>
              {images.map((img, i) => {
              const isHov = hoveredImg === img.id;
              return <motion.figure key={img.id} className="relative overflow-hidden cursor-pointer m-0" style={{
                height: '160px',
                borderRadius: '14px',
                border: `1px solid ${isHov ? C.border : C.borderSubtle}`,
                boxShadow: isHov ? '0 12px 36px rgba(0,0,0,0.10)' : '0 2px 8px rgba(0,0,0,0.04)',
                transition: 'all 0.3s ease'
              }} initial={{
                opacity: 0,
                y: 12
              }} whileInView={{
                opacity: 1,
                y: 0
              }} viewport={{
                once: true
              }} transition={{
                duration: 0.4,
                delay: i * 0.04
              }} onMouseEnter={() => setHoveredImg(img.id)} onMouseLeave={() => setHoveredImg(null)}>
                    <img src={img.src} alt={img.alt} className="w-full h-full object-cover" loading="lazy" style={{
                  borderRadius: '14px',
                  transform: isHov ? 'scale(1.07)' : 'scale(1)',
                  transition: 'transform 0.5s ease'
                }} />
                  </motion.figure>;
            })}
            </div>
            <div className="flex justify-center mt-6">
              <a href="#" className="inline-flex items-center gap-2" style={{
              textDecoration: 'none'
            }}>
                <span style={{
                fontFamily: FONT,
                fontSize: '14px',
                fontWeight: 500,
                color: C.blue,
                letterSpacing: '-0.01em'
              }}>
                  {ctaLabel}
                </span>
                <ArrowUpRight style={{
                width: '14px',
                height: '14px',
                color: C.blue
              }} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>;
};

// ─── 7. ExploreMoreTags ───────────────────────────────────────────────────────
const ExploreMoreTags = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  return <section style={{
    backgroundColor: C.bgAlt,
    padding: '80px 0'
  }}>
      <div className="px-6 md:px-12 lg:px-16">
        <motion.div initial={{
        opacity: 0,
        y: 16
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.5
      }} className="text-center mb-12">
          <p style={{
          fontFamily: FONT,
          fontSize: '13px',
          fontWeight: 500,
          color: C.blue,
          marginBottom: '10px',
          letterSpacing: '0.01em'
        }}>
            Discover More
          </p>
          <h2 style={{
          fontFamily: FONT,
          fontSize: 'clamp(1.6rem, 3.5vw, 2.6rem)',
          fontWeight: 700,
          color: C.text,
          letterSpacing: '-0.035em',
          lineHeight: 1.08
        }}>
            Explore AI Features
          </h2>
        </motion.div>

        <motion.div initial={{
        opacity: 0
      }} whileInView={{
        opacity: 1
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.5,
        delay: 0.1
      }} className="flex flex-wrap gap-2 justify-center">
          {EXPLORE_TAGS.map(tag => <a key={tag.id} href="#" className="transition-all duration-200 cursor-pointer" style={{
          textDecoration: 'none'
        }} onMouseEnter={() => setHoveredId(tag.id)} onMouseLeave={() => setHoveredId(null)}>
              <span style={{
            fontFamily: FONT,
            fontSize: '14px',
            fontWeight: hoveredId === tag.id ? 500 : 400,
            color: hoveredId === tag.id ? C.text : C.textSecondary,
            background: hoveredId === tag.id ? C.white : 'transparent',
            border: `1px solid ${hoveredId === tag.id ? C.border : C.borderSubtle}`,
            borderRadius: '980px',
            padding: '8px 18px',
            display: 'inline-block',
            transition: 'all 0.2s ease',
            boxShadow: hoveredId === tag.id ? '0 4px 16px rgba(0,0,0,0.06)' : 'none',
            letterSpacing: '-0.01em'
          }}>
                {tag.label}
              </span>
            </a>)}
        </motion.div>
      </div>
    </section>;
};

// ─── 8. VinciFooter ───────────────────────────────────────────────────────────
const VinciFooter = () => {
  const footerRef = useRef<HTMLElement>(null);
  const isInView = useInView(footerRef, {
    once: true,
    margin: '-40px'
  });
  return <footer ref={footerRef} className="relative w-full" style={{
    backgroundColor: C.bg,
    borderTop: `1px solid ${C.borderSubtle}`
  }}>
      <div className="px-6 md:px-12 lg:px-16 pt-16 pb-10">
        {/* Tagline */}
        <motion.div initial={{
        opacity: 0,
        y: 16
      }} animate={isInView ? {
        opacity: 1,
        y: 0
      } : {}} transition={{
        duration: 0.6
      }} className="mb-14" style={{
        borderBottom: `1px solid ${C.borderSubtle}`,
        paddingBottom: '48px'
      }}>
          <h2 style={{
          fontFamily: FONT,
          fontSize: 'clamp(1.8rem, 4vw, 3rem)',
          fontWeight: 700,
          color: C.text,
          letterSpacing: '-0.035em',
          lineHeight: 1.06,
          maxWidth: '560px',
          marginBottom: '20px'
        }}>
            <span>The Ultimate AI-Powered</span>
            <br />
            <span style={{
            color: C.textSecondary
          }}>Creative Studio</span>
            <br />
            <span style={{
            fontSize: '0.75em',
            color: C.textTertiary
          }}>
              for Filmmakers &amp; Creators
            </span>
          </h2>
          <div className="flex items-center gap-3">
            <motion.div animate={{
            opacity: [1, 0.3, 1]
          }} transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }} style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            backgroundColor: C.blue
          }} />
            <span style={{
            fontFamily: FONT,
            fontSize: '13px',
            color: C.textSecondary,
            letterSpacing: '-0.005em'
          }}>
              Studio Open — 24/7 — est. 2024
            </span>
          </div>
        </motion.div>

        {/* Columns */}
        <motion.div initial={{
        opacity: 0,
        y: 16
      }} animate={isInView ? {
        opacity: 1,
        y: 0
      } : {}} transition={{
        duration: 0.5,
        delay: 0.15
      }} className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-14">
          {FOOTER_COLS.map(col => <div key={col.id}>
              <p style={{
            fontFamily: FONT,
            fontSize: '12px',
            fontWeight: 600,
            color: C.text,
            letterSpacing: '-0.01em',
            marginBottom: '16px'
          }}>
                {col.heading}
              </p>
              <ul style={{
            listStyle: 'none',
            margin: 0,
            padding: 0
          }} className="flex flex-col gap-2.5">
                {col.items.map(item => <li key={item.id}>
                    <a href="#" style={{
                fontFamily: FONT,
                fontSize: '14px',
                color: C.textSecondary,
                textDecoration: 'none',
                letterSpacing: '-0.01em',
                transition: 'color 0.2s ease'
              }} onMouseEnter={e => e.currentTarget.style.color = C.text} onMouseLeave={e => e.currentTarget.style.color = C.textSecondary}>
                      {item.label}
                    </a>
                  </li>)}
              </ul>
            </div>)}
        </motion.div>

        {/* Bottom bar */}
        <motion.div initial={{
        opacity: 0
      }} animate={isInView ? {
        opacity: 1
      } : {}} transition={{
        duration: 0.5,
        delay: 0.3
      }} className="flex items-center justify-between flex-wrap gap-4" style={{
        borderTop: `1px solid ${C.borderSubtle}`,
        paddingTop: '24px'
      }}>
          <div className="flex items-center gap-3">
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
            }}>
                V
              </span>
            </div>
            <span style={{
            fontFamily: FONT,
            fontSize: '15px',
            fontWeight: 600,
            color: C.text,
            letterSpacing: '-0.02em'
          }}>
              Vinci Lab
            </span>
          </div>

          <div className="flex items-center gap-5 flex-wrap">
            {['X / Twitter', 'Youtube', 'Instagram', 'LinkedIn'].map(s => <a key={s} href="#" style={{
            fontFamily: FONT,
            fontSize: '13px',
            color: C.textSecondary,
            textDecoration: 'none',
            letterSpacing: '-0.005em',
            transition: 'color 0.2s ease'
          }} onMouseEnter={e => e.currentTarget.style.color = C.text} onMouseLeave={e => e.currentTarget.style.color = C.textSecondary}>
                {s}
              </a>)}
          </div>
        </motion.div>

        <div className="mt-6">
          <span style={{
          fontFamily: FONT,
          fontSize: '12px',
          color: C.textTertiary,
          letterSpacing: '-0.005em'
        }}>
            © 2026 Vinci Lab™. All rights reserved. · 535 Mission St, 14th floor, San Francisco, CA 94105 · Press · Privacy · Terms · Cookie Settings
          </span>
        </div>
      </div>
    </footer>;
};

// ─── Main Component ────────────────────────────────────────────────────────────
export const RenaissanceLandingComplete = () => {
  return <main className="w-full" style={{
    backgroundColor: C.bg
  }}>
      <RenaissancePixelCarousel />
      <FeatureCardsRow />
      <PromoBanner />
      <ContestAndTrending />
      <WhatWillYouCreate />
      <TopChoice />
      <GallerySection eyebrow="Featured Collection" title="Vinci Soul 2.0" subtitle="A culture-native photo model built for fashion, aesthetics, and creative expression." ctaLabel="View all of Vinci Soul 2.0" tags={MIXED_MEDIA_TAGS.slice(0, 8)} images={SOUL_GALLERY} bgColor={C.bgAlt} />
      <GallerySection eyebrow="Community" title="Mixed Media" subtitle="Explore Vinci Community gallery for stunning Mixed Media creations." ctaLabel="View all of Mixed Media" tags={MIXED_MEDIA_TAGS} images={MIXED_MEDIA_GALLERY} bgColor={C.bg} promoTitle="Kling 3.0 Exclusive Access" promoDesc="Explore Vinci Community gallery for stunning Kling 3.0 creations." promoBtn="Get Exclusive Offer" />
      <GallerySection eyebrow="Visual FX" title="Visual Effects" subtitle="Big-budget visual effects, from explosions to surreal transformations." ctaLabel="View all of Visual Effects" tags={VISUAL_FX_TAGS} images={VISUAL_FX_GALLERY} bgColor={C.bgAlt} />
      <ExploreMoreTags />
      <VinciFooter />
    </main>;
};