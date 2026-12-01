// Cloudflare Pages 免服务器边缘函数：同域名读取 R2 中的图片与视频并启用全球 CDN 长效缓存

interface Env {
  PORTFOLIO_BUCKET: {
    get(key: string): Promise<{
      body: ReadableStream;
      httpMetadata?: { contentType?: string };
    } | null>;
  };
}

export const onRequestGet = async (context: {
  params: { path?: string[] | string };
  env: Env;
}) => {
  const rawPath = context.params.path;
  const key = Array.isArray(rawPath) ? rawPath.join('/') : String(rawPath || '');

  if (!key || !context.env.PORTFOLIO_BUCKET) {
    return new Response('Not Found', { status: 404 });
  }

  const obj = await context.env.PORTFOLIO_BUCKET.get(key);
  if (!obj) {
    return new Response('Not Found', { status: 404 });
  }

  return new Response(obj.body, {
    headers: {
      'Content-Type': obj.httpMetadata?.contentType || 'application/octet-stream',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
