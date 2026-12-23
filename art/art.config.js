const Image = require("@11ty/eleventy-img").default;

// Makes webp copies of an image, smallest first
async function optimize(src, widths) {
  const meta = await Image(src.replace(/^\//, ""), {
    widths,
    formats: ["webp"],
    outputDir: "_site/img/",
    urlPath: "/img/",
    sharpWebpOptions: { quality: 78 },
  });
  return meta.webp;
}

module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("art/images");
  eleventyConfig.addPassthroughCopy("art/art.css");
  eleventyConfig.addPassthroughCopy("art/art-gallery.js");

  // Image sizes for each gallery tile, by piece id
  eleventyConfig.addAsyncFilter("galleryImages", async (pieces) => {
    const out = {};
    for (const [id, p] of Object.entries(pieces)) {
      if (p.hidden || p.video) continue;
      const sizes = await optimize(p.src, [400, 800, 1200, 1600]);
      const largest = sizes[sizes.length - 1];
      out[id] = {
        src: sizes[0].url,
        srcset: sizes.map((s) => `${s.url} ${s.width}w`).join(", "),
        w: largest.width,
        h: largest.height,
        full: largest.url,
      };
    }
    return out;
  });

  // Process images shown only in the lightbox, read by art-gallery.js
  eleventyConfig.addAsyncFilter("lightboxShots", async (pieces) => {
    const out = [];
    for (const [group, p] of Object.entries(pieces)) {
      if (p.hidden || !p.process) continue;
      for (const shot of p.process) {
        if (shot.video) {
          out.push({ group, src: shot.src, caption: shot.caption, video: true });
        } else {
          const [s] = (await optimize(shot.src, [1600])).slice(-1);
          out.push({ group, src: s.url, caption: shot.caption, w: s.width, h: s.height });
        }
      }
    }
    return out;
  });
};
