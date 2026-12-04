import React, { useEffect, useRef, useState } from "react";
import { m as Motion } from "framer-motion";
import Heading from "../../SharedComponent/Heading/Heading";
import userProfile from "../../constant/constant.jsx";

function DevToBlogFeed() {
  const { devBlogProfileLink } = userProfile;
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [shouldLoad, setShouldLoad] = useState(false);
  const sectionRef = useRef(null);

  // Defer network + fallback bundle import until user scrolls near #Blogs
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
    <div ref={sectionRef} id="Blogs" className="text-text-primary min-h-screen px-4 py-8 sm:p-8 bg-bg">
      <Heading text="My Latest Blogs" borderHeight={"h-9"} />

      <div className="container mx-auto">
        {loading ? (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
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
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Motion.div
                key={post.id}
                className="bg-card-bg border border-border-custom rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                whileHover={{ scale: 1.02 }}
              >
                {(post.cover_image || post.social_image) && (
                  <div className="aspect-16/10 overflow-hidden border-b border-border-custom">
                    <img
                      src={post.cover_image || post.social_image}
                      alt={post.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="p-6 flex flex-col gap-3">
                  <h3 className="text-xl font-bold text-accent hover:text-accent-hover transition-colors">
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

                  <div className="space-y-2 text-xs text-text-secondary">
                    <p className="flex items-center gap-2">
                      <span className="text-accent font-semibold">📅 Published:</span>
                      {post.readable_publish_date}
                    </p>

                    {post.tag_list && post.tag_list.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-3">
                        {post.tag_list.map((tag, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-badge-bg text-badge-text font-bold text-xs rounded-full border border-border-custom/50 shadow-2xs"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-4 pt-4 border-t border-border-custom/60 flex items-center justify-between text-xs text-text-secondary font-medium">
                    <span>💖 {post.public_reactions_count} reactions</span>
                    <span>💬 {post.comments_count} comments</span>
                  </div>
                </div>
              </Motion.div>
            ))}
          </div>
        )}

        {!loading && posts.length === 0 && (
          <div className="text-center text-text-secondary mt-12">
            <p className="text-xl">No articles found</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default DevToBlogFeed;
