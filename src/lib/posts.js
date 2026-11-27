const rawPosts = import.meta.glob("../blog/posts/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { meta: {}, body: raw.trim() };

  const [, frontmatter, body] = match;
  const meta = {};

  frontmatter.split(/\r?\n/).forEach((line) => {
    const lineMatch = line.match(/^([^:]+):\s*(.*)$/);
    if (!lineMatch) return;
    const [, key, value] = lineMatch;
    meta[key.trim()] = value.trim();
  });

  if (meta.tags) {
    meta.tags = meta.tags.split(",").map((tag) => tag.trim()).filter(Boolean);
  } else {
    meta.tags = [];
  }

  return { meta, body: body.trim() };
}

function slugFromPath(path) {
  return path.split("/").pop().replace(/\.md$/, "");
}

const posts = Object.entries(rawPosts)
  .map(([path, raw]) => {
    const { meta, body } = parseFrontmatter(raw);
    return {
      slug: slugFromPath(path),
      title: meta.title || "Untitled",
      date: meta.date || "",
      excerpt: meta.excerpt || "",
      tags: meta.tags,
      body,
    };
  })
  .sort((a, b) => (a.date < b.date ? 1 : -1));

export function getAllPosts() {
  return posts;
}

export function getPostBySlug(slug) {
  return posts.find((post) => post.slug === slug);
}
