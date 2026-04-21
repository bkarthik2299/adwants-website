import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowRight, 
  Lightbulb, 
  Tv, 
  Fingerprint, 
  Smartphone, 
  Video, 
  Users, 
  Code2, 
  TrendingUp, 
  ShieldAlert, 
  Search, 
  PenTool,
  X
} from "lucide-react";

const servicesData = [
  {
    id: "strategy",
    title: "Strategy-Oriented Services",
    subtitle: "Insight + neuromarketing + campaign planning",
    icon: Lightbulb,
    colSpan: "col-span-1 md:col-span-2",
    theme: "from-[#ff3b5c]/10 to-transparent",
    description: (
      <div className="space-y-4">
        <p>Every great brand begins with a clear, intelligent strategy. At Adwants, we believe that creativity without direction is just noise. As a full-service marketing and advertising agency in Chennai, we combine insight, intuition, and research to shape strategies that move brands forward. Our work bridges the gap between creativity and commerce, ensuring every campaign is purposeful, precise, and positioned for measurable success.</p>
        <p>We begin with a deep understanding of your market. Through brand positioning, audience segmentation, and competitor mapping, our team uncovers what truly drives your customers. This helps us design plans that build recognition, loyalty, and long-term value. Whether you are launching a new product or refreshing your identity, we craft strategies that define who you are and how the world sees you.</p>
        <p>As a leading creative and branding agency, we go beyond theory. We translate insight into action through campaign development, TVC scripting, product launches, and integrated brand communication. Every detail, from tone to timing, is designed to deliver meaningful outcomes.</p>
        <p>We also incorporate elements of neuromarketing and behavioral research to make your communication more intuitive and human. Our goal is to make your brand not just seen but understood and remembered.</p>
        <p>From startups seeking direction to established businesses pursuing new relevance, we work as your thinking partner, aligning creativity with business goals. With Adwants, every decision is backed by strategy, and every idea is built to perform.</p>
        <p>If you are searching for a marketing agency near you that understands both people and markets, Adwants offers the perfect blend of insight, innovation, and intent. We create strategies that not only look good on paper but also work brilliantly in the real world.</p>
      </div>
    ),
    cta: "View Our Work"
  },
  {
    id: "mainline",
    title: "Mainline Advertising",
    subtitle: "Print, TV, Outdoor, Media Coordination",
    icon: Tv,
    colSpan: "col-span-1",
    theme: "from-blue-500/10 to-transparent",
    description: (
      <div className="space-y-4">
        <p>In a world filled with digital noise, mainline media still holds the power to connect deeply and build credibility. At Adwants, we know that print, outdoor, radio, and television remain some of the most trusted ways to reach audiences. As a full-service advertising and marketing agency in Chennai, we blend strategy, creativity, and experience to make your brand show up with clarity and confidence.</p>
        <p>Our approach to mainline advertising begins with understanding your brand, your audience, and your goals. From concept to execution, every idea is crafted to be relevant, memorable, and measurable. Whether it is a newspaper ad, a large-format billboard, or a television spot, we ensure your message captures attention and inspires action.</p>
        <p>As one of the leading advertising agencies in Chennai, we manage the complete process including creative ideation, copywriting, design, production, and media coordination. Our creative team works closely with strategists to maintain consistency across formats and ensure every campaign supports your brand vision.</p>
        <p>We also connect offline and online marketing, creating synergy between print and digital communication. A strong print ad can drive engagement on social media, and a well-placed hoarding can amplify digital campaigns. This integration builds stronger recall and a more unified brand experience.</p>
        <p>At Adwants, we view mainline advertising as timeless communication. It is not about the medium; it is about the message and the emotion it creates. Whether you need newspaper advertising, outdoor campaigns, or television commercials, we focus on crafting ideas that stay relevant and impactful.</p>
        <p>If you are searching for an advertising and marketing company near you, Adwants offers creative thinking, sharp strategy, and precise execution. We help your brand appear where it matters most and ensure every campaign leaves a lasting impression.</p>
      </div>
    ),
    cta: "View Our Work"
  },
  {
    id: "branding",
    title: "Branding",
    subtitle: "Identity design, packaging, tone of voice",
    icon: Fingerprint,
    colSpan: "col-span-1",
    theme: "from-purple-500/10 to-transparent",
    description: (
      <div className="space-y-4">
        <p>A brand is more than a logo or color palette. It is the emotion people feel when they see, hear, or experience your business. At Adwants, we build brands that speak with purpose and stand with confidence. As a leading branding agency in Chennai, we bring together design thinking, storytelling, and strategy to shape identities that are distinctive, consistent, and memorable.</p>
        <p>Our branding process begins with understanding who you are and what you stand for. We explore your vision, audience, and competition to uncover what makes you unique. Based on these insights, we create a brand language that feels authentic and relevant. From naming and logo design to packaging, stationery, and marketing collateral, every element is designed to tell a unified story.</p>
        <p>At Adwants, we combine the logic of strategy with the emotion of creativity. Each visual, word, and tone is carefully crafted to build recognition and trust. Whether you are launching a new business or refreshing an existing identity, our goal is to make your brand look good, sound right, and feel real.</p>
        <p>We also help brands establish strong visual systems and consistent tone of voice across digital and physical spaces. From social media design to packaging design, we ensure every touchpoint strengthens recall and builds equity over time.</p>
        <p>As a creative and marketing agency, we understand that branding goes beyond aesthetics. It defines how people remember you. That is why we work with businesses of all sizes to build brands that inspire connection and create long-term impact.</p>
        <p>If you are looking for a branding and advertising company near you, Adwants offers expertise, creativity, and strategic clarity to bring your brand to life. We do not just design logos; we build legacies that last.</p>
      </div>
    ),
    cta: "View Our Work"
  },
  {
    id: "digital",
    title: "Digital Marketing & Social Media",
    subtitle: "Content, paid campaigns, engagement analytics",
    icon: Smartphone,
    colSpan: "col-span-1",
    theme: "from-fuchsia-500/10 to-transparent",
    description: (
      <div className="space-y-4">
        <p>In today’s world, your brand’s digital presence defines how people see and trust you. At Adwants, we transform online platforms into powerful brand experiences. As a full-service digital marketing agency in Chennai, we blend creativity, data, and technology to help brands grow, engage, and convert.</p>
        <p>Our process begins with strategy. We study your audience, competitors, and digital behavior to design campaigns that reach the right people at the right time. From content creation and performance advertising to community engagement and analytics, we manage every part of your digital ecosystem with precision and purpose.</p>
        <p>Social media can often feel noisy, but we help your brand find its authentic voice. As a leading social media marketing agency, we create content that captures attention and builds relationships. Our team of writers, designers, and strategists work together to craft stories that people want to watch, share, and remember.</p>
        <p>We also specialize in paid advertising and performance-driven campaigns that deliver measurable results. Every post, ad, and creative asset is tested and optimized to improve engagement, reach, and return on investment.</p>
        <p>At Adwants, we do not believe in one-size-fits-all marketing. Every brand has its own rhythm, and our job is to find it. Whether you need digital marketing and advertising services, social media management, or influencer collaborations, we help your brand stay consistent and creative across every platform.</p>
        <p>We monitor analytics in real time to refine strategies and ensure you get the best possible performance from every campaign. With Adwants, digital is not just about being visible. It is about being relevant, valuable, and unforgettable.</p>
        <p>If you are searching for a digital marketing company near you that understands both creativity and performance, Adwants is your trusted partner for growth in the online world.</p>
      </div>
    ),
    cta: "View Our Work"
  },
  {
    id: "motion",
    title: "Motion Graphics",
    subtitle: "Reels, explainer videos, brand films",
    icon: Video,
    colSpan: "col-span-1 md:col-span-2",
    theme: "from-orange-500/10 to-transparent",
    description: (
      <div className="space-y-4">
        <p>Motion brings ideas to life. It turns stories into experiences and helps brands connect in ways static visuals simply cannot. At Adwants, we create motion graphics that blend creativity, clarity, and storytelling to make your message unforgettable. As a leading creative and digital marketing agency in Chennai, we craft animations and visual narratives that move both screens and minds.</p>
        <p>Every project begins with a clear purpose. Whether it is a social media reel, explainer video, animated banner, or brand film, we design visuals that are not just beautiful but meaningful. Our motion graphics team combines design, rhythm, and sound to deliver seamless storytelling that captures attention within seconds.</p>
        <p>In the fast-paced digital space, audiences scroll quickly. Our goal is to make them stop, watch, and feel. We create visuals that elevate your brand identity, reinforce your message, and drive engagement. By aligning each motion graphic with your larger brand strategy, we ensure every frame contributes to consistent communication.</p>
        <p>We collaborate closely with our digital marketing and advertising teams to integrate motion graphics into campaigns for maximum impact. From product launches and festive campaigns to corporate storytelling and brand explainers, our work enhances both creativity and performance.</p>
        <p>Motion graphics also help brands simplify complex ideas and make them easy to understand. Whether you are explaining a service, introducing a new product, or sharing your story, we turn information into inspiration through movement and design.</p>
        <p>As a marketing agency in Chennai with expertise across content, design, and strategy, Adwants ensures that your brand stays dynamic and engaging across every platform. Each animation we create is built with intention, designed to be shared, and made to be remembered.</p>
        <p>If you are looking for a digital marketing company near you that transforms visuals into impactful stories, Adwants is where creativity and motion work together to make brands come alive.</p>
      </div>
    ),
    cta: "View Our Work"
  },
  {
    id: "influencer",
    title: "Influencer Marketing",
    subtitle: "Partnerships, campaign management",
    icon: Users,
    colSpan: "col-span-1",
    theme: "from-emerald-500/10 to-transparent",
    description: (
      <div className="space-y-4">
        <p>In today’s digital-first world, people trust people more than ads. At Adwants, we build authentic connections between brands and audiences through influencer marketing that feels real, relevant, and relatable. As a full-service digital marketing and advertising agency in Chennai, we help brands collaborate with creators who bring credibility, creativity, and conversation to every campaign.</p>
        <p>Our process begins with strategy. We understand your audience, identify your goals, and curate influencer partnerships that align with your brand personality. From micro and nano influencers to top-tier content creators and celebrities, we find voices that genuinely resonate with your target audience.</p>
        <p>We manage every stage of the influencer marketing journey, including strategy development, influencer shortlisting, campaign management, content approvals, and performance tracking. Each collaboration is guided by a clear message and a measurable objective. The goal is not just reach but real engagement that drives awareness, trust, and conversions.</p>
        <p>As a social media marketing agency, we integrate influencer campaigns into larger digital strategies. This creates synergy between organic storytelling and paid promotions, ensuring consistent brand communication across all platforms. Whether it is a festive campaign, product launch, or brand awareness initiative, we make sure every post and story contributes to a cohesive narrative.</p>
        <p>We also focus on transparency and results. Using detailed analytics, we measure impressions, engagement rates, and ROI to refine strategies and improve performance with every campaign.</p>
        <p>At Adwants, influencer marketing is not about chasing trends. It is about creating partnerships that move culture, start conversations, and shape perception. We connect your brand with voices that inspire action and create impact.</p>
        <p>If you are looking for an influencer marketing agency in Chennai or a digital marketing company near you that can make your brand part of real conversations, Adwants brings together strategy, creativity, and authenticity to make your brand heard by the right people.</p>
      </div>
    ),
    cta: "View Our Work"
  },
  {
    id: "web",
    title: "Web Design & Development",
    subtitle: "UI/UX, SEO, CMS integration",
    icon: Code2,
    colSpan: "col-span-1",
    theme: "from-teal-500/10 to-transparent",
    description: (
      <div className="space-y-4">
        <p>Your website is often the first impression your brand makes. At Adwants, we believe it should be memorable, functional, and built to perform. As a leading web design and development company in Chennai, we create digital experiences that combine aesthetics, technology, and strategy to help your brand connect, engage, and grow.</p>
        <p>Our process begins with understanding your audience and objectives. We map user journeys, design intuitive interfaces, and develop fast, responsive websites that look great on every device. Whether it is a corporate website, e-commerce platform, or campaign microsite, we ensure each project reflects your brand’s personality while achieving measurable business goals.</p>
        <p>We design with intention. Every color, font, and layout is chosen to enhance usability and brand recall. Our developers use the latest tools and frameworks to build secure, scalable, and SEO-friendly websites that perform beautifully. We also integrate analytics, automation, and content management systems to make site maintenance simple and efficient.</p>
        <p>As a creative and digital marketing agency, we view websites as living ecosystems that evolve with your brand. We collaborate with our strategy and content teams to align messaging, design, and performance into one seamless experience. From landing pages that convert to product galleries that inspire, every page is optimized for engagement and growth.</p>
        <p>We also ensure your website performs well across search engines and devices. With clean code, optimized content, and strong technical SEO, we make it easy for customers to find and trust your brand online.</p>
        <p>If you are searching for a web design company near you that values creativity as much as performance, Adwants delivers both. We build digital homes for brands that look beautiful, load fast, and deliver real results. With Adwants, your website becomes more than an address. It becomes a destination.</p>
      </div>
    ),
    cta: "View Our Work"
  },
  {
    id: "performance",
    title: "Performance Marketing",
    subtitle: "Data-driven growth, conversion optimization",
    icon: TrendingUp,
    colSpan: "col-span-1",
    theme: "from-yellow-500/10 to-transparent",
    description: (
      <div className="space-y-4">
        <p>At Adwants, we believe marketing should deliver measurable results, not just visibility. As a leading performance marketing agency in Chennai, we combine data, creativity, and technology to turn every click into a meaningful outcome. Our goal is to help your brand grow smarter, faster, and more efficiently across all digital platforms.</p>
        <p>We start with a clear strategy built around your business objectives. Whether your focus is lead generation, sales, or awareness, we tailor campaigns that drive tangible growth. Our expertise covers the entire funnel, from audience targeting and ad design to tracking, optimization, and reporting.</p>
        <p>Our team manages paid campaigns across Google, Meta, YouTube, and e-commerce platforms, ensuring that every rupee spent contributes directly to measurable performance. We use advanced analytics to understand user behavior, optimize ad spend, and continually improve conversion rates. Every campaign is tracked, tested, and refined to deliver better results over time.</p>
        <p>As a full-service digital marketing and advertising agency, we integrate performance marketing with brand strategy and creative storytelling. This ensures that while your campaigns convert, they also remain consistent with your brand voice and values. We build data-driven strategies that balance creativity and precision, turning attention into action and awareness into loyalty.</p>
        <p>Our approach is transparent and accountable. We share detailed insights and performance reports, allowing you to see the direct impact of your investment. Whether you are an emerging startup or an established brand, our campaigns are designed to scale with your goals.</p>
        <p>If you are looking for a digital marketing company near you that can deliver both numbers and narratives, Adwants offers the expertise to make your marketing work harder. We do not just run ads; we engineer growth through intelligent, results-driven performance strategies that keep your brand ahead in a competitive market.</p>
      </div>
    ),
    cta: "View Our Work"
  },
  {
    id: "orm",
    title: "Online Reputation Management",
    subtitle: "Monitoring, sentiment control",
    icon: ShieldAlert,
    colSpan: "col-span-1 md:col-span-2",
    theme: "from-rose-500/10 to-transparent",
    description: (
      <div className="space-y-4">
        <p>Your brand’s reputation is your most valuable asset. In a digital world where conversations happen every second, managing that reputation with care and consistency is essential. At Adwants, we specialize in online reputation management, helping brands build trust, credibility, and confidence across platforms.</p>
        <p>As a full-service digital marketing agency in Chennai, we monitor, manage, and protect your online image through real-time insights and strategic communication. From customer reviews and media mentions to social comments and influencer discussions, we track what people say about your brand and help you stay in control of the narrative.</p>
        <p>Our ORM process begins with a thorough audit of your digital footprint. We identify positive opportunities and areas that need improvement, then design a strategy that strengthens your reputation. Whether it is boosting brand sentiment, addressing negative feedback, or improving search visibility, our team works to ensure that your audience always sees the best version of your brand.</p>
        <p>We combine proactive engagement with smart response management. Our team monitors key digital touchpoints, responds to queries, and resolves issues promptly while maintaining your brand tone and professionalism. This helps turn customer concerns into opportunities for connection and trust-building.</p>
        <p>As a marketing and advertising agency, we know reputation extends beyond social media. That is why we work across channels including Google reviews, news portals, and online forums to safeguard your brand’s credibility. We also optimize your owned content to ensure positive stories rank higher on search engines.</p>
        <p>At Adwants, ORM is not only about crisis control but also about creating long-term brand equity. We help brands stay visible, trusted, and admired by the people who matter most.</p>
        <p>If you are searching for a digital marketing company near you that can manage, enhance, and protect your online presence, Adwants offers the experience, strategy, and attention to detail needed to keep your reputation strong.</p>
      </div>
    ),
    cta: "View Our Work"
  },
  {
    id: "seo",
    title: "Search Engine Optimization",
    subtitle: "Visibility, keyword optimization",
    icon: Search,
    colSpan: "col-span-1 md:col-span-2",
    theme: "from-lime-500/10 to-transparent",
    description: (
      <div className="space-y-4">
        <p>Visibility is the first step toward credibility. At Adwants, we make sure your brand is easy to find, relevant to searchers, and optimized for long-term growth. As a trusted SEO company in Chennai, we help businesses climb search rankings through a mix of strategy, content, and technology that works together to deliver measurable results.</p>
        <p>Our SEO process begins with understanding your goals and audience. We conduct comprehensive keyword research, competitor analysis, and technical audits to uncover the best opportunities for growth. Using these insights, we create a customized SEO plan that improves your website’s visibility and helps your brand appear where your customers are searching.</p>
        <p>We optimize every layer of your online presence. From on-page SEO elements such as titles, metadata, and internal linking to off-page efforts like backlinks and content distribution, we ensure your website follows best practices that drive organic traffic. Our focus is on both quick wins and sustainable, long-term success.</p>
        <p>As a digital marketing and advertising agency, we integrate SEO with creative storytelling. High-performing keywords are blended into engaging blogs, product pages, and landing content that informs, entertains, and converts. We make sure your brand ranks high not just on algorithms but also in audience memory.</p>
        <p>We also enhance your local presence with location-based optimization. Whether you want to reach audiences searching for a marketing agency near me or expand nationally, our SEO services are designed to make your brand discoverable and trusted everywhere.</p>
        <p>At Adwants, we measure success through performance. Detailed analytics, regular reports, and ongoing optimization keep your website ahead of trends and competition.</p>
        <p>If you are looking for an experienced digital marketing agency in Chennai that can make your brand visible, credible, and future-ready, Adwants is your partner for sustainable search success. We help you rise in rankings and stay there.</p>
      </div>
    ),
    cta: "View Our Work"
  },
  {
    id: "tvc",
    title: "TVC Scripting",
    subtitle: "Concept to storyboarding to delivery",
    icon: PenTool,
    colSpan: "col-span-1 md:col-span-2",
    theme: "from-cyan-500/10 to-transparent",
    description: (
      <div className="space-y-4">
        <p>Every great film begins with a great idea, and every great idea begins with the right words. At Adwants, we believe that a powerful script is the foundation of impactful storytelling. As a creative advertising and marketing agency in Chennai, we craft television and digital film scripts that balance emotion, clarity, and brand strategy to create stories that stay in minds and hearts.</p>
        <p>Our process begins with understanding your brand’s essence and communication goal. We dive deep into your audience’s world to uncover the insights that matter most. From there, our writers and strategists work together to shape narratives that are simple, strong, and emotionally resonant. Whether it is a thirty-second TVC, a corporate film, or a digital video series, every script is written to connect, inspire, and drive action.</p>
        <p>At Adwants, we do not just write lines; we create moments that move people. Our scripts are guided by storytelling principles that ensure each scene carries meaning and purpose. We focus on balancing creative originality with brand positioning so that your message feels both entertaining and authentic.</p>
        <p>As a branding and creative agency, we collaborate closely with directors, producers, and design teams to maintain consistency across writing, visuals, and tone. From conceptual storytelling to final delivery, we make sure your brand voice remains clear and compelling.</p>
        <p>Our experience spans multiple industries, giving us the versatility to craft scripts for lifestyle, technology, education, hospitality, and consumer brands. Each story is built to evoke emotion, reflect truth, and leave a lasting impression.</p>
        <p>If you are searching for a TVC scripting company or an advertising agency in Chennai that understands both strategy and storytelling, Adwants is your creative partner. We transform ideas into films that not only promote but also provoke thought, ensuring your message connects with audiences long after the screen fades to black.</p>
      </div>
    ),
    cta: "View Our Work"
  }
];

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState<typeof servicesData[0] | null>(null);

  const handleServiceSelect = (service: typeof servicesData[0] | null) => {
    setSelectedService(service);
    if (service) {
      window.history.pushState(null, "", `/services/${service.id}`);
    } else {
      window.history.pushState(null, "", `/services`);
    }
  };

  // Sync URL to state
  useEffect(() => {
    const handleUrlChange = () => {
      const parts = window.location.pathname.split('/').filter(Boolean);
      if (parts[0] === 'services' && parts[1]) {
        const matched = servicesData.find(s => s.id === parts[1]);
        if (matched) setSelectedService(matched);
      } else if (parts[0] === 'services' && !parts[1]) {
        setSelectedService(null);
      }
    };
    
    // Check initial match
    handleUrlChange();

    // Listen to changes (e.g. back/forward, or App.tsx routing)
    window.addEventListener('popstate', handleUrlChange);
    return () => window.removeEventListener('popstate', handleUrlChange);
  }, []);

  // Disable body scroll when modal is open
  useEffect(() => {
    if (selectedService) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => { document.body.style.overflow = "auto"; };
  }, [selectedService]);

  return (
    <main className="bg-adwants-white min-h-screen relative overflow-hidden select-none">
      
      {/* 
        The background grid scales down and blurs beautifully when a service is selected.
        This provides a highly premium 3D depth effect (like iOS folders).
      */}
      <motion.div 
        animate={{ 
          scale: selectedService ? 0.96 : 1, 
          opacity: selectedService ? 0.4 : 1,
          filter: selectedService ? "blur(12px)" : "blur(0px)" 
        }}
        transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
        className="pt-20 pb-14 sm:pt-24 sm:pb-20 lg:pt-32 px-4 sm:px-6 md:px-12 lg:px-20 max-w-screen-2xl mx-auto min-h-screen w-full relative z-10"
      >
        {/* Dynamic Header */}
        <div className="mb-10 sm:mb-16 md:mb-24 flex flex-col md:flex-row justify-between items-start md:items-end gap-4 sm:gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-[5.5rem] font-bold uppercase tracking-tighter leading-[0.9] text-adwants-black">
              our <span className="font-serif italic font-light text-adwants-red normal-case tracking-normal">arsenal</span>
            </h1>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-adwants-black/60 uppercase tracking-[0.2em] text-xs font-bold md:max-w-xs md:text-right leading-relaxed"
          >
            Everything your brand needs. <br /> Nothing it doesn’t.
          </motion.p>
        </div>

        {/* Bento Grid layout */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { 
              opacity: 1,
              transition: { staggerChildren: 0.08 }
            }
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5"
        >
          {servicesData.map((service, idx) => {
            const Icon = service.icon;
            
            const cardThemes = [
              { bg: "bg-[#e0f2fe]/85", border: "border-white/60", icon: "text-[#0ea5e9]" }, // sky
              { bg: "bg-[#fce7f3]/85", border: "border-white/60", icon: "text-[#f43f5e]" }, // rose
              { bg: "bg-[#d1fae5]/85", border: "border-white/60", icon: "text-[#10b981]" }, // emerald
              { bg: "bg-[#f3e8ff]/85", border: "border-white/60", icon: "text-[#a855f7]" }, // purple
              { bg: "bg-[#ffedd5]/85", border: "border-white/60", icon: "text-[#f97316]" }, // orange
              { bg: "bg-[#cffafe]/85", border: "border-white/60", icon: "text-[#06b6d4]" }, // cyan
              { bg: "bg-[#fef3c7]/85", border: "border-white/60", icon: "text-[#eab308]" }, // amber
              { bg: "bg-[#fee2e2]/85", border: "border-white/60", icon: "text-[#ef4444]" }, // red
              { bg: "bg-[#dbeafe]/85", border: "border-white/60", icon: "text-[#3b82f6]" }, // blue
              { bg: "bg-[#ecfccb]/85", border: "border-white/60", icon: "text-[#84cc16]" }, // lime
              { bg: "bg-[#e0e7ff]/85", border: "border-white/60", icon: "text-[#6366f1]" }  // indigo
            ];
            
            const theme = cardThemes[idx % cardThemes.length];
            
            return (
              <motion.div
                key={service.id}
                variants={{
                  hidden: { opacity: 0, scale: 0.95, y: 20 },
                  visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", bounce: 0.4 } }
                }}
                onClick={() => handleServiceSelect(service)}
                className={`${service.colSpan} cursor-pointer group relative rounded-2xl sm:rounded-[2.5rem] overflow-hidden ${theme.bg} ${theme.border} border backdrop-blur-2xl hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-500 min-h-[200px] sm:min-h-[260px] ${!service.colSpan.includes("2") ? "aspect-auto sm:aspect-square" : ""}`}
              >
                {/* Massive Watermark Icon */}
                <Icon 
                  strokeWidth={1} 
                  className={`absolute -bottom-16 -right-16 w-72 h-72 opacity-[0.06] ${theme.icon} group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-700 pointer-events-none`} 
                />

                <div className="relative h-full p-5 sm:p-6 md:p-8 flex flex-col justify-between z-10 w-full">
                  {/* Top Bar: Icon */}
                  <div className="flex justify-between items-start">
                    <div className={`w-11 h-11 sm:w-14 sm:h-14 rounded-[1rem] sm:rounded-[1.25rem] bg-white/90 shadow-[0_8px_16px_rgba(0,0,0,0.04)] flex items-center justify-center ${theme.icon} group-hover:scale-110 transition-transform duration-500`}>
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6 stroke-[1.5]" />
                    </div>
                  </div>

                  {/* Title Area */}
                  <div className="mt-6 sm:mt-12 w-full">
                    <h3 className="text-xl sm:text-2xl md:text-[1.75rem] font-serif font-medium text-adwants-black tracking-tight mb-2 sm:mb-3">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm md:text-base font-light text-adwants-black/60 leading-relaxed md:max-w-[85%]">
                      {service.subtitle}
                    </p>
                  </div>

                  {/* CTA Button at bottom of card */}
                  <div className="mt-4 sm:mt-6 transition-all duration-500">
                    <span className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-adwants-red group-hover:gap-3 transition-all duration-300">
                      {service.cta} <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>

      {/* Expanded Modal (Overlay logic without layoutId bugs) */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 md:p-8 lg:p-12 pointer-events-none">
            
            {/* Soft transparent backing overlay since gallery shifts back and blurs */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 cursor-pointer pointer-events-auto bg-white/30"
              onClick={() => handleServiceSelect(null)}
            />

            {/* Floating Global Close Button */}
            <motion.button 
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{ duration: 0.5, ease: "backOut", delay: 0.1 }}
              onClick={() => handleServiceSelect(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 md:top-10 md:right-12 xl:top-12 xl:right-16 z-[110] w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-white shadow-[0_10px_30px_rgba(0,0,0,0.15)] flex items-center justify-center text-adwants-black hover:text-white hover:bg-adwants-red border border-adwants-black/5 transition-colors duration-300 pointer-events-auto group"
            >
              <X className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
            </motion.button>

            {/* Modal Container */}
            <motion.div
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.95 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} // Flawless Apple-like spring curve
              className="w-full max-w-6xl max-h-[90vh] bg-white border border-adwants-black/10 rounded-2xl sm:rounded-[2.5rem] md:rounded-[3rem] overflow-hidden flex flex-col lg:flex-row pointer-events-auto relative shadow-[0_40px_100px_-20px_rgba(0,0,0,0.15)]"
            >
              {/* Vibrant Accent Gradient Background matching the theme */}
              <div className={`absolute top-0 left-0 w-full lg:w-1/2 h-full bg-gradient-to-br ${selectedService.theme} opacity-30 pointer-events-none`} />

              {/* Left Side: Hero Info */}
              <div className="w-full lg:w-1/2 p-5 sm:p-8 md:p-12 lg:p-16 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-adwants-black/5 relative z-10 shrink-0 bg-white/50 backdrop-blur-sm">
                <div>
                  <div className="mb-6 sm:mb-10 w-fit">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full border border-adwants-red/30 bg-white flex items-center justify-center shadow-[0_10px_30px_rgba(214,37,69,0.15)]">
                      <selectedService.icon className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-adwants-red" />
                    </div>
                  </div>
                  
                  <div>
                    <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-bold uppercase tracking-tighter text-adwants-black leading-[0.9] mb-3 sm:mb-4 break-words hyphens-auto">
                      {selectedService.title}
                    </h2>
                    <p className="text-base sm:text-lg md:text-xl font-serif italic text-adwants-red">
                      {selectedService.subtitle}
                    </p>
                  </div>
                </div>

                <motion.a
                  href="/work"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="hidden lg:flex w-fit items-center gap-3 px-8 py-4 rounded-full bg-adwants-black text-white font-bold uppercase tracking-widest text-sm hover:bg-adwants-red transition-colors duration-300 shadow-xl mt-12 group"
                >
                  {selectedService.cta}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.a>
              </div>

              {/* Right Side: Scrollable Long Description Content */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="w-full lg:w-1/2 p-5 sm:p-8 md:p-12 lg:p-16 overflow-y-auto custom-scrollbar relative bg-white"
              >
                <style>{`
                  .custom-scrollbar::-webkit-scrollbar { display: none; }
                  .custom-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
                `}</style>

                <div className="prose prose-base sm:prose-lg md:prose-xl font-light text-adwants-black/70 max-w-none leading-relaxed">
                  {selectedService.description}
                </div>

                {/* Mobile CTA */}
                <div className="mt-8 lg:hidden block">
                  <motion.a
                    href="/work"
                    className="w-full flex justify-center items-center gap-3 px-8 py-4 rounded-full bg-adwants-red text-white font-bold uppercase tracking-widest text-sm hover:bg-adwants-red/80 transition-colors shadow-xl group"
                  >
                    {selectedService.cta}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </motion.a>
                </div>
              </motion.div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
