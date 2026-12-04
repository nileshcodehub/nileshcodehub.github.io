import React, { useState } from "react";
import { LuExternalLink } from "react-icons/lu";
import { Blogs as articlesData } from "../constant/blogs";

const Blogs = () => {
  const [articles] = useState(articlesData);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTag, setSelectedTag] = useState("");

  // Get all unique tags
  const allTags = [
    ...new Set(articles.flatMap((article) => article.tag_list || [])),
  ].filter(Boolean);

  // Filter articles based on search term and selected tag
  const filteredArticles = articles.filter((article) => {
    const matchesSearch =
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag =
      selectedTag === "" ||
      (article.tag_list && article.tag_list.includes(selectedTag));
    return matchesSearch && matchesTag;
  });

  return (
    <div className="pt-24 min-h-screen bg-bg text-text-primary">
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              className="bg-card-bg text-text-primary overflow-hidden border border-border-custom hover:border-accent/40 rounded-3xl flex flex-col h-full shadow-xs hover:shadow-md transition-all duration-300"
            >
              {article.cover_image && (
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-48 overflow-hidden border-b border-border-custom"
                >
                  <img
                    src={article.cover_image}
                    alt={article.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </a>
              )}
              <div className="p-5 grow">
                <div className="flex items-center mb-4">
                  <img
                    src={article.user.profile_image_90}
                    alt={article.user.name}
                    loading="lazy"
                    decoding="async"
                    className="w-8 h-8 rounded-full mr-2 border border-border-custom"
                  />
                  <div>
                    <p className="text-sm font-semibold">{article.user.name}</p>
                    <p className="text-xs text-text-secondary">
                      {article.readable_publish_date}
                    </p>
                  </div>
                </div>
                <h2 className="text-xl font-bold text-accent mb-2">
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline inline-flex items-start gap-1.5"
                  >
                    <span>{article.title}</span>
                  </a>
                </h2>
                <p className="text-text-secondary text-sm mb-4 line-clamp-3">
                  {article.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {article.tag_list &&
                    article.tag_list.map((tag) => (
                      <span
                        key={tag}
                        className="bg-badge-bg text-badge-text font-bold text-xs px-2.5 py-1 rounded-full border border-border-custom/50 shadow-2xs"
                      >
                        #{tag}
                      </span>
                    ))}
                </div>
              </div>
              <div className="border-t border-border-custom/60 px-5 py-4 text-text-secondary text-xs flex justify-between items-center bg-card-bg/30">
                <div className="flex items-center space-x-4">
                  <span className="flex items-center">
                    <svg
                      className="w-4 h-4 text-accent mr-1"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {article.public_reactions_count}
                  </span>
                  <span className="flex items-center">
                    <svg
                      className="w-4 h-4 text-text-secondary mr-1"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-1.008c-.568.381-1.615.924-2.53.924-.522 0-.98-.135-1.324-.396-.348-.267-.598-.658-.598-1.146 0-.342.134-.647.286-.86A6.908 6.908 0 012 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9a1 1 0 11-2 0 1 1 0 012 0zm3 1a1 1 0 100-2 1 1 0 000 2zm4-1a1 1 0 11-2 0 1 1 0 012 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {article.comments_count}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span>{article.reading_time_minutes} min read</span>
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-accent font-semibold hover:underline"
                  >
                    <span>Read</span>
                    <LuExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <div className="text-center pt-24">
            <p className="text-xl text-text-secondary">
              No articles found matching your search criteria
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Blogs;
