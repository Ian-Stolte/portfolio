const fs = require("fs");
const yaml = require("js-yaml");

// Set to false to take the art page off the site
const PUBLISH_ART = true;

const PROJECTS = "content/projects";

// "/content/projects/venture/design" -> { project: "venture", version: "design" }
function parsePath(page) {
  const [, project, version] = page?.filePathStem?.match(/^\/content\/projects\/([^/]+)\/([^/]+)$/) || [];
  return project ? { project, version } : null;
}

module.exports = function (eleventyConfig) {
  // ---- Content files ----

  eleventyConfig.addDataExtension("yaml", (text) => yaml.load(text));
  eleventyConfig.addGlobalData("site", () => yaml.load(fs.readFileSync("content/site.yaml", "utf8")));
  eleventyConfig.addWatchTarget("content/site.yaml");

  // ---- Files copied to the site as they are ----

  eleventyConfig.addPassthroughCopy("css");
  eleventyConfig.addPassthroughCopy("scripts");
  eleventyConfig.addPassthroughCopy("images");
  eleventyConfig.addPassthroughCopy({ "content/*.pdf": "/" });
  for (const project of fs.readdirSync(PROJECTS)) {
    eleventyConfig.addPassthroughCopy({ [`${PROJECTS}/${project}/media`]: `images/${project}` });
  }

  // Watching the media folders can make a rebuild start before the data has loaded
  for (const folder of ["images", "art/images", "archive", `${PROJECTS}/*/media`]) {
    eleventyConfig.watchIgnores.add(`${folder}/**`);
  }

  if (PUBLISH_ART) eleventyConfig.addPlugin(require("./art/art.config.js"));
  else eleventyConfig.ignores.add("art/**");

  // ---- Project pages ----

  // Pages without their own layout are project pages
  eleventyConfig.addGlobalData("layout", "project.njk");

  // content/projects/venture/design.md -> /design/venture
  eleventyConfig.addGlobalData("permalink", () => (data) => {
    const path = parsePath(data.page);
    return path ? `/${path.version}/${path.project}.html` : `${data.page.filePathStem}.html`;
  });

  eleventyConfig.addGlobalData("eleventyComputed", {
    project: (data) => parsePath(data.page)?.project,
    version: (data) => parsePath(data.page)?.version || data.version,
    noindex: (data) => parsePath(data.page)?.version === "design" && data.designPage !== "live",
  });

  // Each homepage only lists pages from its own version
  function landing(collection, version) {
    return collection.getAll()
      .filter((p) => parsePath(p.page)?.version === version)
      .filter((p) => version !== "design" || p.data.designPage !== "hidden")
      .sort((a, b) => a.data.order - b.data.order);
  }
  eleventyConfig.addCollection("landing_engineering", (c) => landing(c, "engineering"));
  eleventyConfig.addCollection("landing_design", (c) => landing(c, "design"));

  eleventyConfig.addFilter("engineIcon", (engine) => {
    if (/unreal/i.test(engine)) return { name: "Unreal", src: "/images/icons/Unreal.png" };
    if (/unity/i.test(engine)) return { name: "Unity", src: "/images/icons/Unity.png" };
    return null;
  });

  // ---- Tags for project pages ----

  // {% accordion "Title" %} ... {% endaccordion %}
  eleventyConfig.addPairedShortcode("accordion", (content, title) =>
    `<button class="accordion-header" aria-expanded="false">
${title}<span>+</span></button>
<div class="accordion-panel">
<div>

${content}

</div>
</div>`);

  // {% image "file.png", "Description" %}, with an optional size: large (default), full, or small
  eleventyConfig.addShortcode("image", function (file, alt = "", size = "large") {
    const { project } = parsePath(this.page);
    return `<figure><img src="/images/${project}/${file}" alt="${alt}" class="game-image-${size}"></figure>`;
  });

  // {% video "name" %} uses name.mp4 and name-poster.jpg, with the same optional sizes
  eleventyConfig.addShortcode("video", function (name, size = "large") {
    const src = `/images/${parsePath(this.page).project}/${name}`;
    return `<figure><video autoplay loop muted playsinline class="game-image-${size}" poster="${src}-poster.jpg" preload="none"><source src="${src}.mp4" type="video/mp4"></video></figure>`;
  });

  // {% row %} ... {% endrow %} puts images side by side
  eleventyConfig.addPairedShortcode("row", (content) => `<div class="image-row">${content}</div>`);

  return {
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
};
