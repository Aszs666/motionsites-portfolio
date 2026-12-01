// Cloudflare Pages 免服务器边缘函数：读写 Cloudflare R2 中的 portfolios.json
// 访客（客户与 HR）GET 公开只读；制作者 PUT 需校验环境变量 ADMIN_PASSWORD

interface Env {
  PORTFOLIO_BUCKET: {
    get(key: string): Promise<{ text(): Promise<string> } | null>;
    put(key: string, value: string, options?: unknown): Promise<void>;
  };
  ADMIN_PASSWORD?: string;
}

const DB_KEY = 'data/portfolios.json';

export const onRequestGet = async (context: { env: Env }) => {
  if (!context.env.PORTFOLIO_BUCKET) {
    return new Response(JSON.stringify({ portfolios: null }), {
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }

  const obj = await context.env.PORTFOLIO_BUCKET.get(DB_KEY);
  if (!obj) {
    return new Response(JSON.stringify({ portfolios: null }), {
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }

  const text = await obj.text();
  return new Response(text, {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-cache',
    },
  });
};

export const onRequestPut = async (context: { request: Request; env: Env }) => {
  const expectedToken = context.env.ADMIN_PASSWORD;
  const providedToken = context.request.headers.get('x-admin-token') || '';

  if (!expectedToken || providedToken !== expectedToken) {
    return new Response(JSON.stringify({ ok: false, error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }

  const rawBody = await context.request.text();
  JSON.parse(rawBody);

  await context.env.PORTFOLIO_BUCKET.put(DB_KEY, rawBody, {
    httpMetadata: { contentType: 'application/json; charset=utf-8' },
  });

  return new Response(JSON.stringify({ ok: true, mode: 'cloudflare-r2' }), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
