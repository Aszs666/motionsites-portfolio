// Cloudflare Pages 免服务器边缘函数：上传图片或短视频至 Cloudflare R2
// 返回同域名 /api/media/... 路径，只需绑定 1 个域名即可同时访问网页与所有素材

interface Env {
  PORTFOLIO_BUCKET: {
    put(key: string, value: ArrayBuffer, options?: unknown): Promise<void>;
  };
  ADMIN_PASSWORD?: string;
}

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  const expectedToken = context.env.ADMIN_PASSWORD;
  const providedToken = context.request.headers.get('x-admin-token') || '';

  if (!expectedToken || providedToken !== expectedToken) {
    return new Response(JSON.stringify({ ok: false, error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }

  const url = new URL(context.request.url);
  const ext = (url.searchParams.get('ext') || 'webp').replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
  const client = (url.searchParams.get('client') || 'default').replace(/[^a-zA-Z0-9_-]/g, '');
  const contentType = context.request.headers.get('content-type') || 'application/octet-stream';

  const filename = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const key = `uploads/${client}/${filename}`;
  const buffer = await context.request.arrayBuffer();

  await context.env.PORTFOLIO_BUCKET.put(key, buffer, {
    httpMetadata: { contentType },
  });

  return new Response(
    JSON.stringify({
      ok: true,
      url: `/api/media/${key}`,
      size: buffer.byteLength,
    }),
    {
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    }
  );
};
