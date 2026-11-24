import fs from "node:fs";
import path from "node:path";

export const dynamic = "force-static";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://harmonyandher.com";

export default function sitemap() {
  const appDir = path.join(process.cwd(), "src", "app");
  const blogDir = path.join(appDir, "blogs");

  const pages = ["", "about-rupali", "our-approach", "experiences", "testimonials", "contact", "blogs"].map((p) => ({
    url: `${siteUrl}/${p ? p + "/" : ""}`,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : 0.8,
  }));

  const posts = fs
    .readdirSync(blogDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => ({
      url: `${siteUrl}/blogs/${d.name}/`,
      lastModified: fs.statSync(path.join(blogDir, d.name, "page.jsx")).mtime,
      changeFrequency: "monthly",
      priority: 0.7,
    }));

  return [...pages, ...posts];
}
