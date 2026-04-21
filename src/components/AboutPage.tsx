import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence, useSpring, useMotionValue } from "motion/react";
import { ArrowRight } from "lucide-react";
import founder1 from "../assets/images/karthik-founder.png";
import founder2 from "../assets/images/prashanth-founder.png";
import team1 from "../assets/Team/Team 1.jpeg";
import team2 from "../assets/Team/Team 2.jpeg";
import teamGrp from "../assets/Team/Adwants_Pongal grp pic (1).png";
import team3 from "../assets/Team/2025-05-05 (1).jpg";
import team4 from "../assets/Team/2025-05-05 (2).jpg";
import team5 from "../assets/Team/2025-05-14.jpg";
import team6 from "../assets/Team/Team image 6.jpeg";

// --- GlassTiltCard Component extracted from App.tsx ---
export const GlassTiltCard = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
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

// --- AboutImageSlider Component (Postcard Style) ---
const sliderImages = [
  { src: team6, caption: "Our Collective" },
  { src: teamGrp, caption: "Our Team" },
  { src: team1, caption: "Collaborative Work" },
  { src: team2, caption: "Agency Life" },
  { src: team3, caption: "Strategy Sessions" },
  { src: team4, caption: "Creative Brainstorming" },
  { src: team5, caption: "Team Culture" },
];

const AboutImageSlider = () => {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const intervalDuration = 4000;

  useEffect(() => {
    if (isPaused) return;
    
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          setCurrent(c => (c + 1) % sliderImages.length);
          return 0;
        }
        return prev + (100 / (intervalDuration / 50));
      });
    }, 50);

    return () => clearInterval(progressInterval);
  }, [isPaused, current]);

  const goToSlide = (idx: number) => {
    setCurrent(idx);
    setProgress(0);
  };

  return (
    <div 
      className="relative group cursor-pointer select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Postcard outer frame */}
      <div className="bg-white rounded-sm p-3 sm:p-4 shadow-[0_8px_40px_rgba(0,0,0,0.08),0_2px_8px_rgba(0,0,0,0.04)] transition-shadow duration-500 group-hover:shadow-[0_12px_50px_rgba(0,0,0,0.12),0_4px_12px_rgba(0,0,0,0.06)]" style={{ transform: "rotate(1.5deg)" }}>
        
        {/* Image area */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <AnimatePresence mode="popLayout">
            <motion.img
              key={current}
              src={sliderImages[current].src}
              alt={sliderImages[current].caption}
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>

          {/* Subtle vignette */}
          <div className="absolute inset-0 shadow-[inset_0_0_60px_rgba(0,0,0,0.15)] pointer-events-none" />
        </div>
      </div>

      {/* Decorative tape strip on corner */}
      <div className="absolute -top-2 -left-2 w-12 h-5 bg-adwants-red/10 rotate-[-15deg] rounded-sm pointer-events-none hidden sm:block" />
    </div>
  );
};

// --- New Content Section Components ---

const InfoSection = ({ title, highlight, content, subtitle, className = "" }: { title: string, highlight?: string, content: React.ReactNode, subtitle?: string, className?: string }) => (
  <section className={`py-16 sm:py-24 px-4 sm:px-6 md:px-16 lg:px-24 xl:px-32 max-w-screen-2xl mx-auto w-full ${className}`}>
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
      <div className="lg:col-span-4">
        <motion.h2 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-5xl font-bold uppercase tracking-tighter leading-[0.9]"
        >
          {title} {highlight && <span className="font-serif italic font-light text-adwants-red normal-case tracking-normal">{highlight}</span>}
        </motion.h2>
        {subtitle && (
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-4 text-adwants-red font-medium text-sm sm:text-base tracking-wide uppercase"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
      <div className="lg:col-span-8 lg:pl-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg sm:text-xl lg:text-2xl text-adwants-black/70 font-light leading-relaxed space-y-6"
        >
          {content}
        </motion.div>
      </div>
    </div>
  </section>
);

const LegacySection = () => (
  <section className="py-20 sm:py-32 px-4 sm:px-6 md:px-16 lg:px-24 xl:px-32 bg-adwants-black text-adwants-white relative overflow-hidden">
    <div className="max-w-screen-2xl mx-auto relative z-10 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto"
      >
        <span className="text-adwants-red font-serif italic text-2xl sm:text-4xl mb-6 block">Legacy</span>
        <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tighter leading-tight mb-12">
          Built over time. <br />
          <span className="text-white/40">Refined by experience.</span>
        </h2>
        
        <div className="space-y-8 text-lg sm:text-2xl text-white/70 font-light leading-relaxed">
          <p>
            Adwants didn’t appear overnight. It was shaped over years of asking better questions, solving harder problems, and learning what truly moves people.
          </p>
          <p>
            Over the past decade, we’ve partnered with brands across industries and markets, not just to create campaigns, but to build relevance, consistency, and long-term value.
          </p>
          <p className="pt-8 border-t border-white/10 italic">
            Because legacy, to us, isn’t about how long we’ve been around. <br className="hidden sm:block" />
            <span className="text-adwants-red font-semibold not-italic">It’s about how often our work has worked.</span>
          </p>
        </div>
      </motion.div>
    </div>
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[radial-gradient(circle_at_center,rgba(214,37,69,0.05)_0%,transparent_60%)] pointer-events-none" />
  </section>
);

const FoundersNote = () => {
  return (
    <section className="py-20 sm:py-24 md:py-28 lg:py-32 px-4 sm:px-6 md:px-16 lg:px-24 xl:px-32 bg-adwants-white text-adwants-black overflow-hidden relative">
      <div className="max-w-screen-2xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-24 items-center">
          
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
              <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-1/2 flex flex-col gap-3 sm:gap-6"
              >
                <div className="aspect-[4/5] rounded-2xl sm:rounded-3xl overflow-hidden border border-adwants-black/5 shadow-xl relative group">
                  <img 
                    src={founder1} 
                    alt="Karthik" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-adwants-black/70 via-transparent to-transparent opacity-70" />
                  <div className="absolute bottom-4 left-4 flex flex-col">
                    <span className="text-lg sm:text-2xl font-bold tracking-tight text-white uppercase drop-shadow-md">Karthik</span>
                    <span className="text-adwants-red font-serif italic text-sm sm:text-lg drop-shadow-md">Co-founder</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className="w-1/2 flex flex-col gap-3 sm:gap-6 -mt-6 sm:-mt-12"
              >
                <div className="aspect-[4/5] rounded-2xl sm:rounded-3xl overflow-hidden border border-adwants-black/5 shadow-xl relative group">
                  <img 
                    src={founder2} 
                    alt="Prashanth" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-adwants-black/70 via-transparent to-transparent opacity-70" />
                  <div className="absolute bottom-4 left-4 flex flex-col">
                    <span className="text-lg sm:text-2xl font-bold tracking-tight text-white uppercase drop-shadow-md">Prashanth</span>
                    <span className="text-adwants-red font-serif italic text-sm sm:text-lg drop-shadow-md">Co-founder</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          <div className="order-2 lg:order-2 flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col lg:pl-8 text-lg md:text-xl font-light leading-relaxed text-adwants-black/70"
            >
              <GlassTiltCard className="group cursor-default">
                <div className="absolute inset-0 rounded-2xl sm:rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.05)] pointer-events-none">
                  <div className="absolute inset-0 bg-transparent z-0 transition-colors duration-700" />
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute top-1/2 left-1/2 w-[200%] h-[200%] -translate-x-1/2 -translate-y-1/2 z-0 opacity-20 group-hover:opacity-40 transition-opacity duration-700"
                    style={{ background: "conic-gradient(from 0deg, transparent 0 320deg, rgba(214,37,69,0.8) 360deg)" }}
                  />
                </div>
                <div className="relative z-10 w-full h-full p-[1px] rounded-2xl sm:rounded-[2.5rem]" style={{ transformStyle: "preserve-3d" }}>
                  <div className="relative z-10 w-full h-full bg-white shadow-[inset_0_1px_1px_rgba(255,255,255,1),_inset_0_0_30px_rgba(0,0,0,0.02)] rounded-[calc(2.5rem-1px)] p-5 sm:p-8 md:p-12 flex flex-col gap-6 sm:gap-10 text-base sm:text-lg md:text-2xl font-light leading-[1.6] text-adwants-black/60 border border-adwants-black/5" style={{ transformStyle: "preserve-3d" }}>
                    <div className="absolute inset-0 bg-gradient-to-br from-adwants-black/[0.01] via-transparent to-transparent pointer-events-none rounded-[calc(2.5rem-1px)] z-0" />
                    <div className="absolute -top-8 -left-2 sm:-top-12 sm:-left-4 md:-top-20 md:-left-8 text-[10rem] sm:text-[16rem] md:text-[24rem] font-serif leading-none italic text-adwants-red/10 pointer-events-none select-none z-[1]" style={{ transform: "translateZ(10px)" }}>
                      “
                    </div>
                    <div className="relative z-10 pl-2 lg:pl-0" style={{ transform: "translateZ(30px)" }}>
                      <p className="text-base sm:text-[1.35rem] md:text-3xl text-adwants-black/90 tracking-normal leading-relaxed font-medium">
                        At Adwants, we began with one spark, the thrill of seeing an idea go viral and truly serve a purpose. We launched this agency because we believe campaigns can do more than just sell; they can connect, transform, and meaningfully impact lives.
                      </p>
                    </div>
                    <div className="relative z-10 pl-2 lg:pl-0 text-sm sm:text-base md:text-xl text-adwants-black/60 space-y-4 sm:space-y-6 max-w-2xl group/text" style={{ transform: "translateZ(50px)" }}>
                      <p className="group-hover/text:text-adwants-black/80 transition-colors duration-500 leading-relaxed drop-shadow-[0_4px_10px_rgba(255,255,255,0.8)]">
                        Here, it’s never just about making noise. We bring together strategy, neuromarketing, creativity, and a human-centric mindset to craft work that resonates. By integrating insight with intuition, science with storytelling, and culture with conviction, we build campaigns that don't just reach people,{" "}
                        <span className="text-adwants-black font-bold text-lg md:text-2xl">they move them.</span>
                      </p>
                      <p className="group-hover/text:text-adwants-black/80 transition-colors duration-500 leading-relaxed drop-shadow-[0_4px_10px_rgba(255,255,255,0.8)] border-l-2 border-adwants-red/50 pl-6">
                        <span className="text-adwants-red font-bold">Welcome to Adwants,</span> where we merge the art of brand with the science of connection.
                      </p>
                      <div className="flex items-center gap-6 pt-4">
                        <div className="h-[1px] w-12 bg-adwants-black/20" />
                        <div className="uppercase tracking-[0.2em] font-bold text-xs text-adwants-black/50 font-sans">Karthik & Prashanth, Co-founders</div>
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

export default function AboutPage() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div ref={containerRef} className="bg-adwants-white min-h-screen w-full">
      {/* Hero Section */}
      <div className="pt-20 pb-14 sm:pt-24 sm:pb-16 lg:pt-32 px-4 sm:px-6 md:px-12 lg:px-20 max-w-screen-2xl mx-auto w-full relative z-10">
        <div className="mb-10 sm:mb-16 md:mb-24 flex flex-col md:flex-row justify-between items-start md:items-end gap-4 sm:gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ y, opacity }}
          >
            <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-[5.5rem] font-bold uppercase tracking-tighter leading-[0.9] text-adwants-black">
              About <span className="font-serif italic font-light text-adwants-red normal-case tracking-normal">us</span>
            </h1>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-adwants-black/60 uppercase tracking-[0.2em] text-xs font-bold md:max-w-xs md:text-right leading-relaxed"
          >
            A full-service agency built to think wide and work smart. Turning visibility into value.
          </motion.p>
        </div>
        
        {/* Floating gradient orb */}
        <div className="absolute top-1/2 right-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-adwants-red/5 rounded-full blur-[100px] sm:blur-[150px] -translate-y-1/2 pointer-events-none -z-10" />
      </div>

      {/* Intro Text + Image Slider Section */}
      <div className="px-4 sm:px-6 md:px-12 lg:px-20 pb-14 sm:pb-20 lg:pb-28 max-w-screen-2xl mx-auto w-full relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Left: Text */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-base sm:text-lg md:text-xl leading-relaxed text-adwants-black/70 space-y-5"
          >
            <p>
              <span className="font-semibold text-adwants-black">Adwants is a full-service marketing and advertising agency in Chennai</span> built to think wide and work smart. We move seamlessly from print campaigns to digital storytelling, from packaging design to pixel-perfect experiences.
            </p>
            <p>
              Whether you are searching for a branding agency, a digital marketing company, or a creative agency that connects strategy with storytelling, we help brands grow where it matters most. Every campaign is crafted to turn visibility into value and ensure your message creates <span className="font-semibold text-adwants-red">real impact.</span>
            </p>
            <p>
              If you are looking for a marketing agency near you that blends insight, creativity, and measurable performance, you have just found it.
            </p>
          </motion.div>

          {/* Right: Interactive Image Slider */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <AboutImageSlider />
          </motion.div>
        </div>
      </div>

      {/* Chapter 2: What We Do */}
      <InfoSection 
        title="What"
        highlight="we do"
        subtitle="We design for human response."
        content={
          <>
            <p>
              At our core, we are <span className="text-adwants-black font-semibold">problem solvers</span>. Advertising just happens to be our medium.
            </p>
            <p>
              We combine strategy, creativity, and behavioural insight to create communication that people don’t just see, but feel, remember, and act on.
            </p>
            <p className="text-adwants-black font-medium border-l-4 border-adwants-red pl-6">
              From shaping brand perception to driving measurable growth, our focus remains the same: turning attention into intent, and intent into action.
            </p>
          </>
        }
      />

      {/* Chapter 3: An Integrated Approach */}
      <InfoSection 
        title="An Integrated"
        highlight="approach"
        subtitle="And why we chose it, in the first place."
        className="bg-adwants-black/5"
        content={
          <div className="space-y-6">
            <p className="text-xl sm:text-2xl text-adwants-black font-medium leading-tight">
              Because ideas don’t live in silos. Neither should agencies.
            </p>
            <p>
              Brands don’t need fragmented thinking. They need <span className="text-adwants-red font-semibold">connected ecosystems</span>. That’s why we built Adwants as a fully integrated agency, where strategy, creative, digital, and production work as one continuous system, not separate departments.
            </p>
            <p>
              From a packaging shelf to a performance dashboard, from a film to a landing page, every touchpoint is aligned, intentional, and accountable.
            </p>
            <p className="pt-4 text-base sm:text-lg uppercase tracking-wider font-bold text-adwants-black/90">
              Integration wasn’t a service we added. It’s how we were built.
            </p>
          </div>
        }
      />

      {/* Chapter 1: Legacy (The Bridge to Founders Note) */}
      <LegacySection />

      {/* Founders Note block */}
      <FoundersNote />

      {/* Chapter 4: Human-Centric in a World of AI */}
      <section className="py-20 sm:py-32 bg-white relative overflow-hidden">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 md:px-16 lg:px-24 xl:px-32 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="aspect-square bg-adwants-black rounded-[3rem] p-8 sm:p-12 flex flex-col justify-center text-white relative z-10"
            >
              <h3 className="text-4xl sm:text-5xl font-bold uppercase tracking-tighter leading-[0.9] mb-6">
                Human-<span className="text-adwants-red font-serif italic lowercase tracking-normal">centric</span> <br />
                <span className="text-white/40">in a world of AI</span>
              </h3>
              <div className="h-1 w-20 bg-adwants-red mb-8" />
              <p className="text-lg sm:text-xl font-light text-white/70">
                Technology is evolving faster than ever. <br />
                <span className="text-white font-medium">People aren't.</span>
              </p>
            </motion.div>
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-adwants-red/10 rounded-full blur-3xl animate-pulse" />
          </div>
          
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-8 text-lg sm:text-xl md:text-2xl text-adwants-black/70 font-light leading-relaxed"
            >
              <p>
                In a world shaped by automation, algorithms, and artificial intelligence, we see AI for what it truly is: <span className="text-adwants-black font-semibold">a powerful tool, not a point of view.</span>
              </p>
              <p>
                We use it. We embrace it. We build with it. But we don’t depend on it to think for us.
              </p>
              <p className="text-adwants-black font-medium">
                Because behind every click is a person. And behind every decision is emotion, bias, memory, and context.
              </p>
              <p>
                Our work isn’t just designed to reach audiences; it’s built to <span className="text-adwants-red font-bold">resonate with people.</span>
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Chapter 5: How We Approach Work */}
      <section className="py-20 sm:py-32 px-4 sm:px-6 md:px-16 lg:px-24 xl:px-32 bg-adwants-black text-adwants-white overflow-hidden">
        <div className="max-w-screen-2xl mx-auto">
          <div className="flex flex-col items-center text-center gap-6 mb-16 sm:mb-24">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tighter leading-tight"
            >
              How we <span className="font-serif italic font-light text-adwants-red lowercase tracking-normal">approach</span> Work
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-white/40 uppercase tracking-widest text-xs sm:text-sm font-bold"
            >
              Think wide. Work deep. Deliver with intent.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
            {[
              {
                step: "01",
                title: "Question & Challenge",
                content: "Every project begins with clarity. We question briefs, challenge assumptions, and look for the insight beneath the obvious."
              },
              {
                step: "02",
                title: "Relevant Creation",
                content: "Only then do we create, with ideas that are not just original, but relevant, purposeful, and built to perform."
              },
              {
                step: "03",
                title: "Impact & Result",
                content: "Because good work looks good. Great work works. We deliver with the intent to generate real-world response."
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="group p-8 rounded-3xl border border-white/10 hover:border-adwants-red/50 transition-colors duration-500 bg-white/[0.02]"
              >
                <span className="text-adwants-red font-serif italic text-4xl block mb-6">{item.step}</span>
                <h3 className="text-2xl font-bold uppercase tracking-tight mb-4">{item.title}</h3>
                <p className="text-white/60 font-light leading-relaxed">{item.content}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-14 sm:py-20 lg:py-28 px-4 sm:px-6 md:px-16 lg:px-24 xl:px-32 bg-adwants-white max-w-screen-2xl mx-auto flex flex-col md:flex-row items-center gap-12 lg:gap-24 relative z-20">
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 relative group"
        >
          <div className="absolute inset-0 bg-adwants-red/5 -translate-x-4 -translate-y-4 rounded-3xl group-hover:-translate-x-6 group-hover:-translate-y-6 transition-transform duration-500" />
          <div className="aspect-[4/3] rounded-3xl overflow-hidden relative border border-adwants-black/5 shadow-2xl z-10">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop" 
              alt="Adwants Culture"
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 scale-105 group-hover:scale-100 transition-all duration-700" 
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-adwants-red/20 to-transparent mix-blend-multiply" />
          </div>
        </motion.div>

        <div className="w-full md:w-1/2 flex flex-col justify-center">
          <motion.h2 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tighter mb-2"
          >
            Our <span className="font-serif italic lowercase font-light text-adwants-red">culture</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-adwants-red font-medium text-sm sm:text-base tracking-wide uppercase mb-8"
          >
            Serious about the work. Not about ourselves.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl lg:text-2xl text-adwants-black/70 font-light leading-relaxed flex flex-col gap-6"
          >
            <p>
              Our culture is built on <span className="text-adwants-black font-medium">curiosity, collaboration</span>, and a healthy intolerance for mediocrity.
            </p>
            <p>
              We believe in sharp thinking, honest conversations, and leaving egos at the door. <br className="hidden sm:block" />
              <span className="text-adwants-red font-serif italic">Ideas win here, not titles.</span>
            </p>
            <p>
              There’s discipline in how we work, <br className="hidden sm:block" />
              and freedom in how we think.
            </p>
            <p className="border-t border-adwants-black/5 pt-6 text-base sm:text-lg italic">
              And somewhere between deadlines, debates, and late-night edits, <br className="hidden sm:block" />
              We manage to enjoy the process too.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team block removed */}
    </div>
  );
}
