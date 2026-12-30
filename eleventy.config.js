import { HtmlBasePlugin } from "@11ty/eleventy";
import { feedPlugin } from "@11ty/eleventy-plugin-rss";
import site from "./src/_data/site.js";

export default function (eleventyConfig) {
  // Rewrites links so the site works at /repo-name/ and on a custom domain.
  eleventyConfig.addPlugin(HtmlBasePlugin);

  eleventyConfig.addPlugin(feedPlugin, {
    type: "atom",
    outputPath: "/feed.xml",
    collection: { name: "posts", limit: 20 },
    metadata: {
      language: site.language,
      title: site.title,
      subtitle: site.description,
      base: new URL("/", site.url).href,
      author: { name: site.author },
    },
  });

  eleventyConfig.addPassthroughCopy({
    "src/style.css": "style.css",
    "src/favicon.svg": "favicon.svg",
    "src/images": "images",
    "tools/amazon-fees": "amazon-fees",
  });

  // `draft: true` posts show in `npm start` but are left out of the live build.
  eleventyConfig.addPreprocessor("drafts", "md", (data) => {
    if (data.draft && process.env.ELEVENTY_RUN_MODE === "build") return false;
  });

  eleventyConfig.addCollection("posts", (api) => api.getFilteredByGlob("src/posts/*.md"));

  eleventyConfig.addCollection("topics", (api) => {
    const topics = new Map();
    for (const post of api.getFilteredByGlob("src/posts/*.md")) {
      for (const tag of post.data.tags ?? []) {
        if (!topics.has(tag)) topics.set(tag, []);
        topics.get(tag).unshift(post);
      }
    }
    return [...topics]
      .map(([name, posts]) => ({ name, posts }))
      .sort((a, b) => a.name.localeCompare(b.name));
  });

  eleventyConfig.addFilter("readableDate", (date) =>
    new Date(date).toLocaleDateString("en-GB", {
      day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
    }),
  );
  eleventyConfig.addFilter("isoDate", (date) => new Date(date).toISOString().slice(0, 10));

  return {
    dir: { input: "src", output: "_site" },
    pathPrefix: process.env.PATH_PREFIX || "/",
    markdownTemplateEngine: false, // posts are plain Markdown, so {{ }} is safe to type
    htmlTemplateEngine: "njk",
  };
}
