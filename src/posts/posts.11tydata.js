// Applies to every post: 2026-12-30-my-post.md is published at /my-post/
export default {
  layout: "post.njk",
  permalink: (data) => `/${data.page.fileSlug}/`,
};
