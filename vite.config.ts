import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'node:path';

function localStudioApiPlugin(): Plugin {
  return {
    name: 'local-studio-api',
    configureServer(server) {
      const publicDir = path.resolve(process.cwd(), 'public');
      const dataDir = path.join(publicDir, 'data');
      const uploadsDir = path.join(publicDir, 'uploads');
      const dbPath = path.join(dataDir, 'portfolios.json');

      const ensureDirs = () => {
        if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
        if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });
      };

      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith('/api/')) return next();

        ensureDirs();
        const url = new URL(req.url, 'http://localhost');

        // GET /api/portfolios -> 返回所有客户作品集列表与数据
        if (req.method === 'GET' && url.pathname === '/api/portfolios') {
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          if (!fs.existsSync(dbPath)) {
            res.end(JSON.stringify({ portfolios: null }));
            return;
          }
          const content = fs.readFileSync(dbPath, 'utf-8');
          res.end(content);
          return;
        }

        // PUT /api/portfolios -> 保存更新后的作品集 JSON
        if (req.method === 'PUT' && url.pathname === '/api/portfolios') {
          const chunks: Buffer[] = [];
          req.on('data', (chunk) => chunks.push(Buffer.from(chunk)));
          req.on('end', () => {
            try {
              const raw = Buffer.concat(chunks).toString('utf-8');
              JSON.parse(raw); // 校验合法 JSON
              fs.writeFileSync(dbPath, raw, 'utf-8');
              res.setHeader('Content-Type', 'application/json; charset=utf-8');
              res.end(JSON.stringify({ ok: true, mode: 'local-disk' }));
            } catch (err) {
              res.statusCode = 400;
              res.end(JSON.stringify({ ok: false, error: String(err) }));
            }
          });
          return;
        }

        // POST /api/upload?ext=webp&client=default -> 直接保存上传的图片/视频到 public/uploads
        if (req.method === 'POST' && url.pathname === '/api/upload') {
          const ext = (url.searchParams.get('ext') || 'webp').replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
          const client = (url.searchParams.get('client') || 'default').replace(/[^a-zA-Z0-9_-]/g, '');
          const clientUploadDir = path.join(uploadsDir, client);
          if (!fs.existsSync(clientUploadDir)) {
            fs.mkdirSync(clientUploadDir, { recursive: true });
          }

          const filename = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
          const filePath = path.join(clientUploadDir, filename);

          const chunks: Buffer[] = [];
          req.on('data', (chunk) => chunks.push(Buffer.from(chunk)));
          req.on('end', () => {
            try {
              const buffer = Buffer.concat(chunks);
              fs.writeFileSync(filePath, buffer);
              res.setHeader('Content-Type', 'application/json; charset=utf-8');
              res.end(
                JSON.stringify({
                  ok: true,
                  url: `/uploads/${client}/${filename}`,
                  size: buffer.length,
                })
              );
            } catch (err) {
              res.statusCode = 500;
              res.end(JSON.stringify({ ok: false, error: String(err) }));
            }
          });
          return;
        }

        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localStudioApiPlugin()],
  server: {
    watch: {
      ignored: ['**/studio-icon.ico', '**/launch-workbench.*', '**/standalone-server.ps1', '**/*.bat'],
    },
  },
});
