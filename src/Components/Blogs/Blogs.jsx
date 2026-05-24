import { useEffect, useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpenText,
  MessageSquare,
  Radio,
  TerminalSquare,
} from "lucide-react";
import userProfile from "../../constant/constant.jsx";

function DevToBlogFeed() {
  const { devBlogProfileLink, blogs } = userProfile;
  const [posts, setPosts] = useState(blogs || []);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(devBlogProfileLink)
      .then((res) => res.json())
      .then((data) => {
        setPosts(Array.isArray(data) ? data : blogs || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching articles:", err);
        setPosts(blogs || []);
        setLoading(false);
      });
  }, [blogs, devBlogProfileLink]);

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const item = {
    hidden: { opacity: 0, y: 34 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: "easeOut" },
    },
  };

  if (loading) {
    return (
      <section
        id="Blogs"
        className="flex min-h-screen items-center justify-center bg-background px-4 py-14 text-[#f1f1f1] sm:px-6 lg:px-10 lg:py-20 xl:px-16"
      >
        <motion.div
          className="label-mono text-label-mono border border-[#f1f1f1] px-5 py-3"
          animate={{ opacity: [0.35, 1, 0.35] }}
          transition={{ repeat: Infinity, duration: 1.4 }}
        >
          Loading article archive...
        </motion.div>
      </section>
    );
  }

  return (
    <motion.section
      id="Blogs"
      className="relative min-h-screen overflow-hidden bg-background px-4 py-14 text-[#f1f1f1] sm:px-6 lg:px-10 lg:py-20 xl:px-16"
      initial="visible"
      whileInView="visible"
      viewport={{ once: true, amount: 0.01 }}
      variants={container}
    >
      <motion.div
        className="mb-14 border-l-4 border-[#f1f1f1] py-3 pl-7"
        variants={item}
      >
        <span className="label-mono text-label-mono text-secondry">
          [ Signal: Public Archive ]
        </span>
        <h2 className="mt-5 font-headline-lg text-headline-lg-mobile uppercase italic leading-none lg:text-headline-lg">
          Field Notes
          <br />
          &amp; Technical Logs.
        </h2>
        <p className="label-mono mt-6 max-w-3xl text-sm leading-relaxed text-secondry">
          Published engineering notes, implementation writeups, and practical
          observations from the active development desk.
        </p>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 gap-8 md:grid-cols-2"
        variants={container}
      >
        {posts.map((post, index) => (
          <BlogCard
            key={post.id || post.url || index}
            post={post}
            index={index}
            variants={item}
          />
        ))}
      </motion.div>

      {posts.length === 0 && (
        <motion.div
          className="label-mono text-label-mono mt-12 border border-[#f1f1f1] p-6 text-center text-secondry"
          variants={item}
        >
          No article records found.
        </motion.div>
      )}

      <motion.div
        className="mt-14 border-2 border-[#f1f1f1] bg-[#f7f7f7] p-6 text-background shadow-[8px_8px_0_rgba(255,255,255,0.8)]"
        variants={item}
      >
        <div className="mb-4 flex items-center gap-3 border-b border-background pb-3">
          <TerminalSquare className="h-5 w-5" />
          <span className="label-mono text-label-mono">Blog_Signal_Index</span>
        </div>
        <div className="label-mono text-label-mono grid gap-2 text-[#555] md:grid-cols-3">
          <p>&gt; Records loaded: {posts.length}</p>
          <p>&gt; Source: dev.to/nileshcodehub</p>
          <p>&gt; Status: public_transmission</p>
        </div>
      </motion.div>
    </motion.section>
  );
}

export default DevToBlogFeed;

const BlogCard = ({ post, index, variants }) => {
  const image = post.cover_image || post.social_image;
  const tags = post.tag_list || [];

  return (
    <motion.article
      className="group flex h-full flex-col border-2 border-[#f1f1f1] bg-[#f7f7f7] p-5 text-background transition-all duration-200 hover:translate-x-1 hover:translate-y-1 hover:shadow-[4px_4px_0_#f1f1f1]"
      variants={variants}
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <span className="label-mono text-label-mono text-[#555]">
          {String(index + 1).padStart(2, "0")} / ARTICLE_LOG
        </span>
        <BookOpenText className="h-5 w-5 shrink-0" />
      </div>

      {image ? (
        <a
          href={post.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mb-5 block overflow-hidden border border-[#9d9d9d] bg-white"
        >
          <img
            src={image}
            alt={post.title}
            className="aspect-video w-full object-cover grayscale contrast-125 transition duration-300 group-hover:grayscale-0 group-hover:contrast-100"
          />
        </a>
      ) : (
        <div className="label-mono mb-5 flex aspect-video items-center justify-center border border-[#9d9d9d] bg-[#ededed] text-label-mono text-[#777]">
          Transmission Without Image
        </div>
      )}

      <h3 className="font-headline-md text-headline-md uppercase leading-tight">
        <a href={post.url} target="_blank" rel="noopener noreferrer">
          {post.title}
        </a>
      </h3>

      <p className="mt-4 grow leading-relaxed text-[#555]">
        {post.description}
      </p>

      {tags.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2 border-t border-background pt-4">
          {tags.slice(0, 5).map((tag) => (
            <span
              key={tag}
              className="label-mono text-label-mono border border-background px-2 py-1"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="label-mono text-label-mono mt-5 grid grid-cols-2 gap-3 border-t border-background pt-4 text-[#555]">
        <span className="flex items-center gap-2">
          <Radio className="h-4 w-4" />
          {post.readable_publish_date || "Published"}
        </span>
        <span className="flex items-center justify-end gap-2">
          <MessageSquare className="h-4 w-4" />
          {post.comments_count || 0} comments
        </span>
      </div>

      <a
        href={post.url}
        target="_blank"
        rel="noopener noreferrer"
        className="label-mono text-label-mono mt-5 inline-flex items-center justify-center gap-2 border-2 border-background px-4 py-2 uppercase transition-colors hover:bg-background hover:text-white"
      >
        Open Transmission
        <ArrowUpRight className="h-4 w-4" />
      </a>
    </motion.article>
  );
};
