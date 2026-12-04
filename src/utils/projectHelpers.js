export function getProjectCoverImage(item) {
  const firstShot = item?.projectData?.screenshots?.[0];
  return (
    item?.image ||
    item?.projectData?.image ||
    (typeof firstShot === "string" ? firstShot : firstShot?.url) ||
    null
  );
}

export function getProjectMeta(item) {
  const data = item?.projectData || item || {};
  return {
    id: item?.id || data.id,
    title: item?.title || data.name || "",
    alias: item?.aliasName || data.aliasName || "",
    status: item?.status || data.status || "",
    category: item?.category || data.category || "",
    isFeatured: Boolean(item?.isFeatured || data.isFeatured),
    summary: item?.description || data.description || "",
    tech: data.tech || [],
    link: item?.link || data.link || "",
    coverImage: getProjectCoverImage(item),
    data,
  };
}
