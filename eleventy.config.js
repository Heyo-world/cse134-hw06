export default function (eleventyConfig) {
  // Files copied into _site/ untouched. Left = file in src/, right = path in _site/.
  eleventyConfig.addPassthroughCopy({
    "src/style.css": "style.css",
    "src/theme.js": "theme.js",
    "src/fact-panel.js": "fact-panel.js",
    "src/repo-activity.js": "repo-activity.js",
    "src/media": "media",
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes", // relative to src/
      data: "_data",         // relative to src/
    },
    // "/" works locally and on hosts that serve from a domain root.
    // For a project site under a sub-path, build with:
    //   npx @11ty/eleventy --pathprefix=/your-repo/
    pathPrefix: "/",
  };
}
