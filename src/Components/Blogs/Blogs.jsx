import React, { useEffect, useRef, useState } from "react";
import { m as Motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  LuCalendar,
  LuHeart,
  LuMessageSquare,
  LuClock,
  LuExternalLink,
  LuArrowRight,
} from "react-icons/lu";
import Heading from "../../SharedComponent/Heading/Heading";
import userProfile from "../../constant/constant.jsx";

function DevToBlogFeed() {
  const { devBlogProfileLink } = userProfile;
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [shouldLoad, setShouldLoad] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || shouldLoad) return;

    if (typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setShouldLoad(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldLoad]);

  useEffect(() => {
    if (!shouldLoad) return;
    let active = true;

    async function loadArticles() {
      try {
        const res = await fetch(devBlogProfileLink);
        const data = await res.json();
        if (active && Array.isArray(data) && data.length > 0) {
          setPosts(data);
          setLoading(false);
          return;
        }
      } catch (err) {
        console.error("Error fetching articles:", err);
      }

      try {
        const fallbackModule = await import("../../constant/blogs.js");
        if (active && Array.isArray(fallbackModule.Blogs)) {
          setPosts(fallbackModule.Blogs);
        }
      } catch (fallbackErr) {
        console.error("Error loading fallback articles:", fallbackErr);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadArticles();
    return () => {
      active = false;
    };
  }, [shouldLoad, devBlogProfileLink]);

  return (
    <section ref={sectionRef} id="Blogs" className="text-text-primary px-4 py-8 sm:p-8 bg-bg">
      <div className="max-w-7xl mx-auto">
        <Heading text="My Latest Blogs" borderHeight={"h-9"} />

        <div className="flex justify-end mb-6">
          <Link
            to="/blogs"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover transition-colors"
          >
            <span>View All Articles</span>
            <LuArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((skeletonIdx) => (
              <div
                key={skeletonIdx}
                className="bg-card-bg border border-border-custom rounded-3xl overflow-hidden animate-pulse"
              >
                <div className="aspect-16/10 bg-border-custom/40" />
                <div className="p-6 space-y-3">
                  <div className="h-5 bg-border-custom/60 rounded-md w-3/4" />
                  <div className="h-4 bg-border-custom/40 rounded-md w-full" />
                  <div className="h-4 bg-border-custom/40 rounded-md w-5/6" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.slice(0, 6).map((post) => (
              <Motion.article
                key={post.id}
                className="bg-card-bg border border-border-custom hover:border-accent/40 rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <div>
                  {(post.cover_image || post.social_image) && (
                    <a
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block aspect-16/10 overflow-hidden border-b border-border-custom"
                    >
                      <img
                        src={post.cover_image || post.social_image}
                        alt={post.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
                      />
                    </a>
                  )}

                  <div className="p-5 sm:p-6 flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-text-secondary font-mono">
                      <span className="inline-flex items-center gap-1.5">
                        <LuCalendar className="w-3.5 h-3.5 text-accent" />
                        <span>{post.readable_publish_date}</span>
                      </span>
                      {post.reading_time_minutes && (
                        <span className="inline-flex items-center gap-1">
                          <LuClock className="w-3.5 h-3.5" />
                          <span>{post.reading_time_minutes} min</span>
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-bold text-accent hover:text-accent-hover transition-colors leading-snug">
                      <a
                        href={post.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        {post.title}
                      </a>
                    </h3>

                    <p className="text-text-secondary line-clamp-3 leading-relaxed text-sm">
                      {post.description}
                    </p>

                    {post.tag_list && post.tag_list.length > 0 && (
                      <p className="text-xs text-text-secondary/90 pt-1">
                        {post.tag_list.slice(0, 4).map((tag) => `#${tag}`).join("  ")}
                      </p>
                    )}
                  </div>
                </div>

                <div className="px-5 sm:px-6 py-4 border-t border-border-custom/60 flex items-center justify-between text-xs text-text-secondary">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex items-center gap-1.5">
                      <LuHeart className="w-3.5 h-3.5 text-accent" />
                      <span>{post.public_reactions_count}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <LuMessageSquare className="w-3.5 h-3.5" />
                      <span>{post.comments_count}</span>
                    </span>
                  </div>

                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-accent hover:underline"
                  >
                    <span>Read</span>
                    <LuExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </Motion.article>
            ))}
          </div>
        )}

        {!loading && posts.length === 0 && (
          <div className="text-center text-text-secondary mt-12">
            <p className="text-lg">No articles found</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default DevToBlogFeed;
