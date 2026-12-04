import React, { useEffect, useState } from "react";
import { motion as Motion } from "framer-motion";
import Heading from "../../SharedComponent/Heading/Heading";
import userProfile from "../../constant/constant.jsx";

function DevToBlogFeed() {
  const { devBlogProfileLink, blogs } = userProfile;
  const [posts, setPosts] = useState(blogs || []);
  const [loading, setLoading] = useState(posts.length === 0);

  useEffect(() => {
    let active = true;
    fetch(devBlogProfileLink)
      .then((res) => res.json())
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setPosts(data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching articles:", err);
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [devBlogProfileLink]);

  if (loading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <Motion.div
          className="text-accent text-xl font-semibold"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          Loading articles...
        </Motion.div>
      </div>
    );
  }

  // Animation Variants
  const cardVariants = {
    hidden: { opacity: 1, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const contentParent = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const contentItem = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div id="Blogs" className="text-text-primary min-h-screen px-4 py-8 sm:p-8 bg-bg">
      <Heading text="My Latest Blogs" borderHeight={"h-9"} />

      <div className="container mx-auto">
        <Motion.div
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.25 } },
          }}
        >
          {posts.map((post) => (
            <Motion.div
              key={post.id}
              className="bg-card-bg border border-border-custom rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300"
              variants={cardVariants}
              whileHover={{
                scale: 1.02,
              }}
            >
              {/* Image */}
              {(post.cover_image || post.social_image) && (
                <Motion.div
                  className="aspect-16/10 overflow-hidden border-b border-border-custom"
                  initial={{ scale: 1.05, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <img
                    src={post.cover_image || post.social_image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </Motion.div>
              )}

              {/* Inner Content with staggered animation */}
              <Motion.div
                className="p-6 flex flex-col gap-3"
                variants={contentParent}
              >
                {/* Title */}
                <Motion.h3
                  className="text-xl font-bold text-accent hover:text-accent-hover transition-colors"
                  variants={contentItem}
                >
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    {post.title}
                  </a>
                </Motion.h3>

                {/* Description */}
                <Motion.p
                  className="text-text-secondary line-clamp-3 leading-relaxed text-sm"
                  variants={contentItem}
                >
                  {post.description}
                </Motion.p>

                {/* Metadata */}
                <Motion.div
                  className="space-y-2 text-xs text-text-secondary"
                  variants={contentItem}
                >
                  <p className="flex items-center gap-2">
                    <span className="text-accent font-semibold">
                      📅 Published:
                    </span>
                    {post.readable_publish_date}
                  </p>

                  {post.tag_list && post.tag_list.length > 0 && (
                    <Motion.div
                      className="flex flex-wrap gap-1 mt-3"
                      variants={contentParent}
                    >
                      {post.tag_list.map((tag, index) => (
                        <Motion.span
                          key={index}
                          className="px-3 py-1 bg-badge-bg text-badge-text font-bold text-xs rounded-full border border-border-custom/50 shadow-2xs"
                          variants={contentItem}
                        >
                          #{tag}
                        </Motion.span>
                      ))}
                    </Motion.div>
                  )}
                </Motion.div>

                {/* Footer */}
                <Motion.div
                  className="mt-4 pt-4 border-t border-border-custom/60 flex items-center justify-between text-xs text-text-secondary font-medium"
                  variants={contentItem}
                >
                  <span>💖 {post.public_reactions_count} reactions</span>
                  <span>💬 {post.comments_count} comments</span>
                </Motion.div>
              </Motion.div>
            </Motion.div>
          ))}
        </Motion.div>

        {posts.length === 0 && (
          <Motion.div
            className="text-center text-text-secondary mt-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-xl">No articles found</p>
          </Motion.div>
        )}
      </div>
    </div>
  );
}

export default DevToBlogFeed;
