import { useMemo, useState } from "react";
import { LuRefreshCw } from "react-icons/lu";
import ArticleCard, { BlogSkeletonGrid } from "../SharedComponent/ArticleCard/ArticleCard";
import { useDevToArticles } from "../hooks/useDevToArticles";

const Blogs = () => {
  const { articles, loading, error, retry } = useDevToArticles({ enabled: true });
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTag, setSelectedTag] = useState("");

  const allTags = useMemo(
    () => [...new Set(articles.flatMap((article) => article.tag_list || []))].filter(Boolean),
    [articles]
  );

  const filteredArticles = useMemo(() => {
    const query = searchTerm.toLowerCase();
    return articles.filter((article) => {
      const matchesSearch =
        article.title.toLowerCase().includes(query) ||
        article.description.toLowerCase().includes(query);
      const matchesTag =
        selectedTag === "" || (article.tag_list && article.tag_list.includes(selectedTag));
      return matchesSearch && matchesTag;
    });
  }, [articles, searchTerm, selectedTag]);

  return (
    <div className="pt-24 min-h-screen bg-bg text-text-primary">
      <title>Engineering Articles | Nilesh Kumar</title>
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {/* Search and filter */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4">
          <div className="grow">
            <input
              type="text"
              placeholder="Search articles..."
              className="w-full px-4 py-2.5 border border-border-custom rounded-xl focus:outline-hidden focus:ring-2 focus:ring-accent/40 bg-card-bg text-text-primary placeholder-text-secondary/40 text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div>
            <select
              aria-label="Filter by tag"
              className="w-full sm:w-auto px-4 py-2.5 border border-border-custom rounded-xl focus:outline-hidden focus:ring-2 focus:ring-accent/40 bg-card-bg text-text-primary text-sm"
              value={selectedTag}
              onChange={(e) => setSelectedTag(e.target.value)}
            >
              <option value="">All Tags</option>
              {allTags.map((tag) => (
                <option key={tag} value={tag}>
                  {tag}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Articles list */}
        {loading ? (
          <BlogSkeletonGrid count={6} />
        ) : error ? (
          <div className="bg-card-bg border border-border-custom rounded-3xl p-8 sm:p-12 text-center my-8">
            <p className="text-base font-semibold text-text-primary mb-2">{error}</p>
            <p className="text-xs text-text-secondary mb-5">
              Please check your connection and try again.
            </p>
            <button
              type="button"
              onClick={retry}
              className="inline-flex items-center gap-2 bg-accent text-white px-5 py-2.5 rounded-full text-xs font-bold hover:bg-accent-hover transition-colors cursor-pointer"
            >
              <LuRefreshCw className="w-3.5 h-3.5" />
              <span>Retry</span>
            </button>
          </div>
        ) : filteredArticles.length === 0 ? (
          <div className="text-center pt-20">
            <p className="text-lg text-text-secondary">
              {articles.length === 0
                ? "No articles available right now."
                : "No articles found matching your search criteria."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <ArticleCard key={article.id} article={article} showAuthor />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Blogs;
