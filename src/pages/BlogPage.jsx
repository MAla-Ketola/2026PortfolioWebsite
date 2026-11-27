import React from "react";
import { motion } from "framer-motion";
import { getAllPosts } from "../lib/posts";
import Footer from "../components/Footer";

const palette = [
  "#25E995",
  "#F087FE",
  "#8C52FD",
  "#FED814",
  "#01D6FB",
  "#F844C2",
];

const buttonBorderColors = ["#F844C2", "#F087FE", "#FED814"];

const gradientBorderStyle = {
  background: `
    linear-gradient(#1a1a1a, #1a1a1a) padding-box,
    linear-gradient(150deg, ${buttonBorderColors.join(", ")}) border-box
  `,
  border: "2px solid transparent",
  borderRadius: "9999px",
};

const GlowButton = ({ href, children }) => (
  <a
    href={href}
    style={gradientBorderStyle}
    className="group inline-flex items-center justify-center px-5 py-2.5 shadow-xl transition-all duration-200 transform-gpu hover:opacity-90 active:opacity-80 hover:-translate-y-0.5 cursor-pointer"
  >
    <span className="font-bold text-white text-sm tracking-wide group-hover:opacity-80 transition-opacity">
      {children}
    </span>
  </a>
);

const formatDate = (dateStr) => {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const PostCard = ({ index, slug, title, date, excerpt, tags }) => {
  const accent = palette[index % palette.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.08 }}
      className="bg-black rounded-[20px] border border-white/10 overflow-hidden flex flex-col shadow-xl p-5 gap-4"
    >
      <div className="w-10 h-1.5 rounded-full" style={{ backgroundColor: accent }} />

      <div>
        <p className="text-xs font-mono uppercase tracking-wider text-white/50 mb-2">
          {formatDate(date)}
        </p>
        <h3
          className="font-black text-2xl text-white uppercase tracking-tighter leading-[0.9] break-words"
          style={{ fontFamily: "'Milkyway', sans-serif" }}
        >
          {title}
        </h3>
      </div>

      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, i) => (
            <div
              key={`${slug}-${tag}`}
              className="flex items-center gap-1.5 bg-[#1C1C21] px-3 py-1.5 rounded-lg border border-white/5"
            >
              <span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: palette[i % palette.length] }}
              />
              <span className="text-xs font-bold text-gray-300 uppercase tracking-wider">
                {tag}
              </span>
            </div>
          ))}
        </div>
      )}

      <p className="text-gray-400 text-sm leading-relaxed flex-1">{excerpt}</p>

      <div className="mt-auto pt-2">
        <GlowButton href={`/blog/${slug}`}>READ</GlowButton>
      </div>
    </motion.div>
  );
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <main className="relative z-10 min-h-screen bg-black pt-28 pb-20 px-4 sm:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto"
        >
          <div className="mb-12">
            <a
              href="/"
              className="inline-flex items-center gap-2 text-white/50 hover:text-white text-sm font-bold uppercase tracking-widest transition-colors mb-8"
            >
              <span>←</span> Back
            </a>
            <h1
              className="font-black text-[12vw] sm:text-[10vw] lg:text-[8vw] text-white uppercase tracking-tighter leading-[0.9] text-center"
              style={{ fontFamily: "'Milkyway', sans-serif", textShadow: "4px 4px 0 #F087FE" }}
            >
              Blog
            </h1>
            <p className="text-gray-400 text-lg mt-4 text-center">
              {posts.length} {posts.length === 1 ? "post" : "posts"}
            </p>
          </div>

          {posts.length === 0 ? (
            <p className="text-center text-gray-400">No posts yet — check back soon.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {posts.map((post, index) => (
                <PostCard key={post.slug} index={index} {...post} />
              ))}
            </div>
          )}
        </motion.div>
      </main>
      <Footer />
    </>
  );
}
