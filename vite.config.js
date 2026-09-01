import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

function cmsApiPlugin() {
  const dataDir = path.resolve(process.cwd(), 'data');
  const uploadsDir = path.resolve(process.cwd(), 'public', 'uploads');
  const dataFilePath = path.resolve(dataDir, 'portfolio.json');

  // Ensure directories exist
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }

  // Initial seed data if file doesn't exist
  if (!fs.existsSync(dataFilePath)) {
    const seed = [
      {
        id: "ref-01",
        title: "Artist Work Reference 01",
        description: "Signature dry sculpting and natural volume enhancement",
        image: "/assets/artist/artist-reference-01.png",
        fallbackImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
        order: 1,
        enabled: true
      },
      {
        id: "ref-02",
        title: "Artist Work Reference 02",
        description: "Moisture-lock hydration and crown shape definition",
        image: "/assets/artist/artist-reference-02.png",
        fallbackImage: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80",
        order: 2,
        enabled: true
      },
      {
        id: "ref-03",
        title: "Artist Work Reference 03",
        description: "Botanical steam therapy finish enhancing natural shine and spring",
        image: "/assets/artist/artist-reference-03.png",
        fallbackImage: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
        order: 3,
        enabled: true
      },
      {
        id: "ref-04",
        title: "Artist Work Reference 04",
        description: "Custom botanical gloss and texture sculpting",
        image: "/assets/artist/artist-reference-04.png",
        fallbackImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
        order: 4,
        enabled: true
      }
    ];
    fs.writeFileSync(dataFilePath, JSON.stringify(seed, null, 2), 'utf-8');
  }

  const readData = () => {
    try {
      const content = fs.readFileSync(dataFilePath, 'utf-8');
      return JSON.parse(content);
    } catch {
      return [];
    }
  };

  const writeData = (data) => {
    fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2), 'utf-8');
  };

  return {
    name: 'cms-api-plugin',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url.startsWith('/api/portfolio')) {
          return next();
        }

        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

        if (req.method === 'OPTIONS') {
          res.statusCode = 204;
          return res.end();
        }

        const getBody = () => new Promise((resolve, reject) => {
          let body = '';
          req.on('data', chunk => body += chunk);
          req.on('end', () => {
            try {
              resolve(body ? JSON.parse(body) : {});
            } catch (err) {
              reject(err);
            }
          });
        });

        const url = new URL(req.url, `http://${req.headers.host}`);
        const pathname = url.pathname;

        try {
          // GET /api/portfolio
          if (req.method === 'GET' && pathname === '/api/portfolio') {
            const data = readData();
            data.sort((a, b) => (a.order || 0) - (b.order || 0));
            res.statusCode = 200;
            return res.end(JSON.stringify(data));
          }

          // POST /api/portfolio/reorder
          if (req.method === 'POST' && pathname === '/api/portfolio/reorder') {
            const body = await getBody();
            const { ids } = body;
            if (Array.isArray(ids)) {
              let data = readData();
              data = data.map(item => {
                const newIdx = ids.indexOf(item.id);
                if (newIdx !== -1) {
                  return { ...item, order: newIdx + 1 };
                }
                return item;
              });
              writeData(data);
              return res.end(JSON.stringify({ success: true, data }));
            }
          }

          // POST /api/portfolio (Add item)
          if (req.method === 'POST' && pathname === '/api/portfolio') {
            const body = await getBody();
            let imagePath = body.image || '';

            if (imagePath.startsWith('data:image')) {
              const matches = imagePath.match(/^data:image\/([a-zA-Z0-9]+);base64,(.+)$/);
              if (matches) {
                const ext = matches[1] === 'jpeg' ? 'jpg' : matches[1];
                const base64Data = matches[2];
                const fileName = `portfolio-${Date.now()}.${ext}`;
                const savePath = path.resolve(uploadsDir, fileName);
                fs.writeFileSync(savePath, Buffer.from(base64Data, 'base64'));
                imagePath = `/uploads/${fileName}`;
              }
            }

            const data = readData();
            const newItem = {
              id: body.id || `item-${Date.now()}`,
              title: body.title || 'Untitled Portfolio Artwork',
              description: body.description || '',
              image: imagePath || '/assets/artist/artist-reference-01.png',
              order: Number(body.order) || data.length + 1,
              enabled: body.enabled !== undefined ? Boolean(body.enabled) : true,
              createdAt: new Date().toISOString()
            };

            data.push(newItem);
            data.sort((a, b) => a.order - b.order);
            writeData(data);

            res.statusCode = 201;
            return res.end(JSON.stringify(newItem));
          }

          // PUT /api/portfolio/:id (Update item)
          if (req.method === 'PUT' && pathname.startsWith('/api/portfolio/')) {
            const id = pathname.replace('/api/portfolio/', '');
            const body = await getBody();
            let data = readData();

            let imagePath = body.image;
            if (imagePath && imagePath.startsWith('data:image')) {
              const matches = imagePath.match(/^data:image\/([a-zA-Z0-9]+);base64,(.+)$/);
              if (matches) {
                const ext = matches[1] === 'jpeg' ? 'jpg' : matches[1];
                const base64Data = matches[2];
                const fileName = `portfolio-${Date.now()}.${ext}`;
                const savePath = path.resolve(uploadsDir, fileName);
                fs.writeFileSync(savePath, Buffer.from(base64Data, 'base64'));
                imagePath = `/uploads/${fileName}`;
              }
            }

            let found = false;
            data = data.map(item => {
              if (item.id === id) {
                found = true;
                return {
                  ...item,
                  title: body.title !== undefined ? body.title : item.title,
                  description: body.description !== undefined ? body.description : item.description,
                  image: imagePath || item.image,
                  order: body.order !== undefined ? Number(body.order) : item.order,
                  enabled: body.enabled !== undefined ? Boolean(body.enabled) : item.enabled,
                  updatedAt: new Date().toISOString()
                };
              }
              return item;
            });

            if (!found) {
              res.statusCode = 404;
              return res.end(JSON.stringify({ error: 'Item not found' }));
            }

            data.sort((a, b) => a.order - b.order);
            writeData(data);

            res.statusCode = 200;
            return res.end(JSON.stringify({ success: true, data }));
          }

          // DELETE /api/portfolio/:id
          if (req.method === 'DELETE' && pathname.startsWith('/api/portfolio/')) {
            const id = pathname.replace('/api/portfolio/', '');
            let data = readData();
            data = data.filter(item => item.id !== id);
            writeData(data);
            res.statusCode = 200;
            return res.end(JSON.stringify({ success: true, id }));
          }

        } catch (err) {
          res.statusCode = 500;
          return res.end(JSON.stringify({ error: err.message }));
        }

        next();
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), cmsApiPlugin()],
  server: {
    port: 3000,
    open: true
  }
});
