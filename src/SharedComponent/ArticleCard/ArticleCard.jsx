import { LuCalendar, LuClock, LuExternalLink, LuHeart, LuMessageSquare } from "react-icons/lu";

export function BlogSkeletonGrid({ count = 3 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }, (_, idx) => (
        <div
          key={idx}
          className="bg-card-bg border border-border-custom rounded-3xl overflow-hidden animate-pulse"
        >
          <div className="aspect-16/10 bg-border-custom/40" />
          <div className="p-5 sm:p-6 space-y-3">
            <div className="h-4 bg-border-custom/50 rounded-md w-1/3" />
            <div className="h-5 bg-border-custom/60 rounded-md w-3/4" />
            <div className="h-4 bg-border-custom/40 rounded-md w-full" />
            <div className="h-4 bg-border-custom/40 rounded-md w-5/6" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ArticleCard({ article, showAuthor = false }) {
  const coverImage = article.cover_image || article.social_image;

  return (
    <article className="bg-card-bg border border-border-custom hover:border-accent/40 rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between h-full">
      <div>
        {coverImage && (
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block aspect-16/10 overflow-hidden border-b border-border-custom"
          >
            <img
              src={coverImage}
              alt={article.title}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
            />
          </a>
        )}

        <div className="p-5 sm:p-6 flex flex-col gap-3">
          {showAuthor && article.user ? (
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <img
                  src={article.user.profile_image_90}
                  alt={article.user.name}
                  loading="lazy"
                  decoding="async"
                  className="w-8 h-8 rounded-full border border-border-custom shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold truncate">{article.user.name}</p>
                  <p className="text-xs text-text-secondary">{article.readable_publish_date}</p>
                </div>
              </div>
              {article.reading_time_minutes && (
                <span className="inline-flex items-center gap-1 text-xs text-text-secondary font-mono shrink-0">
                  <LuClock className="w-3.5 h-3.5" />
                  <span>{article.reading_time_minutes} min</span>
                </span>
              )}
            </div>
          ) : (
            <div className="flex items-center justify-between gap-2 text-xs text-text-secondary font-mono">
              <span className="inline-flex items-center gap-1.5">
                <LuCalendar className="w-3.5 h-3.5 text-accent" />
                <span>{article.readable_publish_date}</span>
              </span>
              {article.reading_time_minutes && (
                <span className="inline-flex items-center gap-1">
                  <LuClock className="w-3.5 h-3.5" />
                  <span>{article.reading_time_minutes} min</span>
                </span>
              )}
            </div>
          )}

          <h3 className="text-xl font-bold text-accent hover:text-accent-hover transition-colors leading-snug">
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              {article.title}
            </a>
          </h3>

          <p className="text-text-secondary line-clamp-3 leading-relaxed text-sm">
            {article.description}
          </p>

          {article.tag_list && article.tag_list.length > 0 && (
            <p className="text-xs text-text-secondary/90 pt-1">
              {article.tag_list
                .slice(0, 4)
                .map((tag) => `#${tag}`)
                .join("  ")}
            </p>
          )}
        </div>
      </div>

      <div className="px-5 sm:px-6 py-4 border-t border-border-custom/60 flex items-center justify-between text-xs text-text-secondary">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <LuHeart className="w-3.5 h-3.5 text-accent" />
            <span>{article.public_reactions_count}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <LuMessageSquare className="w-3.5 h-3.5" />
            <span>{article.comments_count}</span>
          </span>
        </div>

        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-accent hover:underline"
        >
          <span>Read</span>
          <LuExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </article>
  );
}
