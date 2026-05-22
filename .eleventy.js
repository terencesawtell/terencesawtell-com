module.exports = function(eleventyConfig) {
  // Copy assets folder straight through
  eleventyConfig.addPassthroughCopy("src/assets");

  // Nice date filter for templates
  eleventyConfig.addFilter("date", (date, format) => {
    const d = new Date(date);
    return d.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
};
