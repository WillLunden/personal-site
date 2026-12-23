import { allPosts } from "$lib/posts";
import { error } from "@sveltejs/kit";

// Nothing links to these pages yet, so tell the prerenderer about them.
export const entries = () => allPosts.map(({ slug }) => ({ slug }));

export function load({ params }) {
  const post = allPosts.find((p) => p.slug === params.slug);
  if (!post) {
    throw error(404, "Post not found");
  }

  return { post };
}
