/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "motion/react";
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Menu,
  X,
  Star,
  Trophy,
  Medal,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Twitter,
  Linkedin,
  Facebook,
  Lightbulb,
  Fingerprint,
  Tv,
  Smartphone,
  Video,
  Users,
  Code2,
  TrendingUp,
  Search,
  ShieldAlert,
  PenTool,
  Music,
  Youtube,
  ChevronDown,
  Check,
  Sparkles,
  MessageSquare,
  Phone,
} from "lucide-react";
import portfolioPdf from "./assets/adwants-portfolio_final.pdf";
import Loader from "./components/Loader";
import ServicesPage from "./components/ServicesPage";
import AboutPage from "./components/AboutPage";
import WorkPage from "./components/WorkPage";
import BlogPage from "./components/BlogPage";
import BlogArticlePage from "./components/BlogArticlePage";
import { AdaChatModal } from "./components/AdaChatModal";
import PrivacyPolicyPage from "./components/PrivacyPolicyPage";
import { BLOG_POSTS } from "./data/blogs";

// --- Assets ---
// You can add your images to src/assets/images and import them here
import logoImg from "./assets/images/Adwants Logo New.png";
import chaplinGif from "./assets/images/Chaplin_silhouette_gif.gif";
import adaGif from "./assets/images/Ada-gif.gif";
import playingGuitarLottie from "./assets/images/Singing and playing Music with Guitar.json";
import Lottie from "lottie-react";
import founder1 from "./assets/images/karthik-founder.png";
import founder2 from "./assets/images/prashanth-founder.png";
import team1 from "./assets/Team/Team 1.jpeg";
import team2 from "./assets/Team/Team 2.jpeg";
import teamGrp from "./assets/Team/Adwants_Pongal grp pic (1).png";
import team3 from "./assets/Team/2025-05-05 (1).jpg";
import team4 from "./assets/Team/2025-05-05 (2).jpg";
import team5 from "./assets/Team/2025-05-14.jpg";
import team6 from "./assets/Team/Team image 6.jpeg";

// --- Client Logos are now handled dynamically via import.meta.glob in the component ---

// --- Home Works ---
import work1 from "./assets/home-works/Cold-Beverages-1-scaled.webp";
import work2 from "./assets/home-works/GRT .png";
import work3 from "./assets/home-works/India Cements.png";
import work4 from "./assets/home-works/Switch_World Wildlife Day (2).jpg";
import work5 from "./assets/home-works/M2P Fintech.png";
import work6 from "./assets/home-works/ShyAway.png";
import work7 from "./assets/home-works/VRX Ashwin.png";
import work8 from "./assets/home-works/Prince.png";
import work9 from "./assets/home-works/GRT Kalyanam.png";

// --- Awards ---
import awardImg1 from "./assets/awards/freepik__adwants-award1-as-the-main-subject-pencil-award-pr__45239.png";
import awardImg2 from "./assets/awards/freepik__adwants-award1-as-the-main-subject-preserve-exact-__45235.png";
import awardImg3 from "./assets/awards/freepik__do-not-change-object-position-under-any-conditionp__45247.png";
import awardImg4 from "./assets/awards/freepik__do-not-change-object-position-under-any-conditions__45246.png";
import awardImg5 from "./assets/awards/freepik__strict-imagetoimage-edit-img1-keep-the-pencil-awar__45242.png";
import awardImg6 from "./assets/awards/freepik__adwants-award1-as-the-main-subject-pencil-award-pr__45238.jpeg";
import awardImg7 from "./assets/awards/freepik__do-not-change-object-position-under-any-conditionp__45244.jpeg";
import awardImg8 from "./assets/awards/freepik__strict-edit-of-input-image-img1-no-composition-cha__45241.jpeg";
import awardImg9 from "./assets/awards/freepik__use-the-input-image-as-the-exact-base-do-not-recre__45240.jpeg";

// --- Components ---

const CustomCursor = () => {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfigDot = { damping: 30, stiffness: 800, mass: 0.2 };
  const cursorXSpringDot = useSpring(cursorX, springConfigDot);
  const cursorYSpringDot = useSpring(cursorY, springConfigDot);

  const springConfigRing = { damping: 35, stiffness: 450, mass: 0.5 };
  const cursorXSpringRing = useSpring(cursorX, springConfigRing);
  const cursorYSpringRing = useSpring(cursorY, springConfigRing);

  const [isHovering, setIsHovering] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Detect touch device — hide custom cursor entirely
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!hasFinePointer) {
      setIsTouchDevice(true);
      return;
    }

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isClickable =
        target.tagName.toLowerCase() === "a" ||
        target.tagName.toLowerCase() === "button" ||
        target.closest("a") ||
        target.closest("button") ||
        target.closest(".cursor-pointer");

      const isTextInput =
        target.tagName.toLowerCase() === "input" ||
        target.tagName.toLowerCase() === "textarea";

      setIsHovering(!!isClickable);
      setIsHidden(!!isTextInput);
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY]);

  if (isTouchDevice) return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-3 h-3 bg-adwants-red rounded-full pointer-events-none z-[9999]"
        style={{
          x: cursorXSpringDot,
          y: cursorYSpringDot,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isHovering ? 0 : 1,
          opacity: isHidden ? 0 : 1,
        }}
        transition={{ duration: 0.2 }}
      />
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 border-2 border-adwants-red rounded-full pointer-events-none z-[9998]"
        style={{
          x: cursorXSpringRing,
          y: cursorYSpringRing,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isHovering ? 1.5 : 1,
          backgroundColor: isHovering
            ? "rgba(214, 37, 69, 0.1)"
            : "rgba(214, 37, 69, 0)",
          opacity: isHidden ? 0 : 1,
        }}
        transition={{ duration: 0.2 }}
      />
    </>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-center px-3 sm:px-4 md:px-8 lg:px-12 pt-3 sm:pt-6 pointer-events-none transition-all duration-300">
        <nav
          className={`pointer-events-auto relative flex justify-between items-center w-full max-w-screen-xl mx-auto h-14 sm:h-16 px-4 sm:px-6 md:px-8 rounded-full transition-all duration-500 text-adwants-black ${
            isScrolled
              ? "bg-white/20 backdrop-blur-xl border border-white/30 shadow-[0_8px_32px_rgba(0,0,0,0.08)]"
              : "bg-transparent border-transparent"
          }`}
        >
          {/* Logo */}
          <div className="flex-shrink-0">
            <a
               href="/"
               className="block"
             >
               <img 
                 src={logoImg} 
                 alt="ADWANTS" 
                 className="h-8 md:h-10 w-auto object-contain"
               />
             </a>
          </div>

          {/* Links */}
          <div className="hidden md:flex gap-8 font-medium text-sm uppercase tracking-widest absolute left-1/2 -translate-x-1/2">
            <a
              href="/about"
              className="hover:text-adwants-red transition-colors"
            >
              About
            </a>
            <a
              href="/work"
              className="hover:text-adwants-red transition-colors"
            >
              Work
            </a>
            
            <div className="relative group/dropdown flex items-center h-full">
              <a
                href="/services"
                className="hover:text-adwants-red transition-colors flex items-center gap-1"
              >
                Solutions <ChevronDown className="w-4 h-4 opacity-60" />
              </a>
              <div className="absolute top-[100%] left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible group-hover/dropdown:opacity-100 group-hover/dropdown:visible transition-all duration-300 z-[999]">
                <div className="w-[18rem] bg-white rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] border border-adwants-black/5 py-3 flex flex-col">
                  {[
                    { id: "strategy", title: "Strategy-Oriented Services" },
                    { id: "mainline", title: "Mainline Advertising" },
                    { id: "branding", title: "Branding" },
                    { id: "digital", title: "Digital Marketing" },
                    { id: "motion", title: "Motion Graphics" },
                    { id: "influencer", title: "Influencer Marketing" },
                    { id: "web", title: "Web Design & Development" },
                    { id: "performance", title: "Performance Marketing" },
                    { id: "orm", title: "Online Reputation" },
                    { id: "seo", title: "SEO" },
                    { id: "tvc", title: "TVC Scripting" }
                  ].map(sol => (
                    <a 
                      key={sol.id} 
                      href={`/services/${sol.id}`} 
                      className="px-6 py-2.5 text-[14px] normal-case tracking-normal font-medium font-sans text-[#1a1a1a] hover:bg-adwants-red/5 hover:text-adwants-red transition-colors text-left"
                    >
                      {sol.title}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <a
              href="/blog"
              className="hover:text-adwants-red transition-colors"
            >
              Blogs
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex-shrink-0">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? (
                <X className="w-6 h-6 sm:w-8 sm:h-8" />
              ) : (
                <Menu className="w-6 h-6 sm:w-8 sm:h-8" />
              )}
            </button>
          </div>

          {/* Button */}
          <div className="hidden md:block flex-shrink-0">
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-adwants-red text-adwants-white px-6 py-2.5 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-adwants-black transition-colors shadow-md"
            >
              Start a Conversation
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-[70px] sm:top-[90px] left-3 right-3 sm:left-4 sm:right-4 rounded-2xl sm:rounded-3xl bg-white/90 backdrop-blur-2xl border border-white/50 text-adwants-black p-5 sm:p-6 flex flex-col gap-4 sm:gap-6 md:hidden z-40 shadow-2xl max-h-[calc(100dvh-90px)] overflow-y-auto"
          >
            <a
              href="/about"
              onClick={() => setIsOpen(false)}
              className="text-xl sm:text-2xl font-serif italic hover:text-adwants-red transition-colors"
            >
              About
            </a>
            <a
              href="/work"
              onClick={() => setIsOpen(false)}
              className="text-xl sm:text-2xl font-serif italic hover:text-adwants-red transition-colors"
            >
              Work
            </a>
            <div className="flex flex-col">
              <button
                onClick={() => setSolutionsOpen(!solutionsOpen)}
                className="text-xl sm:text-2xl font-serif italic hover:text-adwants-red transition-colors flex items-center justify-between w-full"
              >
                Solutions
                <ChevronDown className={`w-5 h-5 text-adwants-black/40 transition-transform duration-300 ${solutionsOpen ? "rotate-180 text-adwants-red" : ""}`} />
              </button>
              <AnimatePresence>
                {solutionsOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="ml-4 mt-2 flex flex-col gap-1.5 border-l-2 border-adwants-red/20 pl-4">
                      {[
                        { id: "strategy", title: "Strategy" },
                        { id: "branding", title: "Branding" },
                        { id: "digital", title: "Digital Marketing" },
                        { id: "web", title: "Web Design" },
                        { id: "performance", title: "Performance" },
                        { id: "seo", title: "SEO" },
                      ].map(sol => (
                        <a
                          key={sol.id}
                          href={`/services/${sol.id}`}
                          onClick={() => setIsOpen(false)}
                          className="text-sm font-medium text-adwants-black/60 hover:text-adwants-red transition-colors py-1"
                        >
                          {sol.title}
                        </a>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <a
              href="/blog"
              onClick={() => setIsOpen(false)}
              className="text-xl sm:text-2xl font-serif italic hover:text-adwants-red transition-colors"
            >
              Blogs
            </a>
            <button 
              onClick={() => {
                setIsOpen(false);
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-adwants-red text-adwants-white px-6 py-3 sm:py-4 rounded-full text-base sm:text-lg font-bold uppercase tracking-wider mt-2 sm:mt-4 hover:bg-adwants-black transition-colors"
            >
              Start a Conversation
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 300]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -100]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  const [isHovered, setIsHovered] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    team6,
    teamGrp,
    team1,
    team2,
    team3,
    team4,
    team5,
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isHovered) {
      interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 533); // Increased speed by 1.5x
    } else {
      setCurrentSlide(0);
    }
    return () => clearInterval(interval);
  }, [isHovered, slides.length]);

  return (
    <section className="relative min-h-[60svh] sm:min-h-[82vh] flex flex-col justify-center px-4 sm:px-6 md:px-16 lg:px-24 xl:px-32 pt-16 sm:pt-24 md:pt-28 pb-4 sm:pb-6 md:pb-8 overflow-hidden bg-adwants-white">
      <div className="max-w-screen-2xl mx-auto w-full z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ y: y1, opacity }}
        >
          <h1 className="text-[1.75rem] sm:text-5xl md:text-7xl lg:text-[5.5vw] font-bold uppercase tracking-tighter leading-[0.95] sm:leading-[0.9] text-adwants-black max-w-6xl">
            Ideas that move people. <br />
            <span className="font-serif italic font-light text-adwants-red normal-case tracking-normal pr-2 sm:pr-4">
              Decisions that move business.
            </span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          style={{ y: y2, opacity }}
          className="mt-4 sm:mt-8 md:mt-12 flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 sm:gap-12 relative z-[70]"
        >
          <div className="max-w-2xl text-sm sm:text-base md:text-lg lg:text-xl font-medium text-adwants-black/70 space-y-4 sm:space-y-8 flex-grow">
            <p>
              Because every scroll, click, and choice
              <br />
              isn’t random. It’s human.
            </p>

            <div className="flex flex-row items-end justify-between gap-4">
              <div className="flex flex-row flex-wrap md:flex-nowrap gap-x-6 sm:gap-x-10 md:gap-x-12 gap-y-6 pt-4 sm:pt-6 border-t border-adwants-black/10 flex-grow">
                <div className="flex flex-col min-w-[120px]">
                  <span className="text-3xl sm:text-4xl md:text-5xl font-serif text-adwants-red mb-1 sm:mb-2 leading-none">
                    12+
                  </span>
                  <span className="text-[10px] sm:text-xs md:text-sm font-light leading-tight">
                    Years of decoding
                    <br />
                    human behaviour
                  </span>
                </div>
                <div className="flex flex-col min-w-[120px]">
                  <span className="text-3xl sm:text-4xl md:text-5xl font-serif text-adwants-red mb-1 sm:mb-2 leading-none">
                    200+
                  </span>
                  <span className="text-[10px] sm:text-xs md:text-sm font-light leading-tight">
                    Brands transformed
                    <br />
                    (and counting)
                  </span>
                </div>
                <div className="flex flex-col min-w-[120px]">
                  <span className="text-3xl sm:text-4xl md:text-5xl font-serif text-adwants-red mb-1 sm:mb-2 leading-none">
                    3
                  </span>
                  <span className="text-[10px] sm:text-xs md:text-sm font-light leading-tight">
                    Global markets,
                    <br />
                    local relevance
                  </span>
                </div>
                <div className="flex flex-col min-w-[120px]">
                  <span className="text-3xl sm:text-4xl md:text-5xl font-serif text-adwants-red mb-1 sm:mb-2 leading-none">
                    60+
                  </span>
                  <span className="text-[10px] sm:text-xs md:text-sm font-light leading-tight">
                    Strategists, creators,
                    <br />
                    problem-solvers
                  </span>
                </div>
              </div>

              {/* Mobile Recent Button */}
              <div className="lg:hidden shrink-0 mb-1">
                <motion.button
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsHovered(!isHovered);
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center justify-center w-20 h-20 rounded-full bg-adwants-black text-adwants-white hover:bg-adwants-red transition-colors group relative z-50 shrink-0"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                    className="absolute -inset-3 rounded-full border-2 border-dashed border-adwants-red transition-colors"
                  />
                  <motion.div
                    animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute inset-0 rounded-full bg-adwants-black/10 group-hover:bg-adwants-white/20 pointer-events-none"
                  />
                  <span className="text-base font-serif italic lowercase tracking-wider group-hover:scale-110 transition-transform duration-300 flex items-center gap-2 relative z-10">
                    recent
                  </span>
                </motion.button>
              </div>
            </div>
          </div>

          {/* Desktop Recent Button */}
          <div className="hidden lg:block">
            <motion.button
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center w-28 h-28 md:w-36 md:h-36 rounded-full bg-adwants-black text-adwants-white hover:bg-adwants-red transition-colors group relative z-50 shrink-0"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-4 md:-inset-5 rounded-full border-2 border-dashed border-adwants-red transition-colors"
              />
              <motion.div
                animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-0 rounded-full bg-adwants-black/10 group-hover:bg-adwants-white/20 pointer-events-none"
              />
              <span className="text-xl md:text-2xl font-serif italic lowercase tracking-wider group-hover:scale-110 transition-transform duration-300 flex items-center gap-2 relative z-10">
                recent
              </span>
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Background decorative element */}
      <motion.div
        style={{ y: y1 }}
        className="absolute top-1/4 right-[-10%] w-[50vw] h-[50vw] rounded-full bg-adwants-red/5 blur-[120px] -z-10 pointer-events-none"
      />

      {/* Slideshow Popup */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="fixed inset-0 z-[60] flex items-center justify-center cursor-pointer"
            onClick={() => setIsHovered(false)}
          >
            <div className="absolute inset-0 bg-adwants-white/80 backdrop-blur-md" />
            <motion.div
              initial={{ scale: 0.9, y: 20, rotate: -2 }}
              animate={{ scale: 1, y: 0, rotate: 0 }}
              exit={{ scale: 0.9, y: 20, rotate: 2 }}
              transition={{ type: "spring", damping: 20, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-[85vw] md:w-[60vw] max-w-5xl aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl cursor-default"
            >
              {slides.map((slide, index) => (
                <motion.img
                  key={index}
                  src={slide}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{
                    opacity: currentSlide === index ? 1 : 0,
                    scale: currentSlide === index ? 1 : 1.1,
                    zIndex: currentSlide === index ? 10 : 0,
                  }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="absolute inset-0 w-full h-full object-cover"
                  alt={`Slideshow image ${index + 1}`}
                />
              ))}

              {/* Overlay UI */}
              <div className="absolute inset-0 bg-gradient-to-t from-adwants-black/80 via-transparent to-transparent flex flex-col justify-end p-8 md:p-12 z-20">
                <p className="text-adwants-white font-serif italic text-3xl md:text-5xl mb-4">
                  A glimpse of our world
                </p>
                <div className="flex gap-3">
                  {slides.map((_, i) => (
                    <div
                      key={i}
                      className={`h-1.5 rounded-full transition-all duration-500 ${i === currentSlide ? "w-12 bg-adwants-red" : "w-4 bg-adwants-white/30"}`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const AgencyMarquee = () => {
  const phrases = [
    "Let’s circle back (but with a solution).",
    "Think outside the box (we redesigned the box).",
    "I’ll know it when I see it (we’ll show you sooner).",
    "We need more reach (we’ll bring relevance).",
    "We need engagement (we’ll create intent).",
  ];

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1 }}
      className="py-3 bg-adwants-red overflow-hidden flex whitespace-nowrap"
    >
      <div className="animate-marquee flex items-center gap-12 pr-12">
        {[...phrases, ...phrases, ...phrases].map((phrase, i) => (
          <div key={i} className="flex items-center gap-12">
            <span className="text-sm md:text-lg font-bold text-adwants-white cursor-default">
              {phrase}
            </span>
            <Star className="w-4 h-4 text-adwants-white/50" />
          </div>
        ))}
      </div>
    </motion.section>
  );
};

const ScrollRevealWord = ({
  children,
  progress,
  range,
}: {
  children: React.ReactNode;
  progress: any;
  range: [number, number];
}) => {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return <motion.span style={{ opacity }}>{children}</motion.span>;
};

const ScrollRevealParagraph = ({ text }: { text: string }) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 85%", "end 50%"],
  });

  const words = text.split(" ");

  return (
    <p ref={containerRef}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        return (
          <span key={i}>
            <ScrollRevealWord progress={scrollYProgress} range={[start, end]}>
              {word}
            </ScrollRevealWord>
            {i < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </p>
  );
};

const GlassTiltCard = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30, bounce: 0 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30, bounce: 0 });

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
    x.set(0); // Reset to center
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

        {/* Dynamic Glass Glare following cursor opposite direction */}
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

const About = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  return (
    <section
      ref={containerRef}
      id="about"
      className="pt-14 sm:pt-20 lg:pt-28 pb-14 sm:pb-20 lg:pb-28 px-4 sm:px-6 md:px-16 lg:px-24 xl:px-32 bg-adwants-black text-adwants-white overflow-hidden relative"
    >
      <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-center z-10 relative">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
          className="relative group"
        >
          <style>{`
            @import url('https://fonts.googleapis.com/css2?family=Mr+Dafoe&display=swap');
            .font-graffiti { font-family: 'Mr Dafoe', cursive; }
          `}</style>
          
          <div className="flex flex-col items-start font-sans font-bold leading-none select-none tracking-tighter text-adwants-white uppercase">
            
            {/* IN [ A ] */}
            <div className="flex items-end gap-3 sm:gap-4 mb-3 sm:mb-4">
              <span className="lowercase font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[60px] font-normal tracking-wide pb-1 text-white/90">in</span>
              <span className="bg-white text-adwants-black text-4xl sm:text-5xl md:text-6xl lg:text-[60px] px-4 sm:px-6 py-1 flex items-center justify-center">A</span>
            </div>

            {/* WORLD [OF] */}
            <div className="flex items-stretch gap-2 sm:gap-4 text-5xl sm:text-7xl md:text-8xl lg:text-[90px] mb-3 sm:mb-4">
              <div className="flex items-center tracking-tighter">
                W
                <svg viewBox="0 0 100 100" className="inline-block fill-current w-[0.7em] h-[0.7em] mx-[0.05em]">
                  <path d="M50 0 L100 50 L50 100 L0 50 Z M50 30 L30 50 L50 70 L70 50 Z" />
                </svg>
                RLD
              </div>
              <div className="bg-white text-adwants-black px-3 sm:px-5 flex items-center tracking-tighter">
                <svg viewBox="0 0 100 100" className="inline-block fill-current w-[0.7em] h-[0.7em] mx-[0.05em]">
                  <path d="M50 0 L100 50 L50 100 L0 50 Z M50 30 L30 50 L50 70 L70 50 Z" />
                </svg>
                F
              </div>
            </div>

            {/* BOTS */}
            <div className="text-7xl sm:text-[110px] md:text-[140px] lg:text-[170px] tracking-tighter flex items-center mt-[-3%]">
              B
              <svg viewBox="0 0 100 100" className="inline-block fill-current w-[0.7em] h-[0.7em] mx-[0.05em]">
                <path d="M50 0 L100 50 L50 100 L0 50 Z M50 30 L30 50 L50 70 L70 50 Z" />
              </svg>
              TS
            </div>

          </div>



          {/* Graffiti Neon Overlay in Brand Colors */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: -25 }}
            whileInView={{ opacity: 1, scale: 1, rotate: -15 }}
            transition={{ delay: 0.5, duration: 1, type: "spring", bounce: 0.4 }}
            viewport={{ once: true }}
            className="absolute top-[18%] left-[0%] sm:left-[2%] font-graffiti lowercase z-20 pointer-events-none w-[110%] flex flex-col"
          >
            {/* "we" - overlaps between WORLD and BOTS rows */}
            <motion.div 
              className="text-[#ff3b5c] text-[70px] sm:text-[120px] md:text-[140px] lg:text-[160px] leading-[0.5] ml-[8%] sm:ml-[10%]"
              animate={{ 
                textShadow: [
                  "0 0 15px rgba(214,37,69,0.6), 0 0 35px rgba(214,37,69,0.4)",
                  "0 0 22px rgba(214,37,69,0.8), 0 0 45px rgba(214,37,69,0.6)",
                  "0 0 15px rgba(214,37,69,0.6), 0 0 35px rgba(214,37,69,0.4)"
                ]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              we
            </motion.div>
            
            {/* "are" - positioned right of center between BOTS letters */}
            <motion.div 
              className="text-[#ff3b5c] text-[46px] sm:text-[80px] md:text-[100px] lg:text-[110px] leading-[0.5] ml-[38%] mt-[8%]"
              animate={{ 
                textShadow: [
                  "0 0 12px rgba(214,37,69,0.5), 0 0 30px rgba(214,37,69,0.3)",
                  "0 0 18px rgba(214,37,69,0.7), 0 0 40px rgba(214,37,69,0.5)",
                  "0 0 12px rgba(214,37,69,0.5), 0 0 30px rgba(214,37,69,0.3)"
                ]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.6
              }}
            >
              are
            </motion.div>

            {/* "not" - largest, sweeps bottom-right */}
            <motion.div 
              className="text-[#ff3b5c] text-[76px] sm:text-[130px] md:text-[160px] lg:text-[180px] leading-[0.5] ml-[20%] mt-[4%]"
              animate={{ 
                textShadow: [
                  "0 0 20px rgba(214,37,69,0.7), 0 0 45px rgba(214,37,69,0.5)",
                  "0 0 30px rgba(214,37,69,0.9), 0 0 60px rgba(214,37,69,0.7)",
                  "0 0 20px rgba(214,37,69,0.7), 0 0 45px rgba(214,37,69,0.5)"
                ]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.2
              }}
            >
              not
            </motion.div>
          </motion.div>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col lg:pl-8 text-lg md:text-xl font-light leading-relaxed text-adwants-white/70"
        >
          {/* Glass Tilt Card Wrapper */}
          <GlassTiltCard className="group cursor-default">
            
            {/* BACKGROUND LAYER (has overflow-hidden for border spinning gradient) */}
            <div className="absolute inset-0 rounded-2xl sm:rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)] pointer-events-none">
              {/* Static background for the non-glowing parts of the border */}
              <div className="absolute inset-0 bg-transparent z-0 transition-colors duration-700" />

              {/* The spinning gradient for the incredibly subtle border shine */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 15,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute top-1/2 left-1/2 w-[200%] h-[200%] -translate-x-1/2 -translate-y-1/2 z-0 opacity-50 group-hover:opacity-80 transition-opacity duration-700"
                style={{
                  background: "conic-gradient(from 0deg, transparent 0 320deg, rgba(214,37,69,0.8) 360deg)"
                }}
              />
            </div>

            {/* FOREGROUND CONTENT LAYER (Has inset padding, NO overflow-hidden, with preserve-3d) */}
            <div 
              className="relative z-10 w-full h-full p-[1px] rounded-2xl sm:rounded-[2.5rem]"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div 
                className="relative z-10 w-full h-full bg-[#0a0a0a] shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),_inset_0_0_30px_rgba(255,255,255,0.02)] rounded-[calc(2.5rem-1px)] p-5 sm:p-8 md:p-12 flex flex-col gap-6 sm:gap-10 text-base sm:text-lg md:text-2xl font-light leading-[1.6] text-adwants-white/60"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Fixed Glass Glare Highlight */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent pointer-events-none rounded-[calc(2rem-1px)] sm:rounded-[calc(2.5rem-1px)] z-0" />

                {/* --- 3D PARALLAX ELEMENTS --- */}

                {/* Floating decorative quote mark pushed DEEP into the background */}
                <div 
                  className="absolute top-0 -left-2 md:-left-4 text-[8rem] sm:text-[12rem] md:text-[16rem] font-serif leading-none italic text-white/[0.03] pointer-events-none select-none z-0 mix-blend-screen"
                  style={{ transform: "translateZ(-40px)" }}
                >
                  “
                </div>

                <div className="relative z-10 pl-2 lg:pl-0" style={{ transform: "translateZ(30px)" }}>
                  <p className="text-base sm:text-[1.35rem] md:text-3xl text-adwants-white/90 tracking-tight leading-relaxed">
                    Adwants is where{" "}
                    <span className="font-serif italic font-medium inline-block text-transparent bg-clip-text bg-gradient-to-r from-adwants-red to-[#ff8f9c] drop-shadow-[0_0_15px_rgba(214,37,69,0.5)] pr-2">
                      strategy meets psychology
                    </span>{" "}
                    and{" "}
                    <span className="text-white font-medium border-b-[2px] border-adwants-red/30 pb-0.5 hover:border-adwants-red transition-colors duration-300">
                      creativity meets consequence.
                    </span>
                  </p>
                </div>

                <div className="relative z-10 pl-2 lg:pl-0 text-sm sm:text-base md:text-xl text-adwants-white/50 space-y-4 sm:space-y-6 max-w-2xl group/text" style={{ transform: "translateZ(50px)" }}>
                  <p className="group-hover/text:text-adwants-white/80 transition-colors duration-500 leading-relaxed drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]">
                    We blend brand thinking, neuromarketing, and storytelling to build campaigns that don’t just look good,{" "}
                    <span className="text-adwants-white font-serif italic text-lg md:text-2xl drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">they work on people.</span>
                  </p>
                  <p className="group-hover/text:text-adwants-white/80 transition-colors duration-500 leading-relaxed drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]">
                    From packaging that gets picked to films that get remembered, from scroll-stopping content to revenue-driving funnels, <span className="text-white font-medium">we design for real human reactions.</span>
                  </p>
                  <p className="group-hover/text:text-adwants-white/80 transition-colors duration-500 leading-relaxed drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)] pt-2">
                    Because impressions are easy.{" "}
                    <span className="relative inline-block text-adwants-white font-bold uppercase tracking-[0.2em] text-xs md:text-sm ml-1 group-hover/text:text-adwants-red transition-colors duration-500">
                      Impact is engineered
                      <span className="absolute -right-4 top-1/2 -translate-y-1/2 flex items-center justify-center">
                        <motion.span 
                          animate={{ scale: [1, 2.5], opacity: [0.8, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                          className="absolute w-1.5 h-1.5 bg-adwants-red rounded-full"
                        />
                        <span className="w-1.5 h-1.5 bg-adwants-red rounded-full shadow-[0_0_8px_rgba(214,37,69,0.8)]" />
                      </span>
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </GlassTiltCard>
        </motion.div>
      </div>


    </section>
  );
};

const clientModules = import.meta.glob('./assets/Clients/*.{png,jpg,jpeg,svg,webp}', { eager: true, import: 'default' });

const Clients = () => {
  const clients = Object.entries(clientModules).map(([path, logo]) => {
    const name = path.split('/').pop()?.replace(/\.(png|jpg|jpeg|svg|webp)$/, '').replace(/[-_]/g, ' ') || 'Client';
    return { name, logo: logo as string };
  });

  // Increase sets for seamless wide-screen support
  const duplicatedClients = [...clients, ...clients, ...clients, ...clients];

  return (
    <section className="py-8 sm:py-12 md:py-16 bg-white overflow-hidden">
      <div className="w-full px-4 sm:px-6 md:px-16 mb-6 sm:mb-10 md:mb-12">
        <h3 className="text-xs md:text-sm font-bold uppercase tracking-[0.4em] text-adwants-black/20 text-center">
          Brands we've transformed
        </h3>
      </div>
      
      {/* Container for marquee */}
      <div className="relative flex overflow-hidden group">
        {/* Soft edge fades matching the background */}
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-32 bg-gradient-to-r from-white via-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-32 bg-gradient-to-l from-white via-white to-transparent z-10 pointer-events-none"></div>

        <div className="animate-marquee flex items-center py-12">
          {duplicatedClients.map((client, i) => (
            <div
              key={i}
              className="px-3 md:px-5 flex items-center justify-center min-w-max"
            >
              <div className="w-[110px] h-[70px] sm:w-[140px] sm:h-[90px] md:w-[180px] md:h-[110px] bg-white rounded-[0.75rem] sm:rounded-[1rem] border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.02)] flex items-center justify-center p-3 sm:p-4 md:p-6 transition-all duration-500 hover:shadow-[0_12px_40px_rgb(0,0,0,0.1)] hover:-translate-y-2 relative group/logo transform-gpu">
                <img
                  src={client.logo}
                  alt={client.name}
                  className="max-w-full max-h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover/logo:scale-110"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ServiceRow: React.FC<{ service: any, isLast: boolean }> = ({ service, isLast }) => {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "center center"], 
  });

  // Calculate sleek 3D fold-in properties
  const rotateX = useTransform(scrollYProgress, [0, 0.5], [30, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 0.5], [40, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.95, 1]);
  
  // Arrow rotation
  const arrowRotate = useTransform(scrollYProgress, [0, 0.5], [-90, 0]);

  // Timeline interactive highlight & 3D properties
  const iconRotateY = useTransform(scrollYProgress, [0.4, 0.65], [90, 0]); // 3D Mechanical Flip
  const iconScale = useTransform(scrollYProgress, [0.5, 0.65], [0.8, 1.15]);
  const iconShadow = useTransform(scrollYProgress, [0.5, 0.65], ["0px 0px 0px rgba(214,37,69,0)", "0px 10px 40px rgba(214,37,69,0.6)"]);
  
  // Colors for inner node - starting with Adwants Red eliminates the muddy grey interpolation!
  const iconBg = useTransform(scrollYProgress, [0.5, 0.65], ["#ffffff", "#D62545"]);
  const iconColor = useTransform(scrollYProgress, [0.5, 0.65], ["#D62545", "#ffffff"]);
  const iconBorderColor = useTransform(scrollYProgress, [0.5, 0.65], ["rgba(214,37,69,0.2)", "rgba(214,37,69,1)"]);

  // Pulse effect properties (grows and fades as the node locks into focus)
  const pulseScale = useTransform(scrollYProgress, [0.5, 0.7, 0.9], [0.5, 3, 3]);
  const pulseOpacity = useTransform(scrollYProgress, [0.5, 0.65, 0.8], [0, 0.8, 0]);
  
  const titleColor = useTransform(scrollYProgress, [0.5, 0.65], ["#080808", "#D62545"]);
  const titleX = useTransform(scrollYProgress, [0.5, 0.65], ["0px", "16px"]);
  
  // Arrow properties
  const arrowBg = useTransform(scrollYProgress, [0.5, 0.65], ["transparent", "#D62545"]);
  const arrowTextColor = useTransform(scrollYProgress, [0.5, 0.65], ["rgba(8,8,8,0.4)", "#ffffff"]);
  const arrowBorder = useTransform(scrollYProgress, [0.5, 0.65], ["rgba(8,8,8,0.2)", "rgba(214,37,69,1)"]);

  // Connecting line segment
  const lineProgress = useTransform(scrollYProgress, [0.5, 1], ["0%", "100%"]);

  const IconComponent = service.icon || Search;

  return (
    <motion.a
      href={`/services/${service.id}`}
      ref={ref}
      style={{
        opacity,
        rotateX,
        y,
        scale,
        transformPerspective: 1500,
      }}
      className="relative py-10 sm:py-16 md:py-20 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 sm:gap-6 cursor-pointer origin-top pl-10 sm:pl-16 md:pl-28 group block"
    >
      {/* Node & timeline connecting line segment */}
      <div className="absolute left-0 top-[62px] bottom-[-62px] md:top-1/2 md:bottom-[-50%] w-7 sm:w-12 flex justify-center z-10">
        
        {/* Line segment reaching down to the exact center of next row */}
        {!isLast && (
           <div 
             className="absolute top-0 bottom-0 w-[2px] overflow-hidden left-1/2 -translate-x-1/2 -z-20"
             style={{
               backgroundImage: "linear-gradient(to bottom, rgba(8,8,8,0.06) 50%, transparent 50%)",
               backgroundSize: "100% 24px"
             }}
           >
             <motion.div 
                style={{ 
                  height: lineProgress,
                  backgroundImage: "linear-gradient(to bottom, #D62545 50%, transparent 50%)",
                  backgroundSize: "100% 24px"
                }} 
                className="absolute top-0 left-0 w-full"
             />
           </div>
        )}

        {/* Scroll-Reactive Pulse Ring */}
        <motion.div 
           style={{ 
             scale: pulseScale, 
             opacity: pulseOpacity 
           }}
           className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 w-6 h-6 sm:w-8 sm:h-8 rounded-full border border-adwants-red -z-10 pointer-events-none"
        />

        {/* Outer Connection Node (Handles Scroll Transforms) */}
        <motion.div 
          style={{ 
            scale: iconScale,
            rotateY: iconRotateY,
            boxShadow: iconShadow
          }}
          className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 rounded-full z-20 flex items-center justify-center transform-gpu"
        >
          {/* Inner Interactive Node (Handles Hover/Tap Interaction) */}
          <motion.div
             style={{
               backgroundColor: iconBg,
               borderColor: iconBorderColor,
               color: iconColor
             }}
             whileHover={{ scale: 1.15, rotateZ: 10 }}
             whileTap={{ scale: 0.9 }}
             className="w-9 h-9 sm:w-12 sm:h-12 flex items-center justify-center rounded-full border-2 transition-colors duration-200"
          >
            <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" />
          </motion.div>
        </motion.div>
      </div>

      {/* Row bounding border that avoids timeline line entirely */}
      {!isLast && (
        <div className="absolute bottom-0 left-10 sm:left-16 md:left-28 right-0 h-[1px] bg-adwants-black/10" />
      )}

      {/* Main Content */}
      <div className="flex flex-col gap-1 sm:gap-2 md:w-1/2">
        <motion.h3 
          style={{ color: titleColor, x: titleX }}
          className="text-xl sm:text-3xl md:text-5xl font-bold tracking-tighter"
        >
          {service.title}
        </motion.h3>
        <motion.span 
          style={{ x: titleX }}
          className="text-sm sm:text-lg md:text-xl font-serif italic text-adwants-red/80 select-none"
        >
          {service.subtitle}
        </motion.span>
      </div>
      
      <p className="max-w-sm text-sm sm:text-lg text-adwants-black/60 md:w-1/3">
        {service.desc}
      </p>
      
      {/* Rotating arrow container highlighting purely via scroll */}
      <motion.div 
        style={{ 
          rotate: arrowRotate,
          backgroundColor: arrowBg,
          color: arrowTextColor,
          borderColor: arrowBorder
        }}
        whileHover={{ scale: 1.15, rotate: 45 }}
        whileTap={{ scale: 0.9 }}
        className="hidden md:flex w-12 h-12 rounded-full border items-center justify-center origin-center transition-shadow shadow-sm hover:shadow-xl"
      >
        <ArrowUpRight className="w-6 h-6" />
      </motion.div>
    </motion.a>
  );
};

const Solutions = () => {
  const services = [
    {
      id: "strategy",
      title: "Strategy & Planning",
      subtitle: "We think before we leap.",
      desc: "Insight, neuromarketing, and campaign planning so every move your brand makes is a calculated one.",
      icon: Lightbulb,
    },
    {
      id: "branding",
      title: "Branding",
      subtitle: "You're not just a logo.",
      desc: "Identity, packaging, tone of voice. Built to make people feel something before they read a word.",
      icon: Fingerprint,
    },
    {
      id: "mainline",
      title: "Mainline Advertising",
      subtitle: "Old school. Still cool.",
      desc: "Print, TV, outdoor. The mediums trust when it actually matters.",
      icon: Tv,
    },
    {
      id: "digital",
      title: "Digital & Social Media",
      subtitle: "Where your audience lives, we live too.",
      desc: "Content, paid campaigns, community managed with purpose and not just presence.",
      icon: Smartphone,
    },
    {
      id: "motion",
      title: "Motion Graphics",
      subtitle: "Because static is boring.",
      desc: "Reels, explainers, brand films. Stories that move as fast as your audience scrolls.",
      icon: Video,
    },
    {
      id: "influencer",
      title: "Influencer Marketing",
      subtitle: "People trust people.",
      desc: "Real partnerships, real conversations and not just a logo in someone's caption.",
      icon: Users,
    },
    {
      id: "web",
      title: "Web Design & Development",
      subtitle: "Your best salesperson works 24/7.",
      desc: "UI/UX, SEO, CMS. Built to look good and actually perform.",
      icon: Code2,
    },
    {
      id: "performance",
      title: "Performance Marketing",
      subtitle: "Every rupee, accountable.",
      desc: "Data-driven campaigns that turn clicks into customers and attention into action.",
      icon: TrendingUp,
    },
    {
      id: "seo",
      title: "SEO",
      subtitle: "Be found before you're forgotten.",
      desc: "Keyword strategy, content, technical SEO so the right people find you first.",
      icon: Search,
    },
    {
      id: "orm",
      title: "ORM",
      subtitle: "The internet has a long memory.",
      desc: "Monitor, manage, protect. Your reputation handled with the care it deserves.",
      icon: ShieldAlert,
    },
    {
      id: "tvc",
      title: "TVC Scripting",
      subtitle: "Great films begin with great words.",
      desc: "Concept to storyboard. Scripts that make audiences feel before they think.",
      icon: PenTool,
    },
  ];

  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Ambient background orb follows the user exactly as they scroll down the section
  const orbY = useTransform(scrollYProgress, [0, 1], ["-10%", "150%"]);
  const orbScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.4, 0.8]);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-14 sm:py-20 lg:py-28 px-4 sm:px-6 md:px-16 lg:px-24 xl:px-32 bg-adwants-white overflow-clip relative z-10"
    >
      <motion.div
        style={{ y: orbY, scale: orbScale }}
        className="absolute w-[600px] h-[600px] bg-adwants-red/[0.04] rounded-full blur-[100px] -right-[10%] pointer-events-none -z-10"
      />

      <div className="max-w-screen-2xl mx-auto flex flex-col xl:flex-row gap-8 lg:gap-16 relative">
        <div className="xl:w-1/3 flex-shrink-0 relative">
          <div className="xl:sticky xl:top-48 flex gap-8">
            <motion.h2
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-5xl md:text-7xl font-bold uppercase tracking-tighter"
            >
              Our{" "}
              <br className="hidden xl:block" />
              <span className="font-serif italic text-adwants-red font-light lowercase">
                arsenal
              </span>
            </motion.h2>
          </div>
        </div>

        <div className="xl:w-2/3 flex flex-col relative z-20 mt-4 xl:mt-0">
          {services.map((service, i) => (
            <ServiceRow 
              key={i} 
              service={service} 
              isLast={i === services.length - 1} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const GridCard: React.FC<{ project: any }> = ({ project }) => (
  <div className="relative w-full aspect-[4/3] rounded-2xl md:rounded-3xl overflow-hidden group shadow-2xl bg-gray-900">
    <img
      src={project.image}
      alt={project.title}
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      referrerPolicy="no-referrer"
    />
  </div>
);

const Work = () => {
  const containerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const rotateX = useTransform(scrollYProgress, [0, 1], [isMobile ? 15 : 45, 0]);
  const rotateZ = useTransform(scrollYProgress, [0, 1], [isMobile ? -4 : -15, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [isMobile ? 1.5 : 2, isMobile ? 1 : 0.55]);
  const y = useTransform(scrollYProgress, [0, 1], ["2%", "0%"]);
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [0.3, 1, 1, 1],
  );

  const col1Y = useTransform(scrollYProgress, [0, 1], [isMobile ? 50 : 100, 0]);
  const col2Y = useTransform(scrollYProgress, [0, 1], [isMobile ? -50 : -100, 0]);
  const col3Y = useTransform(scrollYProgress, [0, 1], [isMobile ? 100 : 200, 0]);
  const gradientOpacity = useTransform(scrollYProgress, [0.8, 1], [1, 0]);

  const projects = [
    {
      title: "M2P Fintech",
      category: "FINANCIAL BRANDING",
      image: work5,
    },
    {
      title: "India Cements",
      category: "PRINT CAMPAIGN",
      image: work3,
    },
    {
      title: "Prince",
      category: "JEWELLERY",
      image: work8,
    },
    {
      title: "Switch Mobility",
      category: "SUSTAINABILITY",
      image: work4,
    },
    {
      title: "VRX Ashwin",
      category: "BRANDING",
      image: work7, // CENTER
    },
    {
      title: "ShyAway Content",
      category: "SOCIAL MEDIA",
      image: work6,
    },
    {
      title: "Great Trails Weekend",
      category: "HOSPITALITY",
      image: work2,
    },
    {
      title: "Cold Beverages",
      category: "PACKAGING",
      image: work1,
    },
    {
      title: "GRT Kalyanam",
      category: "CAMPAIGN",
      image: work9,
    },
  ];

  const col1 = [projects[0], projects[3], projects[6]];
  const col2 = [projects[1], projects[4], projects[7]];
  const col3 = [projects[2], projects[5], projects[8]];

  return (
    <section id="work" className="bg-adwants-black relative pt-10 sm:pt-20 lg:pt-28">
      {/* Header in normal document flow */}
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 md:px-16 lg:px-24 xl:px-32 mb-12 sm:mb-24 text-center flex flex-col items-center">
        <h2 className="text-4xl sm:text-5xl md:text-8xl font-bold tracking-tighter text-white leading-[0.9]">
          Work that <span className="text-adwants-red italic font-serif font-light">worked.</span>
        </h2>
        <p className="text-white/60 text-sm sm:text-lg md:text-xl font-medium mt-6 sm:mt-10 max-w-4xl mx-auto leading-relaxed">
          Not just campaigns that looked good in presentations, <br className="hidden md:block" /> 
          but ones that delivered where it mattered.
        </p>
      </div>

      <div ref={containerRef} className={`${isMobile ? "h-[130vh]" : "h-[250vh] md:h-[300vh]"} relative`}>
        <div className={`sticky top-0 ${isMobile ? "h-[50vh]" : "h-screen"} w-full overflow-hidden flex items-center justify-center perspective-[2000px] bg-adwants-black`}>
          <motion.div
            style={{
              rotateX,
              rotateZ,
              scale,
              y,
              opacity,
              transformStyle: "preserve-3d",
            }}
            className={`flex gap-4 sm:gap-6 md:gap-8 ${isMobile ? "w-[95vw]" : "w-[120vw]"} sm:w-[150vw] md:w-[120vw] max-w-[2000px] mx-auto px-2 sm:px-4`}
          >
            {/* Column 1 */}
            <motion.div 
              style={{ y: col1Y }}
              className="flex flex-col gap-3 sm:gap-4 md:gap-8 w-1/3"
            >
              {col1.map((p, i) => (
                <GridCard key={`col1-${i}`} project={p} />
              ))}
            </motion.div>
            {/* Column 2 */}
            <motion.div 
              style={{ y: col2Y }}
              className="flex flex-col gap-3 sm:gap-4 md:gap-8 w-1/3"
            >
              {col2.map((p, i) => (
                <GridCard key={`col2-${i}`} project={p} />
              ))}
            </motion.div>
            {/* Column 3 */}
            <motion.div 
              style={{ y: col3Y }}
              className="flex flex-col gap-3 sm:gap-4 md:gap-8 w-1/3"
            >
              {col3.map((p, i) => (
                <GridCard key={`col3-${i}`} project={p} />
              ))}
            </motion.div>
          </motion.div>

        </div>
      </div>

      <div className="bg-adwants-black pb-10 sm:pb-16 pt-2 sm:pt-4 flex justify-center items-center relative z-20">
        <motion.a
          href="/work"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-3 px-10 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full font-bold uppercase tracking-[0.2em] text-sm text-white hover:bg-white hover:text-adwants-red transition-all duration-500 shadow-xl group"
        >
          View More Works <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
        </motion.a>
      </div>
    </section>
  );
};

const Awards = () => {
  const awards = [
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
  ];

  return (
    <section className="pt-8 pb-14 sm:pt-10 sm:pb-20 lg:pt-14 lg:pb-28 px-4 sm:px-6 md:px-16 lg:px-24 xl:px-32 bg-adwants-black text-adwants-white overflow-hidden relative">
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
          {awards.map((award, index) => (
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
  );
};

const FoundersNote = () => {
  return (
    <section className="py-14 sm:py-20 md:py-24 lg:py-32 px-4 sm:px-6 md:px-16 lg:px-24 xl:px-32 bg-adwants-black text-adwants-white overflow-hidden relative">
      {/* Decorative background accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-adwants-red/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-screen-2xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 lg:gap-24 items-center">
          
          {/* Founders Title & Images Side */}
          <div className="relative order-1 lg:order-1 flex flex-col gap-8 sm:gap-12 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl sm:text-5xl md:text-7xl lg:text-[80px] font-bold uppercase tracking-tighter leading-[0.9] font-sans">
                Founder's <br />
                <span className="font-serif italic font-light text-adwants-red normal-case tracking-normal">Note</span>
              </h2>
            </motion.div>

            <div className="flex gap-4 md:gap-8 items-start">
              {/* Founder 1 Card */}
              <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-1/2 flex flex-col gap-3 sm:gap-6"
              >
                <div className="aspect-[4/5] rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative group">
                  <img 
                    src={founder1} 
                    alt="Karthik" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-adwants-black/60 via-transparent to-transparent opacity-60" />
                </div>
                <div className="flex flex-col px-2">
                  <span className="text-lg sm:text-2xl font-bold tracking-tight text-white uppercase">Karthik</span>
                  <span className="text-adwants-red font-serif italic text-sm sm:text-lg">Co-founder</span>
                </div>
              </motion.div>

              {/* Founder 2 Card - Shifted Up Slightly */}
              <motion.div
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className="w-1/2 flex flex-col gap-3 sm:gap-6 -mt-6 sm:-mt-12"
              >
                <div className="aspect-[4/5] rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative group">
                  <img 
                    src={founder2} 
                    alt="Prashanth" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-adwants-black/60 via-transparent to-transparent opacity-60" />
                </div>
                <div className="flex flex-col px-2">
                  <span className="text-lg sm:text-2xl font-bold tracking-tight text-white uppercase">Prashanth</span>
                  <span className="text-adwants-red font-serif italic text-sm sm:text-lg">Co-founder</span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Text Content Side */}
          <div className="order-2 lg:order-2 flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col lg:pl-8 text-lg md:text-xl font-light leading-relaxed text-adwants-white/70"
            >
              {/* Glass Tilt Card Wrapper */}
              <GlassTiltCard className="group cursor-default">
                
                {/* BACKGROUND LAYER (has overflow-hidden for border spinning gradient) */}
                <div className="absolute inset-0 rounded-2xl sm:rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)] pointer-events-none">
                  {/* Static background for the non-glowing parts of the border */}
                  <div className="absolute inset-0 bg-transparent z-0 transition-colors duration-700" />

                  {/* The spinning gradient for the incredibly subtle border shine */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 15,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute top-1/2 left-1/2 w-[200%] h-[200%] -translate-x-1/2 -translate-y-1/2 z-0 opacity-50 group-hover:opacity-80 transition-opacity duration-700"
                    style={{
                      background: "conic-gradient(from 0deg, transparent 0 320deg, rgba(214,37,69,0.8) 360deg)"
                    }}
                  />
                </div>

                {/* FOREGROUND CONTENT LAYER (Has inset padding, NO overflow-hidden, with preserve-3d) */}
                <div 
                  className="relative z-10 w-full h-full p-[1px] rounded-2xl sm:rounded-[2.5rem]"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div 
                    className="relative z-10 w-full h-full bg-[#0a0a0a] shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),_inset_0_0_30px_rgba(255,255,255,0.02)] rounded-[calc(2.5rem-1px)] p-5 sm:p-8 md:p-12 flex flex-col gap-6 sm:gap-10 text-base sm:text-lg md:text-2xl font-light leading-[1.6] text-adwants-white/60"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    {/* Fixed Glass Glare Highlight */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent pointer-events-none rounded-[calc(2.5rem-1px)] z-0" />

                    {/* --- 3D PARALLAX ELEMENTS --- */}

                    {/* Floating decorative quote mark */}
                    <div 
                      className="absolute -top-8 -left-2 sm:-top-12 sm:-left-4 md:-top-20 md:-left-8 text-[10rem] sm:text-[16rem] md:text-[24rem] font-serif leading-none italic text-adwants-red/20 pointer-events-none select-none z-[1]"
                      style={{ transform: "translateZ(10px)" }}
                    >
                      “
                    </div>

                    <div className="relative z-10 pl-2 lg:pl-0" style={{ transform: "translateZ(30px)" }}>
                      <p className="text-base sm:text-[1.35rem] md:text-3xl text-adwants-white/90 tracking-normal leading-relaxed">
                        At Adwants, we began with one spark, the thrill of seeing an idea go viral and truly serve a purpose. We launched this agency because we believe campaigns can do more than just sell; they can connect, transform, and meaningfully impact lives.
                      </p>
                    </div>

                    <div className="relative z-10 pl-2 lg:pl-0 text-sm sm:text-base md:text-xl text-adwants-white/50 space-y-4 sm:space-y-6 max-w-2xl group/text" style={{ transform: "translateZ(50px)" }}>
                      <p className="group-hover/text:text-adwants-white/80 transition-colors duration-500 leading-relaxed drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]">
                        Here, it’s never just about making noise. We bring together strategy, neuromarketing, creativity, and a human-centric mindset to craft work that resonates. By integrating insight with intuition, science with storytelling, and culture with conviction, we build campaigns that don't just reach people,{" "}
                        <span className="text-adwants-white font-bold text-lg md:text-2xl drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">they move them.</span>
                      </p>
                      <p className="group-hover/text:text-adwants-white/80 transition-colors duration-500 leading-relaxed drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)] border-l-2 border-adwants-red/50 pl-6">
                        <span className="text-adwants-red font-bold">Welcome to Adwants,</span> where we merge the art of brand with the science of connection.
                      </p>
                      
                      <div className="flex items-center gap-6 pt-4">
                        <div className="h-[1px] w-12 bg-adwants-white/20" />
                        <div className="uppercase tracking-[0.2em] font-bold text-xs text-white/40 font-sans">Karthik & Prashanth, Co-founders</div>
                      </div>
                    </div>
                  </div>
                </div>
              </GlassTiltCard>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const { scrollYProgress } = useScroll();
  const rotate = useTransform(scrollYProgress, [0.4, 0.8], [-5, 5]);

  const testimonials = [
    {
      name: "Ambi Parameswaran",
      role: "Brand-Building Consultant",
      quote:
        "Adwants combines strategic thinking with strong digital understanding. Their approach to problem-solving and communication ensures every campaign is rooted in insight and executed with precision.",
    },
    {
      name: "Vikram Cotah",
      role: "GRT Hotels & Resorts",
      quote:
        "Working with Adwants has been a smooth and meaningful experience. They understand our brand tone and deliver work that connects hospitality, design, and storytelling with ease.",
    },
    {
      name: "Vishnu Mohan",
      role: "Nippon Paints",
      quote:
        "Our collaboration with Adwants helped define Nippon Paints’ creative direction. The team’s design sensibility and clear visual storytelling brought the brand’s color philosophy to life beautifully.",
    },
    {
      name: "Sherin",
      role: "TOI",
      quote:
        "Working with Adwants on the #RoadsSoAnnoying campaign was a true collaboration. The team understood the pulse of the audience and turned a social insight into a conversation that caught everyone’s attention. Their creative clarity and execution made the campaign a success.",
    },
    {
      name: "Ashwin",
      role: "Panasonic",
      quote:
        "What stood out about Adwants was their patience, consistency, and attention to detail. From mainline to social, they handled every brief with efficiency and creative precision. It’s refreshing to work with a team that genuinely cares about the quality of every outcome.",
    },
    {
      name: "K. R. Gopalakrishnan",
      role: "India Cements",
      quote:
        "Working with Adwants on our 75th-year campaign was an absolute pleasure. The team understood the scale and legacy of India Cements and translated it into storytelling that felt both authentic and inspiring. Their attention to detail and commitment to quality helped us communicate our vision with clarity and pride.",
    },
    {
      name: "Pooja Parameshwaran",
      role: "GRT Hotels & Resorts",
      quote:
        "Adwants has been a long-standing creative partner for GRT Hotels. From brand films to digital campaigns, their work always reflects a deep understanding of our brand and audience. The team’s ability to bring warmth, sophistication, and storytelling into every project truly sets them apart.",
    },
    {
      name: "Joseph",
      role: "Prince Jewellery",
      quote:
        "Adwants has been instrumental in shaping Prince Jewellery’s digital and mainline communication. Their campaigns beautifully balance creativity with commercial purpose. From festive promotions to brand-building initiatives, the consistency and quality they bring to every brief are remarkable.",
    },
    {
      name: "Vaishnavi Prasad",
      role: "Mango Hill Hotels & Resorts",
      quote:
        "Adwants has been a true growth partner for Mango Hill. Their performance strategy and lead-generation approach have delivered exceptional results, helping us achieve nearly 400x ROI on our current ad spends. What sets them apart is their deep understanding of the hospitality business, data-driven thinking, and consistency in execution. I often find myself recommending Adwants to my colleagues and friends—they are, without doubt, my favourite agency to work with.",
    },
    {
      name: "Ashwin Chendhilnathan",
      role: "VRX",
      quote:
        "Adwants helped us define a strong brand voice for VRX. Their creative approach, strategic thinking, and ability to tell stories that resonate with modern homebuyers made a real difference. Every campaign felt fresh, relevant, and perfectly aligned with our audience.",
    },
    {
      name: "Anand",
      role: "Switch – Ashok Leyland",
      quote:
        "Adwants brought a new creative perspective to our communication for Switch by Ashok Leyland. Their ideas were grounded in strategy yet delivered with energy and visual appeal. It was refreshing to work with a team that combines industry understanding with genuine creative flair.",
    },
    {
      name: "Swaraj Dev",
      role: "Shyam Steel",
      quote:
        "The Adwants team helped us evolve our brand communication with campaigns that were visually strong and emotionally grounded. Their ability to connect our brand values with compelling storytelling helped strengthen our market presence in a meaningful way.",
    },
    {
      name: "Dharshana",
      role: "MTV",
      quote:
        "Collaborating with Adwants was a smooth and energizing experience. They understood MTV’s youthful tone and translated it into visuals and messages that truly engaged our audience. The team’s creativity and agility made the process both fun and productive.",
    },
    {
      name: "Ganesh Srinivasan",
      role: "Cothas Coffee",
      quote:
        "Adwants helped us modernize a heritage brand like Cothas Coffee without losing its soul. Their storytelling captured our tradition while giving it a fresh, contemporary edge. Every creative collaboration with them has been insightful and full of genuine enthusiasm.",
    },
    {
      name: "Santhosh",
      role: "Dabur",
      quote:
        "Adwants demonstrated an impressive balance of creativity and brand sensitivity in their work for Dabur. They understood our legacy and translated it into clear, consumer-driven ideas that worked beautifully across digital and retail spaces.",
    },
    {
      name: "Sheenu",
      role: "Jiraaf",
      quote:
        "The Adwants team approached our campaigns with precision and creativity. They quickly understood our product, our audience, and our goals, and built communication that was simple, smart, and highly effective. Their attention to both detail and delivery made all the difference.",
    },
  ];

  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="py-6 sm:py-8 md:py-12 px-4 sm:px-6 md:px-16 lg:px-24 xl:px-32 bg-adwants-red text-adwants-white overflow-hidden relative min-h-[40vh] sm:min-h-[50vh]">
      <div className="max-w-screen-2xl mx-auto relative z-10">
        <div className="text-center mb-6 sm:mb-10">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="inline-block mb-4"
          >
            <Star className="w-10 h-10 opacity-80" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tighter mb-3 sm:mb-4"
          >
            What it's like <br className="hidden md:block" />
            <span className="font-serif italic lowercase font-light">
              working with us
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-sm sm:text-base md:text-lg max-w-xl mx-auto text-white/80 font-medium"
          >
            The best kind of feedback comes from those who’ve been part of the
            process. Hear their stories in their own words.
          </motion.p>
        </div>

        <div className="relative">
          <motion.div 
            animate={{ height: isExpanded ? "auto" : "400px" }}
            initial={false}
            className={`columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-4 sm:gap-6 space-y-4 sm:space-y-6 overflow-hidden relative transition-all duration-700 ease-in-out`}
          >
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.1 }}
                className="break-inside-avoid bg-adwants-black/10 backdrop-blur-sm p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-white/10 hover:bg-adwants-black/20 hover:border-white/30 transition-all duration-300 group"
              >
                <div className="mb-3 sm:mb-6 text-white/40 group-hover:text-white/60 transition-colors">
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M14.017 21L16.41 14C16.89 12.5 17.5 11 18.5 9.5C19.5 8 20.5 7 21.5 6L19.5 4C18.5 5 17.5 6.5 16.5 8.5C15.5 10.5 14.5 12.5 13.5 15L11.017 21H14.017ZM5.01697 21L7.40997 14C7.88997 12.5 8.5 11 9.5 9.5C10.5 8 11.5 7 12.5 6L10.5 4C9.5 5 8.5 6.5 7.5 8.5C6.5 10.5 5.5 12.5 4.5 15L2.01697 21H5.01697Z" />
                  </svg>
                </div>
                <p className="text-base sm:text-lg md:text-xl font-sans mb-5 sm:mb-8 leading-relaxed text-white/90">
                  "{t.quote}"
                </p>
                <div className="flex flex-col">
                  <span className="font-bold uppercase tracking-wider text-sm">
                    {t.name}
                  </span>
                  <span className="text-white/60 text-sm mt-1">{t.role}</span>
                </div>
              </motion.div>
            ))}

            {!isExpanded && (
              <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-adwants-red via-adwants-red/80 to-transparent z-10 pointer-events-none"></div>
            )}
          </motion.div>

          <div className="flex justify-center mt-8 sm:mt-12 relative z-20">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="px-8 sm:px-10 py-3 sm:py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full font-bold uppercase tracking-[0.15em] sm:tracking-[0.2em] text-xs sm:text-sm hover:bg-white hover:text-adwants-red transition-all duration-500 shadow-xl"
            >
              {isExpanded ? "Show Less" : "See More Reviews"}
            </button>
          </div>
        </div>
      </div>

      {/* Huge background text */}
      <motion.div
        style={{ rotate }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none opacity-5"
      >
        <span className="text-[20vw] font-bold uppercase tracking-tighter whitespace-nowrap">
          PRAISE
        </span>
      </motion.div>
    </section>
  );
};

const cellDelays = Array.from({ length: 32 }, () => Math.random() * 0.4);

const Team = () => {
  const teamSize = 24;
  const [images, setImages] = useState(
    Array.from({ length: teamSize }, (_, i) => i),
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setImages((prev) => {
        const newArr = [...prev];
        for (let i = newArr.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
        }
        return newArr;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="team"
      className="py-14 sm:py-20 lg:py-28 px-4 sm:px-6 md:px-16 lg:px-24 xl:px-32 bg-adwants-white text-adwants-black overflow-hidden"
    >
      <div className="max-w-screen-2xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 sm:mb-16 md:mb-24">
          <motion.h2
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-5xl md:text-7xl font-bold uppercase tracking-tighter"
          >
            The{" "}
            <span className="font-serif italic text-adwants-red font-light lowercase">
              minds
            </span>{" "}
            behind
            <br />
            the madness
          </motion.h2>
          <motion.button
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-8 md:mt-0 flex items-center gap-2 text-lg font-medium hover:text-adwants-red transition-colors"
          >
            Explore Careers <ArrowRight className="w-5 h-5" />
          </motion.button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2 sm:gap-3 md:gap-4 w-full grid-flow-dense"
        >
          {/* Founder 1 */}
          <div className="col-span-2 row-span-2 lg:col-start-3 lg:row-start-2 relative group overflow-hidden rounded-lg sm:rounded-xl aspect-square">
            <img
              src={founder1}
              alt="Karthik - Co-Founder"
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
            />
            <div className="absolute inset-0 bg-adwants-red/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white">
              <span className="font-bold text-sm sm:text-2xl uppercase tracking-wider">
                Karthik
              </span>
              <span className="text-xs sm:text-lg font-serif italic">
                Co-Founder & CEO
              </span>
            </div>
          </div>

          {/* Founder 2 */}
          <div className="col-span-2 row-span-2 lg:col-start-5 lg:row-start-2 relative group overflow-hidden rounded-lg sm:rounded-xl aspect-square">
            <img
              src={founder2}
              alt="Prashanth - Co-Founder"
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
            />
            <div className="absolute inset-0 bg-adwants-red/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white">
              <span className="font-bold text-sm sm:text-2xl uppercase tracking-wider">
                Prashanth
              </span>
              <span className="text-xs sm:text-lg font-serif italic">
                Co-Founder & CCO
              </span>
            </div>
          </div>

          {/* Animated Team Members */}
          {images.map((imgId, i) => (
            <div
              key={i}
              className="aspect-square relative"
              style={{ perspective: 1000 }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={imgId}
                  initial={{ rotateX: 90, opacity: 0 }}
                  animate={{ rotateX: 0, opacity: 1 }}
                  exit={{ rotateX: -90, opacity: 0 }}
                  transition={{
                    duration: 0.4,
                    ease: "easeInOut",
                    delay: cellDelays[i],
                  }}
                  className="absolute inset-0 group overflow-hidden rounded-lg sm:rounded-xl"
                >
                  <img
                    src={`https://picsum.photos/seed/team${imgId}/200/200`}
                    alt={`Team member ${imgId}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-100"
                  />
                  <div className="absolute inset-0 bg-adwants-red/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    {/* Tag removed */}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const Blog = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const posts = BLOG_POSTS.slice(0, 3);

  return (
    <section
      id="blog"
      ref={containerRef}
      className="pt-14 sm:pt-20 lg:pt-28 pb-14 sm:pb-20 lg:pb-28 px-4 sm:px-6 md:px-16 lg:px-24 xl:px-32 bg-adwants-black text-adwants-white overflow-hidden relative"
    >
      <div className="max-w-screen-2xl mx-auto relative z-10">
        <div className="flex justify-between items-end mb-8 sm:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-5xl md:text-7xl font-bold uppercase tracking-tighter"
          >
            Our{" "}
            <span className="font-serif italic text-adwants-red font-light lowercase">
              thoughts
            </span>
          </motion.h2>
          <motion.a
            href="/blog"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden sm:inline-flex items-center gap-2 text-adwants-white uppercase tracking-widest text-sm font-bold border-b border-adwants-white/30 pb-1 hover:border-adwants-red hover:text-adwants-red transition-all"
          >
            All Blogs <ArrowRight className="w-4 h-4" />
          </motion.a>
        </div>

        <div className="flex md:grid md:grid-cols-3 gap-6 sm:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-8 -mx-4 px-4 sm:mx-0 sm:px-0">
          {posts.map((post, i) => (
            <motion.a
              href={`/blog/${post.slug}`}
              key={post.id}
              initial={{ opacity: 0, y: 100, rotate: 5 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                delay: i * 0.2,
                duration: 0.8,
                type: "spring",
                bounce: 0.4,
              }}
              className="min-w-[280px] sm:min-w-[400px] md:min-w-0 snap-center group block cursor-pointer"
            >
              <div className="overflow-hidden rounded-2xl aspect-[3/2] mb-6 border border-white/5 bg-white/5">
                <img
                  src={post.img}
                  alt={post.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
              </div>
              <div className="flex gap-4 items-center mb-4 text-sm font-medium uppercase tracking-widest text-adwants-white/60">
                <span className="text-adwants-red">{post.category}</span>
                <span>•</span>
                <span>{post.date}</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight group-hover:text-adwants-red transition-colors">
                {post.title}
              </h3>
            </motion.a>
          ))}
        </div>
      </div>

    </section>
  );
};

const Contact = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isAdaOpen, setIsAdaOpen] = useState(false);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const services = [
    "Strategy & Planning",
    "Branding",
    "Mainline Advertising",
    "Digital & Social Media",
    "Motion Graphics",
    "Influencer Marketing",
    "Web Design & Development",
    "Performance Marketing",
    "SEO",
    "ORM",
    "TVC Scripting"
  ];

  const toggleService = (service: string) => {
    setSelectedServices(prev => 
      prev.includes(service) 
        ? prev.filter(s => s !== service) 
        : [...prev, service]
    );
  };

  return (
    <section
      id="contact"
      className="py-14 sm:py-20 lg:py-28 px-4 sm:px-6 md:px-16 lg:px-24 xl:px-32 bg-adwants-white text-adwants-black overflow-hidden"
    >
      <div className="max-w-screen-xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-4 sm:mb-6 leading-tight">
              like what you see, <br />
              <span className="font-serif italic text-adwants-red font-light lowercase">
                but don't see what you like?
              </span>
            </h2>
            
            <motion.a
              href={portfolioPdf}
              download="adwants-portfolio_final.pdf"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mb-8 sm:mb-12 inline-flex items-center gap-3 px-6 sm:px-8 py-3 rounded-full border-2 border-adwants-red text-adwants-red font-bold uppercase tracking-widest text-xs hover:bg-adwants-red hover:text-white transition-all duration-300 shadow-lg shadow-adwants-red/20"
            >
              Download Portfolio <ArrowRight className="w-4 h-4" />
            </motion.a>

            <div className="space-y-4 sm:space-y-6 text-base sm:text-lg font-medium">
              <motion.div
                whileHover={{ x: 10 }}
                className="flex items-center gap-4 hover:text-adwants-red transition-colors cursor-pointer w-fit"
              >
                <div className="w-10 h-10 rounded-full border border-adwants-black/10 flex items-center justify-center group-hover:border-adwants-red/30 transition-colors">
                  <Phone className="w-4 h-4 text-adwants-red" />
                </div>
                +91 44 4213 2456 <ArrowUpRight className="w-5 h-5 opacity-40 group-hover:opacity-100" />
              </motion.div>
            </div>

            {/* Meet Ada Premium Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-10 sm:mt-16 w-full max-w-xl"
            >
              <motion.div 
                className="relative overflow-hidden bg-white rounded-[2rem] p-4 md:p-6 pr-6 md:pr-8 flex items-center gap-5 md:gap-7 border border-adwants-red/10 shadow-[0px_15px_40px_-10px_rgba(219,57,50,0.15)] cursor-pointer group"
              >

                {/* Premium Image Block */}
                <div className="w-[100px] h-[100px] md:w-[140px] md:h-[140px] rounded-2xl bg-white flex items-center justify-center flex-shrink-0 relative overflow-hidden group-hover:scale-[1.05] transition-transform duration-500">
                  <img 
                    src={adaGif} 
                    alt="Ada Assistant"
                    className="w-full h-full object-contain scale-[1.4] relative z-0"
                  />
                </div>

                {/* Text Content */}
                <div className="text-left flex-grow">
                  <h3 className="text-[22px] md:text-[28px] font-black tracking-tight text-adwants-black leading-none mb-1.5">
                    MEET ADA.
                  </h3>
                  <p className="text-adwants-black/60 text-[10px] md:text-[11px] font-bold uppercase tracking-widest leading-snug">
                    Your first conversation with <span className="text-adwants-red">Adwants.</span>
                  </p>
                </div>

                {/* Button */}
                <motion.button
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0px 10px 25px rgba(219, 57, 50, 0.3)" 
                  }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsAdaOpen(true)}
                  className="bg-adwants-red text-white px-6 py-3.5 md:px-8 md:py-4 rounded-full flex items-center justify-center text-[10px] md:text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-md shadow-adwants-red/20 flex-shrink-0 ml-auto group-hover:bg-[#b52a24]"
                >
                  CHAT
                </motion.button>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-8 sm:gap-12"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
              <div className="group">
                <label
                  htmlFor="name"
                  className="block text-sm font-bold uppercase tracking-[0.2em] text-adwants-black/50 group-focus-within:text-adwants-red transition-colors mb-3"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full bg-transparent border-b-2 border-adwants-black/20 text-base sm:text-xl pb-3 focus:outline-none focus:ring-0 focus:border-adwants-red transition-colors text-adwants-black"
                />
              </div>

              <div className="group">
                <label
                  htmlFor="email"
                  className="block text-sm font-bold uppercase tracking-[0.2em] text-adwants-black/50 group-focus-within:text-adwants-red transition-colors mb-3"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full bg-transparent border-b-2 border-adwants-black/20 text-base sm:text-xl pb-3 focus:outline-none focus:ring-0 focus:border-adwants-red transition-colors text-adwants-black"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
              <div className="group">
                <label
                  htmlFor="phone"
                  className="block text-sm font-bold uppercase tracking-[0.2em] text-adwants-black/50 group-focus-within:text-adwants-red transition-colors mb-3"
                >
                  Contact Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  className="w-full bg-transparent border-b-2 border-adwants-black/20 text-base sm:text-xl pb-3 focus:outline-none focus:ring-0 focus:border-adwants-red transition-colors text-adwants-black"
                />
              </div>

              <div className="group">
                <label
                  htmlFor="website"
                  className="block text-sm font-bold uppercase tracking-[0.2em] text-adwants-black/50 group-focus-within:text-adwants-red transition-colors mb-3"
                >
                  Website URL
                </label>
                <input
                  type="url"
                  id="website"
                  className="w-full bg-transparent border-b-2 border-adwants-black/20 text-base sm:text-xl pb-3 focus:outline-none focus:ring-0 focus:border-adwants-red transition-colors text-adwants-black"
                />
              </div>
            </div>

            <div className="group">
              <label
                htmlFor="location"
                className="block text-sm font-bold uppercase tracking-[0.2em] text-adwants-black/50 group-focus-within:text-adwants-red transition-colors mb-3"
              >
                Location
              </label>
              <input
                type="text"
                id="location"
                className="w-full bg-transparent border-b-2 border-adwants-black/20 text-base sm:text-xl pb-3 focus:outline-none focus:ring-0 focus:border-adwants-red transition-colors text-adwants-black"
              />
            </div>

            <div className="relative group z-30">
              <label className="block text-sm font-bold uppercase tracking-[0.2em] text-adwants-black/50 mb-3 transition-colors">
                Interested in:
              </label>
              
              <div 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className={`w-full border-b-2 py-3 flex items-center justify-between cursor-pointer transition-colors ${isDropdownOpen ? 'border-adwants-red' : 'border-adwants-black/20 hover:border-adwants-red/50'}`}
              >
                <div className="flex flex-wrap gap-2 pr-4 min-h-[30px] items-center">
                  {selectedServices.length === 0 ? (
                    <span className="text-base sm:text-xl text-adwants-black/30 select-none">Select services...</span>
                  ) : (
                    selectedServices.map(service => (
                      <span key={service} className="bg-adwants-red text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full flex items-center gap-2">
                        {service}
                        <X 
                          className="w-3 h-3 cursor-pointer hover:scale-125 transition-transform" 
                          onClick={(e) => { e.stopPropagation(); toggleService(service); }}
                        />
                      </span>
                    ))
                  )}
                </div>
                <ChevronDown className={`w-6 h-6 text-adwants-black/40 transition-transform duration-300 ${isDropdownOpen ? "rotate-180 text-adwants-red" : ""}`} />
              </div>

              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-0 right-0 top-[110%] bg-white border border-adwants-black/10 rounded-xl shadow-2xl overflow-hidden z-50 max-h-[300px] overflow-y-auto"
                  >
                    <div className="p-2 grid grid-cols-1 gap-1">
                      {services.map((service) => (
                        <button
                          key={service}
                          type="button"
                          onClick={() => toggleService(service)}
                          className={`w-full text-left px-5 py-3 rounded-lg flex items-center justify-between transition-colors ${
                            selectedServices.includes(service)
                              ? "bg-adwants-red/5 text-adwants-red"
                              : "hover:bg-adwants-black/[0.03] text-adwants-black/70"
                          }`}
                        >
                          <span className="text-sm font-bold uppercase tracking-widest">{service}</span>
                          {selectedServices.includes(service) && <Check className="w-4 h-4" />}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="group mt-4">
              <label
                htmlFor="message"
                className="block text-sm font-bold uppercase tracking-[0.2em] text-adwants-black/50 group-focus-within:text-adwants-red transition-colors mb-3"
              >
                Talk to us about your project
              </label>
              <textarea
                id="message"
                className="w-full bg-transparent border-b-2 border-adwants-black/20 text-base sm:text-xl py-3 focus:outline-none focus:ring-0 focus:border-adwants-red transition-colors resize-none h-28 sm:h-32 text-adwants-black"
              ></textarea>
            </div>

            <button
              type="button"
              className="bg-adwants-black text-adwants-white text-base sm:text-lg font-bold uppercase tracking-widest py-4 sm:py-6 rounded-full hover:bg-adwants-red transition-all duration-300 flex items-center justify-center gap-4 group shadow-xl mt-4 sm:mt-6"
            >
              Submit{" "}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </button>
          </motion.form>
        </div>
      </div>
      <AdaChatModal isOpen={isAdaOpen} onClose={() => setIsAdaOpen(false)} />
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-adwants-black text-adwants-white pt-12 sm:pt-16 md:pt-20 overflow-hidden flex flex-col">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 md:px-16 lg:px-24 xl:px-32 w-full">
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 lg:gap-16 pb-12 sm:pb-16 lg:pb-28">
          {/* Logo & Socials */}
          <div className="flex flex-col gap-6">
            <img 
               src={logoImg} 
               alt="ADWANTS" 
               className="h-8 w-auto object-contain brightness-0 invert self-start"
             />
            <p className="text-adwants-white/60 text-sm max-w-[280px] leading-relaxed">
              Human-first, always. <br />
              We don’t target audiences. We understand people.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4 pt-2">
              <a href="https://www.instagram.com/adwantsindia/" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full border border-white/10 hover:bg-adwants-red hover:border-adwants-red transition-all duration-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://www.linkedin.com/company/adwants/posts/?feedView=all" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full border border-white/10 hover:bg-adwants-red hover:border-adwants-red transition-all duration-300">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://www.facebook.com/adwants" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full border border-white/10 hover:bg-adwants-red hover:border-adwants-red transition-all duration-300">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://www.youtube.com/@adwants" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full border border-white/10 hover:bg-adwants-red hover:border-adwants-red transition-all duration-300">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Chennai - Head Office */}
          <div className="flex flex-col gap-4">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-adwants-red">Head Office – Chennai</span>
            <div className="text-adwants-white/60 text-sm space-y-1">
              <p className="font-bold text-white text-base mb-1">Adwants Creatives Pvt. Ltd.</p>
              <p>No. 19, Second Floor, Cenotaph Road,</p>
              <p>Teynampet, Chennai – 600018</p>
              <p className="pt-2 hover:text-white transition-colors cursor-pointer">+91 44 4213 2456</p>
              <p className="hover:text-adwants-red transition-colors cursor-pointer">hello@adwants.com</p>
            </div>
          </div>

          {/* Bengaluru - Branch */}
          <div className="flex flex-col gap-4">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-adwants-red">Branch – Bengaluru</span>
            <div className="text-adwants-white/60 text-sm space-y-1">
              <p className="font-bold text-white text-base mb-1">Adwants Creatives Pvt. Ltd.</p>
              <p>#72, 3rd Floor, Indiranagar Double Road,</p>
              <p>Bengaluru – 560038</p>
              <p className="pt-2 hover:text-white transition-colors cursor-pointer">+91 80 4150 9874</p>
              <p className="hover:text-adwants-red transition-colors cursor-pointer">bangalore@adwants.com</p>
            </div>
          </div>

          {/* Hyderabad - Branch */}
          <div className="flex flex-col gap-4">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-adwants-red">Branch – Hyderabad</span>
            <div className="text-adwants-white/60 text-sm space-y-1">
              <p className="font-bold text-white text-base mb-1">Adwants Creatives Pvt. Ltd.</p>
              <p>Plot No. 212, Kavuri Hills Phase 1,</p>
              <p>Madhapur, Hyderabad – 500081</p>
              <p className="pt-2 hover:text-white transition-colors cursor-pointer">+91 40 4786 4523</p>
              <p className="hover:text-adwants-red transition-colors cursor-pointer">hyderabad@adwants.com</p>
            </div>
          </div>
        </div>

        {/* Bottom Utility Bar */}
        <div className="border-t border-adwants-white/10 py-6 sm:py-8 flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-6 text-[10px] font-bold uppercase tracking-widest text-adwants-white/40">
          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
            <a href="/about" className="hover:text-adwants-red transition-colors">About Us</a>
            <a href="/work" className="hover:text-white transition-colors">Our Work</a>
            <a href="/team" className="hover:text-white transition-colors">Careers</a>
            <a href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</a>
          </div>
          <div className="flex gap-4">
            <p>&copy; Adwants Creatives Pvt. Ltd. | All rights reserved.</p>
          </div>
        </div>
      </div>

      {/* Massive Cut Footer Text */}
      <div className="w-full overflow-hidden flex justify-center items-end mt-auto pointer-events-none">
        <h1 className="text-[23vw] font-serif font-bold lowercase tracking-tighter leading-none text-adwants-white/5 select-none -mb-[3.5vw] whitespace-nowrap">
          adwants<span className="text-adwants-red">.</span>
        </h1>
      </div>
    </footer>
  );
};

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  const handleLoaderComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    // Force scroll to top on refresh/load
    if (typeof window !== "undefined") {
      window.history.scrollRestoration = "manual";
      if (!window.location.hash) {
        window.scrollTo(0, 0);
      }
    }

    const handleNavLinkClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest("a");
      if (!link) return;
      
      const href = link.getAttribute("href");
      if (!href) return;

      if (href === "/") {
        e.preventDefault();
        window.history.pushState(null, "", "/");
        setCurrentPath("/");
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      
      if (href.startsWith("/") && href.length > 1) {
        const id = href.substring(1);
        
        // Handle standalone routes like /services and /about
        const baseUrl = id.split('#')[0];
        if (baseUrl === "services" || baseUrl.startsWith("services/") || baseUrl === "about" || baseUrl === "work" || baseUrl.startsWith("work/") || baseUrl === "blog" || baseUrl.startsWith("blog/") || baseUrl === "privacy-policy") {
          e.preventDefault();
          window.history.pushState(null, "", href);
          setCurrentPath("/" + baseUrl);
          
          if (href.includes('#')) {
            const hashId = href.split('#')[1];
            setTimeout(() => {
              document.getElementById(hashId)?.scrollIntoView({ behavior: "smooth" });
            }, 100);
          } else {
            window.scrollTo(0, 0);
          }
          
          window.dispatchEvent(new Event('popstate'));
          return;
        }

        // If we are navigating to a homepage anchor but currently on a different page
        if (window.location.pathname !== "/") {
          e.preventDefault();
          // Assuming `href` goes to `/#id` essentially
          window.history.pushState(null, "", `/#${id}`);
          setCurrentPath("/");
          setTimeout(() => {
            document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
          }, 100);
          return;
        }

        const element = document.getElementById(id);
        if (element) {
          e.preventDefault();
          element.scrollIntoView({ behavior: "smooth" });
          // Update hash nicely
          window.history.pushState(null, "", `/#${id}`);
        }
      }
    };
    
    document.addEventListener("click", handleNavLinkClick);
    
    const handlePopState = () => setCurrentPath(window.location.pathname);
    window.addEventListener("popstate", handlePopState);
    
    return () => {
      document.removeEventListener("click", handleNavLinkClick);
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  return (
    <div className="bg-adwants-white text-adwants-black font-sans selection:bg-adwants-red selection:text-white">
      {isLoading && <Loader onComplete={handleLoaderComplete} />}
      <CustomCursor />
      <Navbar />
      {currentPath.startsWith("/services") ? (
        <ServicesPage />
      ) : currentPath === "/about" ? (
        <AboutPage />
      ) : currentPath.startsWith("/blog/") && currentPath !== "/blog/" ? (
        <BlogArticlePage />
      ) : currentPath === "/blog" || currentPath === "/blog/" ? (
        <BlogPage />
      ) : currentPath.startsWith("/work") ? (
        <WorkPage />
      ) : currentPath === "/privacy-policy" ? (
        <PrivacyPolicyPage />
      ) : (
        <>
          <Hero />
          <AgencyMarquee />
          <About />
          <Clients />
          <Solutions />
          <Work />
          <Blog />
        </>
      )}
      
      <Contact />
      <Footer />
    </div>
  );
}
