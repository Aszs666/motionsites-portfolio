import type { PortfolioStore } from '../types';

const LOCAL_FALLBACK_KEY = 'motionsites_portfolio_store_v1';

/**
 * 计算最大公约数并简化宽高比，保证瀑布流错落自然
 */
export function formatAspectRatio(width: number, height: number): string {
  if (!width || !height) return '16 / 10';
  const ratio = width / height;
  // 限制极端长图在列表卡片中的比例（避免一张超长截图撑爆整列，长图在详情页完整展示）
  if (ratio < 0.68) return '3 / 4';
  if (ratio > 2.2) return '21 / 10';
  return `${Math.round(width)} / ${Math.round(height)}`;
}

/**
 * 浏览器端自动将大图转换为轻量高清 WebP，确保国内 HR 秒开不卡顿
 * 同时返回原始图片的真实宽高比
 */
export async function processImageFile(
  file: File,
  options: { maxWidth?: number; quality?: number; keepOriginal?: boolean } = {}
): Promise<{ blob: Blob; ext: string; aspectRatio: string; width: number; height: number }> {
  const { maxWidth = 1920, quality = 0.86, keepOriginal = false } = options;

  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const naturalW = img.naturalWidth || 1600;
      const naturalH = img.naturalHeight || 1000;
      const aspectRatio = formatAspectRatio(naturalW, naturalH);

      // GIF 或 SVG 或勾选保留原图时不走 Canvas 重编码（保留动图/矢量）
      const rawExt = (file.name.split('.').pop() || 'png').toLowerCase();
      if (keepOriginal || rawExt === 'gif' || rawExt === 'svg') {
        URL.revokeObjectURL(objectUrl);
        resolve({
          blob: file,
          ext: rawExt,
          aspectRatio,
          width: naturalW,
          height: naturalH,
        });
        return;
      }

      let targetW = naturalW;
      let targetH = naturalH;
      // 如果是超长 UI 设计稿（高度远大于宽度），按宽度上限缩放，防止长图模糊
      if (targetW > maxWidth) {
        const scale = maxWidth / targetW;
        targetW = Math.round(targetW * scale);
        targetH = Math.round(targetH * scale);
      }

      const canvas = document.createElement('canvas');
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        URL.revokeObjectURL(objectUrl);
        resolve({ blob: file, ext: rawExt, aspectRatio, width: naturalW, height: naturalH });
        return;
      }

      ctx.drawImage(img, 0, 0, targetW, targetH);
      canvas.toBlob(
        (webpBlob) => {
          URL.revokeObjectURL(objectUrl);
          if (webpBlob) {
            resolve({
              blob: webpBlob,
              ext: 'webp',
              aspectRatio,
              width: naturalW,
              height: naturalH,
            });
          } else {
            resolve({ blob: file, ext: rawExt, aspectRatio, width: naturalW, height: naturalH });
          }
        },
        'image/webp',
        quality
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('图片读取失败，请确认文件格式有效'));
    };
    img.src = objectUrl;
  });
}

/**
 * 读取视频文件的真实宽高比并提取首帧作为默认 WebP 封面兜底图
 */
export async function inspectVideoFile(
  file: File
): Promise<{ aspectRatio: string; posterBlob?: Blob }> {
  return new Promise((resolve) => {
    const objectUrl = URL.createObjectURL(file);
    const video = document.createElement('video');
    video.preload = 'metadata';
    video.muted = true;
    video.playsInline = true;

    const cleanup = () => {
      URL.revokeObjectURL(objectUrl);
    };

    video.onloadeddata = () => {
      const w = video.videoWidth || 1600;
      const h = video.videoHeight || 900;
      const aspectRatio = formatAspectRatio(w, h);

      try {
        const canvas = document.createElement('canvas');
        canvas.width = Math.min(w, 1280);
        canvas.height = Math.round((canvas.width / w) * h);
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          canvas.toBlob(
            (blob) => {
              cleanup();
              resolve({ aspectRatio, posterBlob: blob || undefined });
            },
            'image/webp',
            0.82
          );
          return;
        }
      } catch {
        // 忽略抽帧异常
      }
      cleanup();
      resolve({ aspectRatio });
    };

    video.onerror = () => {
      cleanup();
      resolve({ aspectRatio: '16 / 9' });
    };

    video.src = objectUrl;
  });
}

/**
 * 上传文件到无服务器接口（本地写 public/uploads，线上写 Cloudflare R2）
 * 若接口未绑定（纯静态离线预览），自动降级转 DataURL 确保立即可预览
 */
export async function uploadAsset(
  blob: Blob,
  ext: string,
  clientSlug: string,
  adminToken?: string
): Promise<string> {
  try {
    const headers: Record<string, string> = {
      'Content-Type': blob.type || 'application/octet-stream',
    };
    if (adminToken) {
      headers['x-admin-token'] = adminToken;
    }

    const res = await fetch(
      `/api/upload?ext=${encodeURIComponent(ext)}&client=${encodeURIComponent(clientSlug)}`,
      {
        method: 'POST',
        headers,
        body: blob,
      }
    );

    if (res.ok) {
      const data = await res.json();
      if (data?.url) return data.url as string;
    } else if (res.status === 401) {
      throw new Error('管理口令校验失败，请检查管理员密码');
    }
  } catch (err) {
    if (err instanceof Error && err.message.includes('管理口令')) {
      throw err;
    }
    // 降级为本地 Data URL
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('本地编码失败'));
    reader.readAsDataURL(blob);
  });
}

export async function loadPortfolioStore(fallback: PortfolioStore): Promise<PortfolioStore> {
  try {
    const res = await fetch('/api/portfolios', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      if (data && data.portfolios && Object.keys(data.portfolios).length > 0) {
        return data as PortfolioStore;
      }
    }
  } catch {
    // 尝试读取静态 JSON 或本地缓存
  }

  try {
    const staticRes = await fetch('/data/portfolios.json', { cache: 'no-store' });
    if (staticRes.ok) {
      const staticData = await staticRes.json();
      if (staticData && staticData.portfolios && Object.keys(staticData.portfolios).length > 0) {
        return staticData as PortfolioStore;
      }
    }
  } catch {
    // 忽略
  }

  try {
    const cached = localStorage.getItem(LOCAL_FALLBACK_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (parsed?.portfolios) return parsed as PortfolioStore;
    }
  } catch {
    // 忽略
  }

  return fallback;
}

export async function savePortfolioStore(
  store: PortfolioStore,
  adminToken?: string
): Promise<{ mode: 'cloud' | 'local-browser' }> {
  try {
    localStorage.setItem(LOCAL_FALLBACK_KEY, JSON.stringify(store));
  } catch {
    // localStorage 满时跳过缓存
  }

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (adminToken) {
    headers['x-admin-token'] = adminToken;
  }

  const res = await fetch('/api/portfolios', {
    method: 'PUT',
    headers,
    body: JSON.stringify(store, null, 2),
  });

  if (res.status === 401) {
    throw new Error('管理口令错误，无法写入云端');
  }

  if (res.ok) {
    return { mode: 'cloud' };
  }

  return { mode: 'local-browser' };
}
