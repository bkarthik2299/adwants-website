import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { BLOG_POSTS } from "../data/blogs";

export default function BlogArticlePage() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Extract slug from URL manually since we are not using react-router
  const slug = window.location.pathname.replace("/blog/", "");
  const post = BLOG_POSTS.find(p => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [copied, setCopied] = useState(false);

  const handleShareTwitter = () => {
    if (!post) return;
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(`" ${post.title} " by Adwants`);
    window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, "_blank");
  };

  const handleShareLinkedIn = () => {
    if (!post) return;
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, "_blank");
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-adwants-white">
        <h1 className="text-4xl font-bold uppercase tracking-tighter">Article Not Found</h1>
        <a href="/blog" className="mt-6 text-adwants-red font-bold uppercase tracking-widest text-sm hover:underline">
          Return to Blog
        </a>
      </div>
    );
  }

  return (
    <div className="bg-adwants-white min-h-screen w-full font-sans pt-20 sm:pt-28 pb-24">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-adwants-red origin-left z-50 pointer-events-none"
        style={{ scaleX }}
      />

      {/* Back Button */}
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 md:px-12 lg:px-16 mb-8 w-full relative z-20">
        <a 
          href="/blog" 
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-adwants-black/50 hover:text-adwants-red transition-colors border border-adwants-black/10 hover:border-adwants-red/30 px-4 py-2 rounded-full"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Blogs
        </a>
      </div>

      {/* Article Header */}
      <header className="max-w-screen-xl mx-auto w-full px-4 sm:px-6 md:px-12 lg:px-16 relative z-10 mb-12 sm:mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
          <div className="lg:col-span-9">
            <div className="flex flex-wrap gap-3 sm:gap-4 items-center mb-6 text-xs sm:text-sm font-bold uppercase tracking-widest text-adwants-black/60">
              <span className="text-adwants-red bg-adwants-red/10 px-3 py-1 rounded-full">{post.category}</span>
              <span className="hidden sm:inline">•</span>
              <span>{post.readTime} read</span>
              <span className="hidden sm:inline">•</span>
              <span>{post.date}</span>
            </div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tighter uppercase leading-[0.9] text-adwants-black"
            >
              {post.title}
            </motion.h1>
          </div>
        </div>
      </header>

      {/* Featured Cover Image */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="max-w-screen-xl mx-auto px-4 sm:px-6 md:px-12 lg:px-16 mb-16 sm:mb-24"
      >
        <div className="w-full aspect-[16/9] sm:aspect-[21/9] bg-adwants-black/5 overflow-hidden">
          <img 
            src={post.img} 
            alt={post.title}
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
          />
        </div>
      </motion.div>

      {/* Article Grid Content */}
      <div className="max-w-screen-xl mx-auto w-full px-4 sm:px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 lg:gap-24 items-start">
          
          {/* Author Sidebar - Sticky */}
          <div className="lg:col-span-3 order-2 lg:order-1 lg:sticky lg:top-32 border-t border-adwants-black/10 pt-8 lg:border-t-0 lg:pt-0">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center lg:items-start gap-4 lg:flex-col lg:gap-6"
            >
              <div className="flex gap-4 items-center">
                <div className="w-14 h-14 bg-adwants-red text-white flex items-center justify-center rounded-full font-serif italic text-2xl">
                  {post.author[0]}
                </div>
                <div>
                  <div className="font-bold text-[15px] uppercase tracking-wide">{post.author}</div>
                  <div className="font-serif italic text-sm text-adwants-black/60">{post.authorRole}</div>
                </div>
              </div>

              <div className="hidden lg:block border-t border-adwants-black/10 w-full my-2" />
              
              <div className="ml-auto lg:ml-0 flex lg:flex-col gap-4 lg:gap-3">
                <div className="text-adwants-black/40 text-xs font-bold uppercase tracking-widest hidden lg:block mb-2">
                  Share Blog
                </div>
                <button onClick={handleShareTwitter} className="text-xs font-bold uppercase tracking-widest text-adwants-black/70 hover:text-adwants-red transition-colors text-left">Twitter</button>
                <button onClick={handleShareLinkedIn} className="text-xs font-bold uppercase tracking-widest text-adwants-black/70 hover:text-adwants-red transition-colors text-left">LinkedIn</button>
                <button onClick={handleCopyLink} className="text-xs font-bold uppercase tracking-widest text-adwants-black/70 hover:text-adwants-red transition-colors text-left">
                  {copied ? "Copied!" : "Copy Link"}
                </button>
              </div>
            </motion.div>
          </div>

          {/* Main Article Content */}
          <div className="lg:col-span-9 order-1 lg:order-2 text-lg sm:text-xl lg:text-[22px] leading-[1.8] font-light text-adwants-black/80">
            <style>{`
              .prose-custom p {
                margin-bottom: 2.5rem;
                line-height: inherit;
              }
              .prose-custom h2 {
                font-size: 2.5rem;
                font-weight: 700;
                margin-top: 4rem;
                margin-bottom: 1.5rem;
                text-transform: uppercase;
                letter-spacing: -0.04em;
                line-height: 1.1;
                color: #1a1a1a;
              }
              @media (max-width: 768px) {
                .prose-custom h2 {
                  font-size: 1.75rem;
                  margin-top: 3rem;
                }
              }
              .prose-custom blockquote {
                border-left: 4px solid #D62545;
                padding-left: 1.5rem;
                margin: 3.5rem 0;
                font-family: ui-serif, Georgia, Cambria, "Times New Roman", Times, serif;
                font-style: italic;
                font-size: 1.75rem;
                line-height: 1.4;
                color: #1a1a1a;
              }
            `}</style>
            
            <motion.article 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="prose-custom"
              dangerouslySetInnerHTML={{ __html: post.content }} 
            />
          </div>
        </div>
      </div>
    </div>
  );
}
