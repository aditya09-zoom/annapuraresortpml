import { BLOG_POSTS, type BlogPost } from "@/data/blog";
import { CONTENT_CLUSTERS, type ContentCluster } from "@/data/seo/contentClusters";
import { getRelatedPages, type RelatedPageLink } from "@/data/seo/internalLinkMap";

export { getRelatedPages, type RelatedPageLink };

export function getClusterForPath(path: string): ContentCluster | undefined {
  return CONTENT_CLUSTERS.find(
    (cluster) =>
      cluster.pillarPath === path || cluster.supportingPaths.includes(path)
  );
}

export function getRelatedArticlesForTopic(
  categories: readonly BlogPost["category"][],
  limit = 3
): BlogPost[] {
  const matched = BLOG_POSTS.filter((post) => categories.includes(post.category));
  return matched.slice(0, limit);
}
