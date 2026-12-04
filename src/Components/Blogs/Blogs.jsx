import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { LuArrowRight, LuRefreshCw } from "react-icons/lu";
import Heading from "../../SharedComponent/Heading/Heading";
import ArticleCard, { BlogSkeletonGrid } from "../../SharedComponent/ArticleCard/ArticleCard";
import { useDevToArticles } from "../../hooks/useDevToArticles";

function DevToBlogFeed() {
  const [shouldLoad, setShouldLoad] = useState(false);
  const sectionRef = useRef(null);
  const { articles: posts, loading, error, retry } = useDevToArticles({ enabled: shouldLoad });

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || shouldLoad) return undefined;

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

        {loading || !shouldLoad ? (
          <BlogSkeletonGrid count={3} />
        ) : error ? (
          <div className="bg-card-bg border border-border-custom rounded-3xl p-8 text-center">
            <p className="text-sm font-semibold text-text-primary mb-4">{error}</p>
            <button
              type="button"
              onClick={retry}
              className="inline-flex items-center gap-2 bg-accent text-white px-5 py-2.5 rounded-full text-xs font-bold hover:bg-accent-hover transition-colors cursor-pointer"
            >
              <LuRefreshCw className="w-3.5 h-3.5" />
              <span>Retry</span>
            </button>
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center text-text-secondary mt-12">
            <p className="text-lg">No articles found</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.slice(0, 6).map((post) => (
              <ArticleCard key={post.id} article={post} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default DevToBlogFeed;
