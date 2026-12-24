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

// Width / height of a project's png or jpg, so images in a row can share one height
function aspectRatio(project, file) {
  const path = `${PROJECTS}/${project}/media/${file}`;
  if (!fs.existsSync(path)) return 1.6;
  const data = fs.readFileSync(path);

  if (/\.png$/i.test(file)) return data.readUInt32BE(16) / data.readUInt32BE(20);

  // A jpg is a list of blocks, and the size is in the one marked C0 to C2
  if (/\.jpe?g$/i.test(file)) {
    for (let i = 2; i < data.length - 9; i += 2 + data.readUInt16BE(i + 2)) {
      if (data[i + 1] >= 0xc0 && data[i + 1] <= 0xc2) return data.readUInt16BE(i + 7) / data.readUInt16BE(i + 5);
    }
  }
  return 1.6;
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

  // {% box "Goal" %} ... {% endbox %}, colored by its title in css/project.css
  eleventyConfig.addPairedShortcode("box", (content, title) =>
    `<div class="box box-${title.toLowerCase().replace(/\s+/g, "-")}">
<h4>${title}</h4>

${content}

</div>`);

  // {% takeaway %} ... {% endtakeaway %}, goes at the end of a box
  eleventyConfig.addPairedShortcode("takeaway", (content) =>
    `<div class="takeaway">
<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3v11h14M14 9l5 5-5 5"/></svg>
<div>
<h4>Takeaway</h4>

${content}

</div>
</div>`);

  // {% image "file.png", "Description" %}, with an optional size: large (default), full, or small
  eleventyConfig.addShortcode("image", function (file, alt = "", size = "large") {
    const { project } = parsePath(this.page);
    const ratio = aspectRatio(project, file).toFixed(3);
    return `<figure style="--ratio: ${ratio}"><img src="/images/${project}/${file}" alt="${alt}" class="game-image-${size}"></figure>`;
  });

  // {% video "name", "Description" %} uses name.mp4 and name-poster.jpg, with the same optional sizes
  eleventyConfig.addShortcode("video", function (name, alt = "", size = "large") {
    const { project } = parsePath(this.page);
    const src = `/images/${project}/${name}`;
    const ratio = aspectRatio(project, `${name}-poster.jpg`).toFixed(3);
    return `<figure style="--ratio: ${ratio}"><video autoplay loop muted playsinline aria-label="${alt}" class="game-image-${size}" poster="${src}-poster.jpg" preload="none"><source src="${src}.mp4" type="video/mp4"></video></figure>`;
  });

  // {% caption "Text" %}, on the line after an image, video or row
  eleventyConfig.addShortcode("caption", (text) => `<p class="caption">${text}</p>`);

  // {% gap %} is half the height of a <br>
  // The line breaks let it sit directly between lines of Markdown
  eleventyConfig.addShortcode("gap", () => `\n\n<div class="gap"></div>\n\n`);

  // {% row %} ... {% endrow %} puts images side by side at the same height
  eleventyConfig.addPairedShortcode("row", (content) => `<div class="image-row">${content}</div>`);

  return {
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
};
