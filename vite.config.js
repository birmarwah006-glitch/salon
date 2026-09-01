import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

function cmsApiPlugin() {
  const dataDir = path.resolve(process.cwd(), 'data');
  const uploadsDir = path.resolve(process.cwd(), 'public', 'uploads');
  const cmsFilePath = path.resolve(dataDir, 'cms_db.json');

  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }

  const readData = () => {
    try {
      if (fs.existsSync(cmsFilePath)) {
        const content = fs.readFileSync(cmsFilePath, 'utf-8');
        return JSON.parse(content);
      }
    } catch (e) {
      console.error('Error reading cms_db.json:', e);
    }
    return null;
  };

  const writeData = (data) => {
    fs.writeFileSync(cmsFilePath, JSON.stringify(data, null, 2), 'utf-8');
  };

  return {
    name: 'cms-full-api-plugin',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url.startsWith('/api/')) {
          return next();
        }

        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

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
          // POST /api/auth/login
          if (req.method === 'POST' && pathname === '/api/auth/login') {
            const body = await getBody();
            const adminPassword = process.env.ADMIN_PASSWORD || process.env.VITE_ADMIN_PASSWORD || 'aesthera2026';
            
            if (body.password === adminPassword) {
              res.statusCode = 200;
              return res.end(JSON.stringify({ 
                success: true, 
                token: `aesthera-admin-${Date.now()}` 
              }));
            } else {
              res.statusCode = 401;
              return res.end(JSON.stringify({ 
                success: false, 
                error: 'Invalid password credentials' 
              }));
            }
          }

          // GET /api/cms
          if (req.method === 'GET' && (pathname === '/api/cms' || pathname === '/api/portfolio')) {
            const data = readData();
            res.statusCode = 200;
            return res.end(JSON.stringify(data || {}));
          }

          // POST /api/cms
          if (req.method === 'POST' && pathname === '/api/cms') {
            const body = await getBody();
            writeData(body);
            res.statusCode = 200;
            return res.end(JSON.stringify({ success: true, data: body }));
          }

          // Legacy /api/portfolio compatibility
          if (req.method === 'POST' && pathname === '/api/portfolio') {
            const body = await getBody();
            let data = readData() || {};
            let portfolioList = data.portfolio || [];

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

            const newItem = {
              id: body.id || `item-${Date.now()}`,
              title: body.title || 'Untitled Portfolio Artwork',
              description: body.description || '',
              image: imagePath || '/assets/artist/artist-reference-01.png',
              order: Number(body.order) || portfolioList.length + 1,
              enabled: body.enabled !== undefined ? Boolean(body.enabled) : true,
              createdAt: new Date().toISOString()
            };

            portfolioList.push(newItem);
            data.portfolio = portfolioList;
            writeData(data);

            res.statusCode = 201;
            return res.end(JSON.stringify(newItem));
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
