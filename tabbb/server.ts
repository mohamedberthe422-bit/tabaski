import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Helper to process HTML and dynamically inject accurate SEO and Open Graph metadata
  const getProcessedHtml = (htmlContent: string, req: express.Request) => {
    // Social platforms (WhatsApp, Facebook, Instagram) strictly require HTTPS for Open Graph images.
    // Cloud Run and AI Studio are strictly secured with HTTPS, so we hardcode the protocol to guarantee valid preview links.
    const protocol = 'https';
    let host = req.headers['x-forwarded-host'] || req.get('host') || '';
    if (Array.isArray(host)) {
      host = host[0];
    }
    host = host.split(',')[0].trim();

    const absoluteImageUrl = `${protocol}://${host}/tabaski_sheep_1779822617267.png`;
    const absoluteUrl = `${protocol}://${host}${req.originalUrl}`;
    
    // Determine dynamic title and description based on custom sender name query (?name=...)
    const nameParam = req.query.name as string | undefined;
    let mainTitle = "Bonne Fête de Tabaski 2026";
    let subTitle = "Bonne Fête de Tabaski 2026 | ALL GRAPHICS";
    let description = "Que cette fête de Tabaski apporte paix, bonheur, santé et prospérité à tous.";
    
    if (nameParam) {
      const decodedName = decodeURIComponent(nameParam).trim();
      if (decodedName) {
        mainTitle = `${decodedName} vous souhaite Bonne Fête de Tabaski 2026 ✨`;
        subTitle = `${decodedName} vous souhaite Bonne Fête de Tabaski 2026 | ALL GRAPHICS`;
        description = `Que cette fête de Tabaski apporte paix, bonheur, santé et prospérité à tous. Découvrez la carte personnalisée envoyée par ${decodedName}.`;
      }
    }

    let processedHtml = htmlContent;

    // 1. Replace the plain HTML <title> tag
    processedHtml = processedHtml.replace(
      /<title>[\s\S]*?<\/title>/i,
      `<title>${subTitle}</title>`
    );

    // 2. Replace Primary Meta Tags (using robust search pattern that doesn't break if minified or stripped of spaces)
    processedHtml = processedHtml.replace(
      /<meta\s+name="title"\s+content="[^"]*"\s*\/?>/gi,
      `<meta name="title" content="${mainTitle}" />`
    );
    processedHtml = processedHtml.replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/gi,
      `<meta name="description" content="${description}" />`
    );

    // 3. Replace Open Graph Title, Description and Absolute Image URL (Crucial for WhatsApp / Facebook / Instagram)
    processedHtml = processedHtml.replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/gi,
      `<meta property="og:title" content="${mainTitle}" />`
    );
    processedHtml = processedHtml.replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/gi,
      `<meta property="og:description" content="${description}" />`
    );
    processedHtml = processedHtml.replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/gi,
      `<meta property="og:image" content="${absoluteImageUrl}" />`
    );

    // 4. Replace Twitter Title, Description and Absolute Image URL
    processedHtml = processedHtml.replace(
      /<meta\s+property="twitter:title"\s+content="[^"]*"\s*\/?>/gi,
      `<meta property="twitter:title" content="${mainTitle}" />`
    );
    processedHtml = processedHtml.replace(
      /<meta\s+property="twitter:description"\s+content="[^"]*"\s*\/?>/gi,
      `<meta property="twitter:description" content="${description}" />`
    );
    processedHtml = processedHtml.replace(
      /<meta\s+property="twitter:image"\s+content="[^"]*"\s*\/?>/gi,
      `<meta property="twitter:image" content="${absoluteImageUrl}" />`
    );

    // 5. Inject or update the og:url meta tag
    if (processedHtml.includes('property="og:url"')) {
      processedHtml = processedHtml.replace(
        /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/gi,
        `<meta property="og:url" content="${absoluteUrl}" />`
      );
    } else {
      // Find a suitable place to inject it (right after og:type)
      processedHtml = processedHtml.replace(
        /<meta\s+property="og:type"\s+content="website"\s*\/?>/i,
        `<meta property="og:type" content="website" />\n    <meta property="og:url" content="${absoluteUrl}" />`
      );
    }

    return processedHtml;
  };

  // 1. Explicit high-performance route for the Tabaski Sheep/Ram image
  app.get('/tabaski_sheep_1779822617267.png', (req, res, next) => {
    let fileLocation = path.join(process.cwd(), 'public', 'tabaski_sheep_1779822617267.png');
    if (!fs.existsSync(fileLocation)) {
      fileLocation = path.join(process.cwd(), 'dist', 'tabaski_sheep_1779822617267.png');
    }
    
    if (fs.existsSync(fileLocation)) {
      // Force aggressive caching so social media robots load it instantly without timeouts
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      res.setHeader('Content-Type', 'image/png');
      return res.sendFile(fileLocation);
    }
    next();
  });

  // 2. Direct debugger endpoint to check parsed metadata and Open Graph outputs
  app.get('/api/test-og', (req, res) => {
    try {
      let template = '';
      if (process.env.NODE_ENV !== "production") {
        template = fs.readFileSync(path.resolve(process.cwd(), "index.html"), "utf-8");
      } else {
        template = fs.readFileSync(path.resolve(process.cwd(), "dist", "index.html"), "utf-8");
      }
      const htmlResult = getProcessedHtml(template, req);
      res.status(200).set({ "Content-Type": "text/html" }).send(htmlResult);
    } catch (e: any) {
      res.status(500).send(`Error: ${e.message}`);
    }
  });

  // Vite development middleware
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "custom",
    });
    
    app.use(vite.middlewares);

    app.get("*", async (req, res, next) => {
      const url = req.originalUrl;
      // Skip requests that seem to be files or internal Vite assets
      if (url.includes('.') && !url.includes('?')) {
        return next();
      }
      try {
        let template = fs.readFileSync(path.resolve(process.cwd(), "index.html"), "utf-8");
        template = await vite.transformIndexHtml(url, template);
        const html = getProcessedHtml(template, req);
        res.status(200).set({ "Content-Type": "text/html" }).end(html);
      } catch (e: any) {
        vite.ssrFixStacktrace(e);
        next(e);
      }
    });

  } else {
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), "dist");
    
    // Serve static files (but do not serve built index.html statically by default on root requests)
    app.use(express.static(distPath, { index: false }));

    app.get("*", (req, res, next) => {
      const url = req.originalUrl;
      if (url.includes('.') && !url.includes('?')) {
        return next();
      }
      try {
        const template = fs.readFileSync(path.join(distPath, "index.html"), "utf-8");
        const html = getProcessedHtml(template, req);
        res.status(200).set({ "Content-Type": "text/html" }).end(html);
      } catch (e) {
        next(e);
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server fully operative and listening on http://localhost:${PORT}`);
  });
}

startServer();
