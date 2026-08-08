import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { generateBloggerXml } from "./src/utils/generateBloggerXml.js";
import { generateGitHubPagesHtml } from "./src/utils/generateGitHubPagesHtml.js";
import { initialSiteSettings } from "./src/data/sampleData.js";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Direct XML Download Endpoint
  app.get("/api/download-theme.xml", (req, res) => {
    const xml = generateBloggerXml(initialSiteSettings);
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Content-Disposition", 'attachment; filename="viral-videos-blogger-theme.xml"');
    res.send(xml);
  });

  // TXT Download Endpoint (Alternative for mobile browsers blocking XML attachments)
  app.get("/api/download-theme.txt", (req, res) => {
    const xml = generateBloggerXml(initialSiteSettings);
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Content-Disposition", 'attachment; filename="viral-videos-blogger-theme.txt"');
    res.send(xml);
  });

  // Raw XML View Endpoint
  app.get("/api/raw-theme.xml", (req, res) => {
    const xml = generateBloggerXml(initialSiteSettings);
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.send(xml);
  });

  // GitHub Pages index.html Download Endpoint
  app.get("/api/download-github-pages.html", (req, res) => {
    const html = generateGitHubPagesHtml(initialSiteSettings);
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Content-Disposition", 'attachment; filename="index.html"');
    res.send(html);
  });

  // Raw GitHub Pages index.html View Endpoint
  app.get("/api/github-index.html", (req, res) => {
    const html = generateGitHubPagesHtml(initialSiteSettings);
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.send(html);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
