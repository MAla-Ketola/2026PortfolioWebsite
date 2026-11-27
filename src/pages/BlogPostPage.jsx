import React from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import { getPostBySlug } from "../lib/posts";
import Footer from "../components/Footer";

const palette = [
  "#25E995",
  "#F087FE",
  "#8C52FD",
  "#FED814",
  "#01D6FB",
  "#F844C2",
];

const childrenToText = (children) =>
  Array.isArray(children)
    ? children.map((c) => (typeof c === "string" ? c : "")).join("")
    : typeof children === "string"
    ? children
    : "";

const accentFor = (text) => {
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    hash = (hash << 5) - hash + text.charCodeAt(i);
    hash |= 0;
  }
  return palette[Math.abs(hash) % palette.length];
};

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

const markdownComponents = {
  h1: ({ children }) => (
    <h2
      className="font-black text-3xl sm:text-4xl text-white uppercase tracking-tighter leading-[0.95] mt-10 mb-4"
      style={{ fontFamily: "'Milkyway', sans-serif" }}
    >
      {children}
    </h2>
  ),
  h2: ({ children }) => {
    const text = childrenToText(children);
    const accent = accentFor(text);
    const stepMatch = text.match(/^Step (\d+):\s*(.+)$/i);
    return (
      <div className="mt-14 mb-6">
        {stepMatch ? (
          <p
            className="text-sm uppercase tracking-widest font-bold mb-1"
            style={{ color: accent }}
          >
            Step {stepMatch[1]}
          </p>
        ) : (
          <div className="w-10 h-1.5 rounded-full mb-3" style={{ backgroundColor: accent }} />
        )}
        <h3
          className="font-black text-2xl sm:text-3xl text-white uppercase tracking-tighter leading-[0.95]"
          style={{ fontFamily: "'Milkyway', sans-serif" }}
        >
          {stepMatch ? stepMatch[2] : children}
        </h3>
      </div>
    );
  },
  h3: ({ children }) => {
    const accent = accentFor(childrenToText(children));
    return (
      <div className="mt-8 mb-3">
        <div className="w-8 h-1 rounded-full mb-2" style={{ backgroundColor: accent }} />
        <h4
          className="font-black text-xl sm:text-2xl text-white uppercase tracking-tight leading-tight"
          style={{ fontFamily: "'Milkyway', sans-serif" }}
        >
          {children}
        </h4>
      </div>
    );
  },
  p: ({ children }) => (
    <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-5">{children}</p>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-[#F844C2] hover:text-[#F087FE] underline underline-offset-2 transition-colors"
    >
      {children}
    </a>
  ),
  ul: ({ children }) => (
    <ul className="list-disc list-inside text-gray-300 text-base sm:text-lg leading-relaxed mb-5 space-y-1.5">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal list-inside text-gray-300 text-base sm:text-lg leading-relaxed mb-5 space-y-1.5">
      {children}
    </ol>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-[#F844C2] pl-4 italic text-gray-400 my-6">
      {children}
    </blockquote>
  ),
  code: ({ inline, children }) =>
    inline ? (
      <code className="bg-[#1C1C21] text-[#01D6FB] px-1.5 py-0.5 rounded text-sm font-mono">
        {children}
      </code>
    ) : (
      <code className="block bg-[#1C1C21] text-gray-200 p-4 rounded-xl text-sm font-mono overflow-x-auto">
        {children}
      </code>
    ),
  pre: ({ children }) => <pre className="mb-6">{children}</pre>,
  hr: () => <hr className="border-white/10 my-10" />,
  img: ({ src, alt }) => (
    <img src={src} alt={alt} className="rounded-2xl w-full my-6" />
  ),
};

const NotFound = () => (
  <main className="relative z-10 min-h-screen bg-black pt-28 pb-20 px-4 sm:px-8 lg:px-16 flex flex-col items-center justify-center text-center">
    <h1
      className="font-black text-[10vw] sm:text-6xl text-white uppercase tracking-tighter mb-4"
      style={{ fontFamily: "'Milkyway', sans-serif" }}
    >
      Post not found
    </h1>
    <a
      href="/blog"
      className="inline-flex items-center gap-2 text-white/50 hover:text-white text-sm font-bold uppercase tracking-widest transition-colors mt-4"
    >
      <span>←</span> Back to Blog
    </a>
  </main>
);

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = getPostBySlug(slug);

  if (!post) return <NotFound />;

  return (
    <>
      <main className="relative z-10 min-h-screen bg-black pt-28 pb-20 px-4 sm:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <a
            href="/blog"
            className="inline-flex items-center gap-2 text-white/50 hover:text-white text-sm font-bold uppercase tracking-widest transition-colors mb-8"
          >
            <span>←</span> Back to Blog
          </a>

          <p className="text-xs font-mono uppercase tracking-wider text-white/50 mb-3">
            {formatDate(post.date)}
          </p>

          <h1
            className="font-black text-[9vw] sm:text-5xl lg:text-6xl text-white uppercase tracking-tighter leading-[0.9] mb-6"
            style={{ fontFamily: "'Milkyway', sans-serif", textShadow: "4px 4px 0 #F087FE" }}
          >
            {post.title}
          </h1>

          {post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-10">
              {post.tags.map((tag, i) => (
                <div
                  key={tag}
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

          <article>
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeRaw]}
              components={markdownComponents}
            >
              {post.body}
            </ReactMarkdown>
          </article>
        </motion.div>
      </main>
      <Footer />
    </>
  );
}
