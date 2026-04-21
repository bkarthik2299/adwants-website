import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence, useSpring, useMotionValue, useTransform } from "motion/react";
import { 
  X, 
  ArrowRight, 
  ArrowLeft,
  Maximize2, 
  Filter, 
  LayoutGrid, 
  Play, 
  Globe, 
  Palette, 
  Megaphone, 
  Users2,
  ChevronRight,
  ExternalLink
} from "lucide-react";

// --- Awards ---
import awardImg1 from "../assets/awards/freepik__adwants-award1-as-the-main-subject-pencil-award-pr__45239.png";
import awardImg2 from "../assets/awards/freepik__adwants-award1-as-the-main-subject-preserve-exact-__45235.png";
import awardImg3 from "../assets/awards/freepik__do-not-change-object-position-under-any-conditionp__45247.png";
import awardImg4 from "../assets/awards/freepik__do-not-change-object-position-under-any-conditions__45246.png";
import awardImg5 from "../assets/awards/freepik__strict-imagetoimage-edit-img1-keep-the-pencil-awar__45242.png";
import awardImg6 from "../assets/awards/freepik__adwants-award1-as-the-main-subject-pencil-award-pr__45238.jpeg";
import awardImg7 from "../assets/awards/freepik__do-not-change-object-position-under-any-conditionp__45244.jpeg";
import awardImg8 from "../assets/awards/freepik__strict-edit-of-input-image-img1-no-composition-cha__45241.jpeg";
import awardImg9 from "../assets/awards/freepik__use-the-input-image-as-the-exact-base-do-not-recre__45240.jpeg";
import { LucideIcon } from "lucide-react";

// --- Showcase Assets ---
// Load all images from the work-showcase folder
const showcaseGlob = import.meta.glob("../assets/work-showcase/**/*.{png,jpg,jpeg,svg,webp}", { 
  eager: true, 
  query: '?url',
  import: 'default'
}) as Record<string, string>;

// Helper to get showcase images for a specific category and brand
const getShowcaseImages = (categoryTitle: string, brandName: string) => {
  const cat = categoryTitle.toLowerCase();
  
  // Handle Websites (Flat folder structure: Website/Brand-Mockup.jpg)
  if (cat === "websites") {
    const searchPath = `../assets/work-showcase/website/`.toLowerCase();
    const brandFirstWord = brandName.split(' ')[0].toLowerCase();
    
    return Object.keys(showcaseGlob)
      .filter(path => {
        const lowerPath = path.toLowerCase();
        if (!lowerPath.includes(searchPath)) return false;
        
        const filename = lowerPath.split('/').pop() || "";
        // Match first word of brand name (e.g., "Hatsun" for "Hatsun Agro")
        return filename.includes(brandFirstWord);
      })
      .map(path => showcaseGlob[path]);
  }

  // Handle Branding and Social Media (Subfolder structure: Category/BrandName/image.jpg)
  const normalizedCategory = cat === "social media marketing" ? "Social Media" : "Branding";
  
  // Basic safety check for categories that don't have showcase folders yet
  if (cat !== "branding" && cat !== "social media marketing") {
    // Check if a branding or social folder exists for this brand as fallback 
    // but preferred to return empty if not explicit
  }

  const searchPath = `../assets/work-showcase/${normalizedCategory}/${brandName}/`.toLowerCase();
  
  return Object.keys(showcaseGlob)
    .filter(path => path.toLowerCase().includes(searchPath))
    .map(path => showcaseGlob[path]);
};

const GlassTiltCard = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  const ref = React.useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 300, damping: 30, bounce: 0 };
  const mouseXSpring = useSpring(x, springConfig);
  const mouseYSpring = useSpring(y, springConfig);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-10, 10]);

  // Dynamic glare translation
  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], [50, -50]);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], [50, -50]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0); 
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1500, transformStyle: "preserve-3d" }}
      className={`w-full h-full relative ${className}`}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="w-full h-full relative"
      >
        {children}

        <motion.div 
          className="absolute inset-0 z-50 pointer-events-none rounded-2xl sm:rounded-[2.5rem] overflow-hidden"
          style={{ transform: "translateZ(1px)" }}
        >
          <motion.div 
            className="absolute top-1/2 left-1/2 w-[200%] h-[200%] -ml-[100%] -mt-[100%] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06)_0%,transparent_40%)]"
            style={{ x: glareX, y: glareY }}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

// Types
interface WorkItem {
  name: string;
  description: string;
  logo?: string;
  videos?: string[];
  websiteUrl?: string; // Link to live site
  caseStudies?: { label: string, url: string }[]; // Links to case studies
}

interface Category {
  id: string;
  title: string;
  icon: React.ElementType;
  items: WorkItem[];
}

// Data
const workCategories: Category[] = [
  {
    id: "branding",
    title: "Branding",
    icon: Palette,
    items: [
      {
        name: "Macaw",
        description: "Adwants redefined Macaw's market presence with a bold visual transformation and a renewed brand strategy. We crafted a vibrant identity that resonates with contemporary homeowners, blending artistic inspiration with technical excellence."
      },
      {
        name: "Cothas Coffee",
        description: "We evolved the legendary Cothas legacy for a new generation. By refining its visual language and strengthening its premium positioning, we balanced heritage with modern appeal to maintain its status as a household favorite."
      },
      {
        name: "GRT",
        description: "Adwants partnered with GRT to craft a unified luxury-meets-local narrative across all properties. We redefined the visual language, refined brand voice, and developed content strategies that celebrate each hotel's unique character."
      },
      {
        name: "TTE",
        description: "We created a distinctive identity for Tamil Nadu's flagship travel expo that celebrates the state's culture and heritage. From logo and visual language to event communication, we showcased Tamil Nadu as a must-visit destination."
      },
      {
        name: "Krea University",
        description: "For Krea's pioneering liberal-arts approach, we designed an intellectual yet warm brand presence. We defined key messaging and created a modern visual system that resonates with future-ready leaders worldwide."
      },
      {
        name: "Mango Hils",
        description: "We crafted a serene brand identity for Mango Hills that captures the essence of destination living. The visual language was built around tranquility and heritage, positioning it as a premium choice for global travelers."
      },
      {
        name: "Nippon",
        description: "Adwants helped Nippon strengthen its brand affinity through innovative storytelling and visual consistency. We aligned its global leadership with localized relevance to drive deeper engagement across consumer segments."
      },
      {
        name: "HIT",
        description: "We developed a future-focused identity for Hindustan Institute of Technology (HIT). By blending academic heritage with technological foresight, we created a brand presence that attracts top-tier talent and industry partnerships."
      },
      {
        name: "Eldia",
        description: "For Eldia's premium lifestyle portfolio, we designed a sophisticated visual system and brand narrative. We focused on elegance and pure quality, ensuring the brand stands out in the competitive wellness and lifestyle market."
      },
      {
        name: "Cardia",
        description: "We built a trust-driven identity for Cardia, centering the brand on health, transparency, and kitchen-readiness. The visual language was designed to be clean and reassuring, making it a staple choice for conscious families."
      }
    ]
  },
  {
    id: "performance",
    title: "Performance Marketing",
    icon: Megaphone,
    items: [
      {
        name: "Hatsun",
        description: "We engineered a full-funnel performance strategy for Hatsun, blending precision targeting with data-driven creative. From audience segmentation to dynamic ad optimization, our campaigns boosted reach and conversions while lowering acquisition costs across digital channels.",
        caseStudies: [
          { label: "Run Campaign | 2024", url: "https://drive.google.com/file/d/1RZv_gcQEc5tlFEvJfITyc91SgyOVUIbG/view?usp=sharing" },
          { label: "Havia Birthday Offer | 2023", url: "https://drive.google.com/file/d/1_X-GaRUKK8ErSWmkrUTmf8eXLpyUFL6K/view?usp=sharing" }
        ]
      },
      {
        name: "Mango Hill Hotels & Resorts",
        description: "We executed precision dark-ad campaigns that quietly turned travel interest into bookings. By leveraging hidden audiences, seasonal messaging, and continuous optimization, we boosted direct reservations while keeping costs efficient and results measurable.",
        caseStudies: [
          { label: "View Success Story", url: "https://drive.google.com/file/d/1Om89UtjRordTdRXsCgG5gS1MwwGdIH34/view?usp=sharing" }
        ]
      },
      {
        name: "Hindustan University",
        description: "We built high-impact lead-generation funnels for Hindustan University, pairing compelling creative with advanced analytics. Our performance marketing drove quality student enquiries and streamlined conversions for admissions across multiple programs and geographies."
      },
      {
        name: "GRT Hotels & Resorts",
        description: "Adwants delivered measurable growth for GRT with always-on campaigns that blend storytelling and performance. From meta and search to programmatic buys, we optimized every touchpoint to drive bookings and elevate brand visibility.",
        caseStudies: [
          { label: "Pijja by Kari Theory | Brand Launch", url: "https://drive.google.com/file/d/13I886_9Y2DwvkBbISIkP3OCFAG1Hpb6s/view?usp=sharing" },
          { label: "Wharf 2.0 | Full Moon Party | 2025", url: "https://drive.google.com/file/d/1_D5-1ARFzzzoBMPCwmqjNcKMEtX80-Zj/view?usp=sharing" }
        ]
      },
      {
        name: "Kaleesuwari",
        description: "We activated sharp, conversion-focused campaigns for Kaleesuwari's FMCG portfolio. Through market segmentation, smart bidding, and creative refreshes, we expanded brand reach and achieved significant lifts in both e-commerce sales and in-store footfall.",
        caseStudies: [
          { label: "View Success Story", url: "https://drive.google.com/file/d/1_U4M8gUJgeu8ooTtvApfmgHHrs3fbTLL/view?usp=sharing" }
        ]
      },
      {
        name: "Panasonic",
        description: "Our performance marketing for Panasonic combined product-specific funnels with real-time analytics. We amplified high-margin categories, optimized media spends, and achieved sustained growth in online sales and dealer enquiries nationwide."
      },
      {
        name: "Prince Jewellery",
        description: "We designed offer-led campaigns that shone as brightly as the jewellery itself. Through hyper-local targeting and personalized creatives, our performance ads drove high-value store visits and online conversions while preserving the brand's premium appeal."
      }
    ]
  },
  {
    id: "social",
    title: "Social Media Marketing",
    icon: Users2,
    items: [
      {
        name: "Mango Hill",
        description: "We curated a serene yet aspirational social presence that captures each property's destination charm. Through carefully planned content calendars and community storytelling, we turned followers into loyal guests."
      },
      {
        name: "GRT Hotels and Resorts",
        description: "For GRT, we built evocative social campaigns that blend luxury storytelling with engagement. From influencer tie-ups to high-impact reels, our strategy keeps the brand at the center of cultural conversations."
      },
      {
        name: "Macaw",
        description: "We splashed color across digital feeds with vibrant visuals and trend-driven content. Interactive posts and timely campaigns positioned Macaw as the go-to brand for homeowners seeking design inspiration."
      },
      {
        name: "Kaleesuwari",
        description: "We built a health-driven storytelling arc for Kaleesuwari, weaving together fresh recipe ideas and festive campaigns to strengthen brand love and spark an engaged food-forward community."
      },
      {
        name: "MP Developers",
        description: "We built a strong social presence for MP Developers through employee branding initiatives and phased campaign launches. Strategic content helped showcase the brand's culture while driving project visibility."
      },
      {
        name: "Switch",
        description: "We created a forward-looking social media presence for Switch Mobility that highlights innovation in electric mobility. Through technology-led storytelling, we positioned the brand as a leader in sustainability."
      },
      {
        name: "HIT",
        description: "We managed social communication across Hindustan Institute of Technology (HIT). Through student stories and campus narratives, we strengthened engagement across diverse academic audiences."
      },
      {
        name: "TTE",
        description: "We built buzz for the Tamil Nadu Travel Expo with a culture-first social strategy. By showcasing the state's diverse beauty, we drove high engagement and international attendance."
      },
      {
        name: "HAP",
        description: "For Hatsun Agro Products (HAP), we delivered engaging social content that celebrates dairy excellence. Through cheerful visuals and community interaction, we reinforced the brand's household trust."
      },
      {
        name: "MOTION",
        description: "We powered Motion Education's social feeds with aspirational content for students. By highlighting results and expert guidance, we built a community of motivated future leaders."
      },
      {
        name: "Panasonic",
        description: "Our social strategy for Panasonic blended product innovation with lifestyle convenience. We created content that makes technology relatable and highlights the ease it brings to modern living."
      },
      {
        name: "Prince",
        description: "For Prince Jewellery, we designed high-glamour social campaigns that showcase heritage and craftsmanship. Our content strategy turned every piece into a story, driving awareness and store visits."
      }
    ]
  },
  {
    id: "films",
    title: "Films",
    icon: Play,
    items: [
      {
        name: "Kodai International School",
        description: "We produced evocative brand films that showcase campus life and the school's global ethos, blending cinematic visuals with heartfelt storytelling to connect with parents and prospective students worldwide.",
        videos: ["-tEI_Hye3zY"]
      },
      {
        name: "Shyaway",
        description: "For Shyaway, we did a bold social-experiment film that uncovered the quiet double standard in innerwear shopping. With candid questions and real reactions, it sparked lively conversations, challenged cultural taboos, and urged audiences to reflect on their own role in the bias.",
        videos: ["hUWElJPhrDE"]
      },
      {
        name: "Shriram Finance",
        description: "We created high-impact digital commercials and informative films that simplify finance for everyday audiences, driving trust and awareness while spotlighting Shriram's customer-first approach.",
        videos: ["Wz-3lQCSXA4", "YRy0HslRqns"]
      },
      {
        name: "Prince Jewellery",
        description: "Our product films and festive TVCs captured the sparkle of Prince's collections through rich visuals and emotive narratives, boosting both in-store footfall and online conversions.",
        videos: ["2mys2IOCOU4"]
      },
      {
        name: "M2P",
        description: "We developed sleek, technology-forward brand films and explainer videos that bring M2P's fintech innovations to life, making complex solutions easy to understand and exciting to explore.",
        videos: ["B_dvCS1j9nI"]
      },
      {
        name: "GILD",
        description: "We produced a digital ad for GILD, India's first spend account, showcasing how users can earn 2% gold on every spend and 6.5% interest on deposits. The film invited people to imagine deposits that keep growing while they spend and to reflect on their own spending habits.",
        videos: ["jgpCZTQjgKc"]
      },
      {
        name: "VRX",
        description: "We produced bold, cinematic property films and digital walkthroughs for VRX, showcasing premium spaces and driving qualified leads through high-impact visual storytelling.",
        videos: ["eP6PmhQvmH8", "nzOxl7k_yCw", "eB9Rktai69U", "-23gFs14jxI", "-FHenwo2k8U", "kQE02wRlK6s"]
      },
      {
        name: "Kaleesuwari",
        description: "We crafted vibrant recipe films and festival-driven commercials that celebrate taste and health in equal measure, strengthening Kaleesuwari's connection with families across India.",
        videos: [
          "NJI2Kqzl3Xw",
          "https://drive.google.com/file/d/19i7W0AvHTqn3sBNFfnC58RT39Wqxpu19/view",
          "https://drive.google.com/file/d/1oJrOF73ou0enyYF5m8GUY9s89ZSf4kVo/view",
          "https://drive.google.com/file/d/1r6g96XvhFz7fVDDbBNDidDoEsbyDDD4R/view"
        ]
      },
      {
        name: "India Cements",
        description: "We partnered with India Cements for its 75th anniversary to conceptualize and produce a corporate film that celebrates the brand's legacy and underscores its core positioning of making dreams come true with infrastructure.",
        videos: ["WiIli88YWrQ"]
      },
      {
        name: "Savorite",
        description: "Capturing the essence of flavor and tradition, our films for Savorite present their products as the heart of every meal through appetizing visuals and warm storytelling.",
        videos: ["ViM7tRkiyv8"]
      },
      {
        name: "Jiraaf",
        description: "We produced a cinematic brand film for Jiraaf that simplifies high-yield investment opportunities, blending sleek animation with clear, compelling storytelling to build trust and drive investor engagement.",
        videos: ["ayP3Pu5T1eI"]
      },
      {
        name: "Government of Tamil Nadu",
        description: "Adwants partnered with the Government of Tamil Nadu to produce a series of impactful films that document state initiatives, social welfare programs, and cultural milestones with cinematic depth and clarity.",
        videos: [
          "https://drive.google.com/file/d/1FWzh53ZjCJqdDW7V0oq0wUiUtglf8gkU/view",
          "https://drive.google.com/file/d/1WUs-ELH8eN2J6ujR6rKDA1DYUYCx5bvd/view",
          "https://drive.google.com/file/d/149r8BVl4whWbdJvqkuFbAVR9PIAtSl9J/view"
        ],
        caseStudies: [
          { label: "View Project Folder", url: "https://drive.google.com/drive/folders/1XkQtCVSXfgL1VA838gz4AF5O8cqDMLVX" }
        ]
      },
      {
        name: "TN Working Women's Hostels Corp",
        description: "We created informative and reassuring films for the TN Working Women's Hostels Corp, highlighting safe, high-quality residential solutions through heartwarming visuals and authentic narratives.",
        videos: [
          "https://drive.google.com/file/d/1uyUAsfFzdrxe-YwAwZMWmDF2fDPI4t1i/view",
          "04MVnXqkL6Q"
        ]
      }
    ]
  },
  {
    id: "websites",
    title: "Websites",
    icon: Globe,
    items: [
      {
        name: "Hatsun Agro",
        description: "We designed a clean, user-friendly site that showcases Hatsun's diverse dairy portfolio while streamlining product discovery and distributor connections across India.",
        websiteUrl: "https://www.hap.in/"
      },
      {
        name: "Panasonic Cooking India",
        description: "We designed and developed the ESACO website for Panasonic Cooking India, delivering a sleek interface and smart UX that showcases kitchen solutions with interactive product pages, recipe content, and seamless e-commerce features.",
        websiteUrl: "https://pcf.panasonic.co.in/"
      },
      {
        name: "Prince Jewellery",
        description: "We created a sophisticated digital flagship that reflects the brand's refined aesthetic, offering rich product showcases, easy appointment booking, and a smooth, secure path to purchase.",
        websiteUrl: "https://www.princejewellery.com/"
      },
      {
        name: "Kaleesuwari",
        description: "For Kaleesuwari's FMCG brands, we created a content-rich platform that highlights heritage, product variety, and easy B2B/B2C navigation, driving both consumer trust and trade enquiries.",
        websiteUrl: "https://kaleesuwari.com/"
      },
      {
        name: "Krea University",
        description: "We crafted a dynamic digital presence for Krea, blending modern aesthetics with intuitive information architecture to guide students, parents, and faculty through admissions and academic offerings.",
        websiteUrl: "https://krea.edu.in/"
      },
      {
        name: "Macaw Paints",
        description: "We built a vibrant, color-rich website that not only inspires homeowners and professionals with interactive shade selectors and trend galleries, but also drives online enquiries and connects dealers with customers effortlessly.",
        websiteUrl: "https://macawpaints.com/"
      },
      {
        name: "Nippon Paints",
        description: "We delivered a bold, visually engaging website for Nippon Paints that showcases innovation and product expertise while enabling effortless exploration of color palettes and solutions.",
        websiteUrl: "https://www.nipponpaint.co.in/"
      },
      {
        name: "Donna Rossi",
        description: "We designed and developed the official digital experience for Donna Rossi, an premium Italian wardrobe and kitchen brand. The platform features an immersive showcase of high-end finishes and modular designs.",
        websiteUrl: "https://donnarossi.com/"
      }
    ]
  }
];

// Logo Mappings
const logoMap: Record<string, string> = {
  // Branding
  "Macaw": "Macaw Logo-01.png",
  "Macaw Paints": "Macaw Logo-01.png",
  "Cothas Coffee": "Cothas Coffee Logo.png",
  "GRT": "GRT Logo.png",
  "GRT Hotels & Resorts": "GRT Logo.png",
  "GRT Hotels and Resorts": "GRT Logo.png",
  "GRT Hotels & Resorts – F&B": "GRT Logo.png",
  "TTE": "TTE Logo.png",
  "TTE – Tamil Nadu Travel Expo": "TTE Logo.png",
  "Nippon": "Nippon Paint Logo.png",
  "Nippon Paints": "Nippon Paint Logo.png",
  "HIT": "HITS-Logo.png",
  "Hindustan University": "HITS-Logo.png",
  "Hindustan University (HIET, HITS, CODE)": "HITS-Logo.png",
  "Hindustan Institute of Technology (HIT)": "HITS-Logo.png",
  "Cardia": "Kaleesuwari Logo.png",
  "Cardia – Kaleesuwari Refinery Private Limited": "Kaleesuwari Logo.png",
  "Mango Hills": "V-logo-Color.png",
  "Mango Hils": "V-logo-Color.png",
  "Mango Hill": "V-logo-Color.png",
  "Mango Hill Hotels & Resorts": "V-logo-Color.png",
  "Krea": "kis_2-01.png",
  "Krea University": "kis_2-01.png",
  "Eldia": "Eldia logo.png",
  "Prince": "Prince Logo.png",
  "Prince Jewellery": "Prince Logo.png",
  "Donna Rossi": "donna-rossi.png",
  "GILD": "Gild logo.png",
  "MP Developers": "mp-developers.png",
  
  // Performance
  "Hatsun": "HATSUN LOGO.png",
  "Hatsun Agro": "HATSUN LOGO.png",
  "HAP": "HATSUN LOGO.png",
  "Kaleesuwari": "Kaleesuwari Logo.png",
  "Panasonic": "Panasonic Logo.png",
  "Panasonic Cooking India": "Panasonic Logo.png",
  
  // Films & Cultural
  "Kodai International School": "kis_2-01.png",
  "Shyaway": "shyawaylogo.png",
  "Shriram Finance": "Shriram Finance Logo.png",
  "M2P": "m2p-og-logo.png",
  "VRX": "VRX Logo.png",
  "India Cements": "India Cement Logo.png",
  "India Cement": "India Cement Logo.png",
  "Savorit": "SAVORIT LOGO-min (1) (1)-600x315w (1).png",
  "Savorite": "SAVORIT LOGO-min (1) (1)-600x315w (1).png",
  "Jiraaf": "Jiraaf.png",
  "Government of Tamil Nadu": "Tamil_Nadu_Emblem.png",
  "TN Working Women's Hostels Corp": "WWH.png"
};

// Component
export default function WorkPage() {
  const [activeCategory, setActiveCategory] = useState(workCategories[0]);
  const [selectedBrand, setSelectedBrand] = useState<WorkItem | null>(null);
  const [selectedGalleryImage, setSelectedGalleryImage] = useState<{ images: string[], index: number } | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load client logos
  // Load both client logos and work assets for more complete logo coverage
  const logoAssets = useMemo(() => {
    const clients = import.meta.glob("../assets/Clients/*.{png,jpg,jpeg,svg,webp}", { eager: true });
    const works = import.meta.glob("../assets/home-works/*.{png,jpg,jpeg,svg,webp}", { eager: true });
    return { ...clients, ...works };
  }, []);

  const getLogoUrl = (brandName: string) => {
    // 1. Check explicit mapping
    const mappedFile = logoMap[brandName];
    if (mappedFile) {
      const entry = Object.entries(logoAssets).find(([path]) => path.includes(mappedFile));
      if (entry) return (entry[1] as any).default;
    }
    
    // 2. Fuzzy search by brand name in all assets
    const normalizedName = brandName.toLowerCase();
    const fuzzyEntry = Object.entries(logoAssets).find(([path]) => {
      const filename = path.split('/').pop()?.toLowerCase() || '';
      return filename.includes(normalizedName) || normalizedName.includes(filename.split('.')[0]);
    });
    
    if (fuzzyEntry) return (fuzzyEntry[1] as any).default;
    
    return null;
  };

  useEffect(() => {
    setIsLoaded(true);
    window.scrollTo(0, 0);
  }, []);

  // Lock body scroll when showcase is open
  useEffect(() => {
    if (selectedBrand || selectedGalleryImage) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedBrand, selectedGalleryImage]);

  // Sync state to URL (optional but good for UX)
  useEffect(() => {
    const parts = window.location.pathname.split('/').filter(Boolean);
    if (parts.length > 1) {
      const cat = workCategories.find(c => c.id === parts[1]);
      if (cat) setActiveCategory(cat);
    }
  }, []);

  const handleCategoryChange = (category: Category) => {
    setActiveCategory(category);
    window.history.pushState(null, "", `/work/${category.id}`);
  };

  return (
    <main className="bg-adwants-white min-h-screen pt-20 sm:pt-24 lg:pt-32 pb-20 relative overflow-hidden select-none">
      
      {/* Background Decorative Elements - More Modern & Atmospheric */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10 bg-[#fafafa]">
        <motion.div 
          animate={{ 
            x: [0, 100, 0], 
            y: [0, 50, 0],
            scale: [1, 1.2, 1],
            rotate: [0, 45, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-gradient-to-br from-adwants-red/10 to-transparent blur-[120px] opacity-60" 
        />
        <motion.div 
          animate={{ 
            x: [0, -80, 0], 
            y: [0, 100, 0],
            scale: [1, 1.3, 1],
            rotate: [0, -30, 0]
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-15%] left-[-10%] w-[70vw] h-[70vw] rounded-full bg-gradient-to-tr from-adwants-black/5 to-transparent blur-[150px] opacity-40" 
        />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 md:px-12 lg:px-20 relative z-10">
        
        {/* Hero Section */}
        <header className="mb-10 sm:mb-16 md:mb-24 flex flex-col md:flex-row justify-between items-start md:items-end gap-4 sm:gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-[5.5rem] font-bold uppercase tracking-tighter leading-[0.9] text-adwants-black">
              the <span className="font-serif italic font-light text-adwants-red normal-case tracking-normal">evidence.</span>
            </h1>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-adwants-black/60 uppercase tracking-[0.2em] text-[10px] sm:text-[11px] font-black md:max-w-xs md:text-right leading-relaxed"
          >
            We don't just build brands; we build legacies. Explore how we’ve moved people and businesses across the globe.
          </motion.p>
        </header>

        {/* Categories Tab Navigation */}
        <div className="mb-12 sticky top-24 z-40 bg-adwants-white/80 backdrop-blur-xl py-4 -mx-4 px-4 sm:mx-0 sm:px-0 border-b border-adwants-black/5">
          <div className="flex overflow-x-auto no-scrollbar gap-1 sm:gap-2 items-center">
            {workCategories.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory.id === cat.id;
              
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat)}
                  className={`relative flex-shrink-0 flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 group`}
                >
                  {isActive && (
                    <motion.div 
                      layoutId="activeCategory"
                      className="absolute inset-0 bg-adwants-red rounded-full shadow-lg shadow-adwants-red/20"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <Icon className={`w-4 h-4 relative z-10 transition-colors duration-300 ${isActive ? "text-white" : "text-adwants-black/40 group-hover:text-adwants-red"}`} />
                  <span className={`text-[10px] font-bold uppercase tracking-[0.2em] relative z-10 transition-colors duration-300 whitespace-nowrap ${isActive ? "text-white" : "text-adwants-black/60 group-hover:text-adwants-red"}`}>
                    {cat.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Logo Grid */}
        <motion.div
          key={activeCategory.id}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 sm:gap-8 md:gap-10"
        >
          {activeCategory.items.map((brand, idx) => {
            const logoUrl = getLogoUrl(brand.name);
            
            return (
              <motion.div
                key={brand.name + idx}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.03, duration: 0.6 }}
                className="group/brand flex flex-col gap-4"
              >
                <div className="aspect-square w-full relative">
                  <div className="absolute inset-0">
                    <GlassTiltCard className="group cursor-pointer h-full">
                      <div 
                        onClick={() => setSelectedBrand(brand)}
                        className="w-full h-full bg-white rounded-[2.5rem] border border-black/[0.03] shadow-[0_15px_40px_-20px_rgba(0,0,0,0.1)] hover:shadow-[0_40px_80px_-25px_rgba(214,37,69,0.2)] transition-all duration-700 overflow-hidden relative flex flex-col items-center justify-center p-8 sm:p-10"
                      >
                        {/* Content Layer */}
                        <div className="relative z-10 w-full h-full flex flex-col items-center justify-center">
                          {/* Logo or Placeholder */}
                          {logoUrl ? (
                            <div className="w-full h-full relative flex items-center justify-center transition-transform duration-700 group-hover:scale-110 p-4">
                              <img 
                                src={logoUrl} 
                                alt={brand.name}
                                className={`w-full h-full object-contain ${
                                ['gild', 'donna rossi'].includes(brand.name.toLowerCase()) ? 'invert p-4' : 'p-2'
                              }`}
                              />
                            </div>
                          ) : (
                            <div className="flex flex-col items-center justify-center h-full group-hover:scale-110 transition-transform duration-700">
                              <span className="text-5xl font-serif italic text-adwants-red/20 group-hover:text-adwants-red transition-all duration-700 drop-shadow-sm">
                                {brand.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                              </span>
                            </div>
                          )}
                        </div>
                        
                        {/* Interactive Background Elements */}
                        <div className="absolute inset-0 bg-gradient-to-br from-adwants-red/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                        <div className="absolute inset-0 border-[1.5px] border-adwants-red/0 group-hover:border-adwants-red/10 rounded-[2.5rem] transition-colors duration-700 pointer-events-none" />
                      </div>
                    </GlassTiltCard>
                  </div>
                </div>
                
                {/* Brand Name Label - Neat & Modern */}
                <div className="text-center px-2">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-adwants-black/40 group-hover/brand:text-adwants-red transition-colors duration-500 truncate">
                    {brand.name}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Our Glory Section (Exact Replica from Home) */}
        <section className="mt-24 sm:mt-32 md:mt-48 pt-8 pb-14 sm:pt-10 sm:pb-20 lg:pt-14 lg:pb-28 bg-adwants-black text-adwants-white overflow-hidden relative rounded-[3rem] -mx-4 sm:-mx-6 md:-mx-12 lg:-mx-20 px-4 sm:px-6 md:px-16 lg:px-24 xl:px-32">
          {/* Decorative background blur */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-adwants-red/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-white/5 rounded-full blur-[150px] pointer-events-none" />

          <div className="max-w-screen-2xl mx-auto relative z-10">
            <div className="mb-12 sm:mb-16 md:mb-24 text-center">
              <motion.h2
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="text-4xl sm:text-5xl md:text-8xl font-bold uppercase tracking-tighter text-white"
              >
                Our{" "}
                <span className="font-serif italic text-adwants-red font-light lowercase">
                  glory
                </span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mt-6 text-white/50 uppercase tracking-[0.2em] text-sm font-medium"
              >
                Recognized by the world's most prestigious creative institutions
              </motion.p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8 md:gap-12">
              {[
                { 
                  title: "Global Creative Excellence", 
                  subtitle: "The Dieline Awards", 
                  category: "GOLD PENCIL",
                  image: awardImg1 
                },
                { 
                  title: "Digital Innovation", 
                  subtitle: "Campaign Brief Asia", 
                  category: "GRAND PRIX",
                  image: awardImg2 
                },
                { 
                  title: "Design Feature Showcase", 
                  subtitle: "Packaging of the World", 
                  category: "PLATINUM",
                  image: awardImg3 
                },
                { 
                  title: "Agency of the Year", 
                  subtitle: "MADDYS Awards", 
                  category: "WINNER",
                  image: awardImg4 
                },
                { 
                  title: "Digital Creative Impact", 
                  subtitle: "afaqs! Awards", 
                  category: "GOLD",
                  image: awardImg5 
                },
                { 
                  title: "Packaging Craft", 
                  subtitle: "Ads of the World", 
                  category: "BEST IN SHOW",
                  image: awardImg6 
                },
                { 
                  title: "Innovation in Media", 
                  subtitle: "Global Media Awards", 
                  category: "PLATINUM",
                  image: awardImg7 
                },
                { 
                  title: "Creative Storytelling", 
                  subtitle: "Advertising Age", 
                  category: "GRAND PRIX",
                  image: awardImg8 
                },
                { 
                  title: "Television Excellence", 
                  subtitle: "Best Ads on TV", 
                  category: "GOLD",
                  image: awardImg9 
                },
              ].map((award, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ 
                    duration: 0.8, 
                    delay: (index % 3) * 0.1,
                    ease: "easeOut" 
                  }}
                >
                  <GlassTiltCard className="aspect-[3/4]">
                    <div className="relative h-full w-full rounded-[2.5rem] overflow-hidden border border-white/10 group/trophy shadow-2xl bg-black">
                      
                      {/* Full-Bleed Award Image */}
                      <motion.div 
                        className="absolute inset-0 z-0"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                      >
                        <img 
                          src={award.image} 
                          alt={award.title}
                          className="w-full h-full object-cover grayscale-[0.2] group-hover/trophy:grayscale-0 transition-all duration-700"
                        />
                      </motion.div>

                      {/* Surface Gloss / Reflections */}
                      <div className="absolute inset-0 z-10 pointer-events-none">
                        {/* Top-Left Sharp Highlight */}
                        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-40 group-hover/trophy:opacity-60 transition-opacity duration-700" />
                        
                        {/* Bottom-Right Deep Shadow */}
                        <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-tl from-black/40 via-transparent to-transparent" />
                        
                        {/* Seamless Continuous Diagonal Glass Shine */}
                        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[2.5rem]">
                          <motion.div 
                            initial={{ x: "-150%", y: "-150%", rotate: -45 }}
                            animate={{ x: "150%", y: "150%", rotate: -45 }}
                            transition={{ 
                              duration: 8, 
                              repeat: Infinity, 
                              ease: "linear"
                            }}
                            className="absolute top-0 left-0 w-[200%] h-[40px] bg-white/15 blur-[40px]"
                            style={{ transformOrigin: "center" }}
                          />
                        </div>

                        {/* Additional Sharp Hover Glint */}
                        <motion.div 
                          className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-35deg] z-20"
                          initial={false}
                          whileHover={{ x: "300%" }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                        />
                      </div>

                      {/* Edge Lighting (Simulates glass thickness) */}
                      <div className="absolute inset-0 z-20 pointer-events-none rounded-[2.5rem] border-[1.5px] border-white/20 border-t-white/40 border-l-white/40" />

                      {/* Information Overlay */}
                      <div className="absolute inset-0 z-30 p-8 flex flex-col justify-between items-start">
                        {/* Category Badge - Glass style */}
                        <motion.div 
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          className="bg-adwants-red/20 backdrop-blur-md text-adwants-white text-[9px] font-black px-3 py-1 rounded-full tracking-[0.2em] border border-white/10 uppercase"
                        >
                          {award.category}
                        </motion.div>

                        <div className="w-full">
                          {/* Divider */}
                          <motion.div 
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            className="w-12 h-[2px] bg-adwants-red mb-4 origin-left"
                          />
                          
                          {/* Award Title */}
                          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-1 uppercase drop-shadow-lg">
                            {award.title}
                          </h3>
                          
                          {/* Subtitle */}
                          <p className="text-[11px] font-medium tracking-[0.1em] text-white/60 uppercase">
                            {award.subtitle}
                          </p>
                        </div>
                      </div>

                      {/* Inner Shadow for Depth */}
                      <div className="absolute inset-0 z-[5] bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover/trophy:opacity-40 transition-opacity duration-500" />
                    </div>
                  </GlassTiltCard>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Full-screen Detail Showcase */}
      <AnimatePresence>
        {selectedBrand && (() => {
          const showcaseImages = getShowcaseImages(activeCategory.title, selectedBrand.name);
          const heroImage = showcaseImages[0] || `https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071&auto=format&fit=crop`;
          const galleryImages = showcaseImages.length > 1 ? showcaseImages.slice(1) : showcaseImages;

          return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-adwants-white overflow-y-auto pointer-events-auto selection:bg-adwants-red selection:text-white"
          >
            {/* Sticky Header */}
            <header className="sticky top-0 z-50 w-full bg-adwants-white/95 backdrop-blur-md border-b border-adwants-black/5 px-6 sm:px-12 md:px-20 py-8 flex justify-between items-center">
              <button 
                onClick={() => setSelectedBrand(null)}
                className="flex items-center gap-4 text-xs font-bold uppercase tracking-[0.3em] text-adwants-black hover:text-adwants-red transition-all group scale-110"
              >
                <div className="w-8 h-8 rounded-full border border-adwants-black/10 flex items-center justify-center group-hover:border-adwants-red group-hover:bg-adwants-red transition-all">
                  <ArrowLeft className="w-4 h-4 group-hover:text-white transition-colors" />
                </div>
                Back to Works
              </button>
              
              <div className="flex flex-col items-end">
                <h2 className="text-xl md:text-2xl font-serif italic text-adwants-black">
                  {selectedBrand.name} <span className="text-adwants-black/20 mx-2">—</span> <span className="text-adwants-black/40">{activeCategory.title}</span>
                </h2>
              </div>
            </header>

            {/* Content Container */}
            <div className="max-w-screen-2xl mx-auto px-6 md:px-12 lg:px-20 py-12 md:py-24">
              
              {/* Hero Section */}
              <div className={`grid grid-cols-1 ${activeCategory.id === "films" ? "" : "lg:grid-cols-2"} gap-12 md:gap-20 items-center mb-20 md:mb-32`}>
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className={activeCategory.id === "films" ? "max-w-4xl mx-auto text-center" : ""}
                >
                  <p className="text-adwants-red font-bold uppercase tracking-[0.3em] text-[10px] mb-6">
                    {activeCategory.id === "films" ? "Film & Motion" : 
                     activeCategory.id === "websites" ? "Digital Platform" : 
                     activeCategory.id === "performance" ? "Strategy & Growth" : "Branding Identity"}
                  </p>
                  <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tighter leading-[0.9] text-adwants-black mb-8">
                    {selectedBrand.name}
                  </h1>
                  <p className={`text-lg md:text-xl font-light text-adwants-black/70 leading-relaxed mb-10 ${activeCategory.id === "films" ? "mx-auto" : "max-w-xl"}`}>
                    {selectedBrand.description}
                  </p>

                  <div className="flex flex-wrap gap-4 mb-12">
                    {selectedBrand.websiteUrl && (
                      <motion.a
                        href={selectedBrand.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="inline-flex items-center gap-4 px-10 py-5 bg-adwants-black text-white rounded-full font-bold uppercase tracking-[0.2em] text-[11px] hover:bg-adwants-red transition-all duration-300 group shadow-2xl"
                      >
                        Visit Website
                        <ExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </motion.a>
                    )}

                    {selectedBrand.caseStudies?.map((cs, idx) => (
                      <motion.a
                        key={idx}
                        href={cs.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 + (idx * 0.1) }}
                        className="inline-flex items-center gap-4 px-10 py-5 bg-adwants-black text-white rounded-full font-bold uppercase tracking-[0.2em] text-[11px] hover:bg-adwants-red transition-all duration-300 group shadow-2xl"
                      >
                        {cs.label || "View Case Study"}
                        <ExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </motion.a>
                    ))}
                  </div>
                  
                  <div className={`pt-8 border-t border-adwants-black/10 ${activeCategory.id === "films" ? "inline-block text-left" : ""}`}>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-adwants-black/40 mb-2">Client</p>
                    <p className="text-2xl font-serif italic text-adwants-black/80">{selectedBrand.name}</p>
                  </div>
                </motion.div>

                {activeCategory.id !== "films" && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, x: 30 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
                    onClick={() => setSelectedGalleryImage({ images: showcaseImages.length > 0 ? showcaseImages : [heroImage], index: 0 })}
                    className={`relative rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl group border border-adwants-black/5 cursor-pointer ${
                      activeCategory.id === "websites" ? "aspect-auto" : "aspect-square md:aspect-[4/5] lg:aspect-square"
                    }`}
                  >
                    <img 
                      src={heroImage}
                      alt={selectedBrand.name}
                      className={`w-full h-full transition-transform duration-[3s] group-hover:scale-110 ${
                        activeCategory.id === "websites" ? "object-contain" : "object-cover"
                      }`}
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 hover:bg-white/20 hover:scale-110">
                        <Maximize2 className="text-white w-6 h-6" />
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Gallery Section: Matching Reference Image 2 */}
              {activeCategory.id !== "websites" && (
                <div className="space-y-12 md:space-y-20">
                  <div className="flex justify-between items-end border-b border-adwants-black/10 pb-8">
                    <h3 className="text-2xl md:text-4xl font-serif italic text-adwants-black">The Showcase</h3>
                    {activeCategory.id !== "films" && (
                      <p className="text-[10px] font-bold uppercase tracking-widest text-adwants-black/40">
                        {galleryImages.length} {galleryImages.length === 1 ? 'Asset' : 'Assets'} Available
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14">
                    {selectedBrand.videos ? (
                      selectedBrand.videos.map((videoId, vIdx) => (
                        <motion.div
                          key={vIdx}
                          initial={{ opacity: 0, y: 40 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, margin: "-100px" }}
                          transition={{ delay: vIdx * 0.1, duration: 0.8 }}
                          className="group flex flex-col gap-6"
                        >
                          <div className="relative rounded-[2rem] md:rounded-[3rem] overflow-hidden bg-black aspect-video shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] group-hover:shadow-[0_45px_100px_-20px_rgba(0,0,0,0.4)] transition-all duration-700 border border-adwants-black/10">
                            <iframe
                              className="w-full h-full"
                              src={videoId.includes('drive.google.com') 
                                ? videoId.split('?')[0].replace('/view', '/preview').replace('/edit', '/preview')
                                : `https://www.youtube.com/embed/${videoId}?rel=0`}
                              title={`${selectedBrand.name} video ${vIdx + 1}`}
                              frameBorder="0"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                            />
                          </div>
                          <div className="px-2">
                            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-adwants-red mb-2">
                              {selectedBrand.name} — Film {vIdx + 1}
                            </p>
                          </div>
                        </motion.div>
                      ))
                    ) : (
                      (galleryImages.length > 0 ? galleryImages : [heroImage]).map((img, itemIdx) => (
                        <motion.div
                          key={itemIdx}
                          initial={{ opacity: 0, y: 40 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, margin: "-100px" }}
                          transition={{ delay: itemIdx * 0.1, duration: 0.8 }}
                          className="group flex flex-col gap-6"
                        >
                          <div 
                            onClick={() => setSelectedGalleryImage({ images: galleryImages.length > 0 ? galleryImages : [heroImage], index: itemIdx })}
                            className={`relative rounded-[2rem] md:rounded-[3rem] overflow-hidden bg-white shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] group-hover:shadow-[0_45px_100px_-20px_rgba(0,0,0,0.15)] transition-all duration-700 border border-adwants-black/5 cursor-pointer ${
                              activeCategory.id === "websites" ? "aspect-auto" : "aspect-[14/10]"
                            }`}
                          >
                            <img 
                              src={img}
                              alt={`${selectedBrand.name} work ${itemIdx + 1}`}
                              className={`w-full h-full transition-transform duration-[2s] group-hover:scale-110 ${
                                activeCategory.id === "websites" ? "object-contain" : "object-cover"
                              }`}
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                              <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 hover:bg-white/20 hover:scale-110">
                                <Maximize2 className="text-white w-6 h-6" />
                              </div>
                            </div>
                          </div>
                          <div className="px-2">
                            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-adwants-red mb-2">
                              {selectedBrand.name} — Asset {itemIdx + 1}
                            </p>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* Footer CTA */}
              <div className="mt-32 pt-20 border-t border-adwants-black/10 text-center">
                 <h4 className="text-3xl md:text-5xl font-bold uppercase tracking-tighter mb-8">
                   Ready to move your business?
                 </h4>
                 <button 
                   onClick={() => {
                     setSelectedBrand(null);
                     setTimeout(() => {
                        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                     }, 500);
                   }}
                   className="inline-flex items-center gap-3 px-10 py-5 bg-adwants-red text-white rounded-full font-bold uppercase tracking-widest text-sm hover:bg-adwants-black shadow-2xl shadow-adwants-red/20 transition-all duration-300 group"
                 >
                   Start a Conversation
                   <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                 </button>
              </div>
            </div>
          </motion.div>
          );
        })()}
      </AnimatePresence>
      <AnimatePresence>
        {selectedGalleryImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-8 md:p-12 lg:p-20 bg-adwants-black/95 backdrop-blur-2xl selection:bg-adwants-red selection:text-white"
          >
            {/* Close Overlay */}
            <div 
              className="absolute inset-0 cursor-zoom-out" 
              onClick={() => setSelectedGalleryImage(null)} 
            />

            {/* Close Button */}
            <motion.button
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-8 right-8 z-[210] w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-adwants-red hover:border-adwants-red transition-all duration-300 group"
              onClick={() => setSelectedGalleryImage(null)}
            >
              <X className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
            </motion.button>

            {/* Navigation Buttons (if multiple images) */}
            {selectedGalleryImage.images.length > 1 && (
              <>
                <motion.button
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="absolute left-4 sm:left-8 md:left-12 z-[210] w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 group backdrop-blur-md"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedGalleryImage(prev => {
                      if (!prev) return null;
                      const nextIndex = (prev.index - 1 + prev.images.length) % prev.images.length;
                      return { ...prev, index: nextIndex };
                    });
                  }}
                >
                  <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
                </motion.button>
                <motion.button
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="absolute right-4 sm:right-8 md:right-12 z-[210] w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 group backdrop-blur-md"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedGalleryImage(prev => {
                      if (!prev) return null;
                      const nextIndex = (prev.index + 1) % prev.images.length;
                      return { ...prev, index: nextIndex };
                    });
                  }}
                >
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </>
            )}

            {/* Image Container */}
            <motion.div
              key={selectedGalleryImage.images[selectedGalleryImage.index]}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative z-[205] w-full h-full flex items-center justify-center pointer-events-none"
            >
              <img
                src={selectedGalleryImage.images[selectedGalleryImage.index]}
                alt="Showcase Full View"
                className="max-w-full max-h-full object-contain rounded-xl sm:rounded-2xl shadow-[0_50px_100px_-25px_rgba(0,0,0,0.5)] border border-white/10 pointer-events-auto"
              />
              
              {/* Image Info / Counter */}
              <div className="absolute bottom-[-40px] left-1/2 -translate-x-1/2 text-white/40 text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em] whitespace-nowrap">
                {selectedBrand?.name} — {selectedGalleryImage.index + 1} / {selectedGalleryImage.images.length}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #D62545; border-radius: 10px; }
      `}</style>
    </main>
  );
}
