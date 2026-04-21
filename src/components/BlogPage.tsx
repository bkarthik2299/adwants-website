import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { BLOG_POSTS } from "../data/blogs";

export default function BlogPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div ref={containerRef} className="bg-adwants-white min-h-screen w-full font-sans pb-24">
      {/* Hero Section */}
      <div className="pt-20 pb-14 sm:pt-24 sm:pb-16 lg:pt-32 px-4 sm:px-6 md:px-12 lg:px-20 max-w-screen-2xl mx-auto w-full relative z-10 border-b border-adwants-black/5">
        <div className="mb-10 sm:mb-16 md:mb-24 flex flex-col md:flex-row justify-between items-start md:items-end gap-4 sm:gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ y, opacity }}
          >
            <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-[5.5rem] font-bold uppercase tracking-tighter leading-[0.9] text-adwants-black">
              Our <span className="font-serif italic font-light text-adwants-red normal-case tracking-normal">Blogs</span>
            </h1>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-adwants-black/60 uppercase tracking-[0.2em] text-xs font-bold md:max-w-xs md:text-right leading-relaxed"
          >
            A collection of stories, news, and perspectives from our team.
          </motion.p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="px-4 sm:px-6 md:px-12 lg:px-20 max-w-screen-2xl mx-auto w-full pt-8 sm:pt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16">
          {BLOG_POSTS.map((post, index) => (
            <motion.a
              href={`/blog/${post.slug}`}
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group flex flex-col"
            >
              {/* Image Container */}
              <div className="w-full relative overflow-hidden aspect-[4/3] mb-6 bg-adwants-black/5">
                <img 
                  src={post.img} 
                  alt={post.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                />
              </div>
              
              {/* Meta */}
              <div className="flex gap-4 items-center mb-4 text-xs font-bold uppercase tracking-widest text-adwants-black/40">
                <span className="text-adwants-red">{post.category}</span>
                <span>•</span>
                <span>{post.readTime} read</span>
              </div>
              
              {/* Title */}
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tight leading-[1.1] text-adwants-black mb-4 group-hover:text-adwants-red transition-colors duration-300">
                {post.title}
              </h3>
              
              {/* Excerpt */}
              <p className="text-adwants-black/60 text-lg font-light leading-relaxed mb-6">
                {post.excerpt}
              </p>
              
              {/* Footer / Link */}
              <div className="mt-auto flex items-center justify-between border-t border-adwants-black/10 pt-4">
                <span className="text-sm font-medium text-adwants-black/50">{post.date}</span>
                <span className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 group-hover:text-adwants-red transition-colors">
                  Read Article <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  );
}
