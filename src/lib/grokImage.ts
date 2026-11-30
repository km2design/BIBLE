import { readFile } from 'node:fs/promises'
import path from 'node:path'
import type { DailyStory } from '../data/dailyStories'
import { buildChajiImagePrompt, CHAJI_IMAGE_REF_PATHS } from './chajiPrompt'

const IMAGE_MODEL = 'grok-imagine-image-2.0'
export const DEFAULT_HERO_PATH = '/daily/default-hero.jpg'

/** ~$0.04/image (1k low) + refs via edit — once per day via cron / admin GEN. */
export const IMAGE_COST_NOTE =
  'xAI grok-imagine-image-2.0 · ~US$0.04–0.05 per day (one image with cron, not per page view)'

export type GenerateStoryImageResult =
  | { ok: true; mime: string; bytes: Buffer }
  | { ok: false; error: string }

async function loadRefDataUrls(limit = 3): Promise<string[]> {
  const urls: string[] = []
  for (const rel of CHAJI_IMAGE_REF_PATHS) {
    if (urls.length >= limit) break
    try {
      const file = path.join(process.cwd(), rel)
      const buf = await readFile(file)
      if (buf.length < 1000) continue
      urls.push(`data:image/jpeg;base64,${buf.toString('base64')}`)
    } catch {
      /* skip missing ref */
    }
  }
  return urls
}

function decodeImagePayload(data: unknown): { mime: string; bytes: Buffer } | null {
  if (!data || typeof data !== 'object') return null
  const row = data as { b64_json?: string; url?: string }
  if (row.b64_json) {
    return { mime: 'image/jpeg', bytes: Buffer.from(row.b64_json, 'base64') }
  }
  return null
}

async function fetchUrlAsImage(url: string): Promise<{ mime: string; bytes: Buffer } | null> {
  try {
    const res = await fetch(url)
    if (!res.ok) return null
    const mime = res.headers.get('content-type') || 'image/jpeg'
    const bytes = Buffer.from(await res.arrayBuffer())
    if (bytes.length < 1000) return null
    return { mime, bytes }
  } catch {
    return null
  }
}

function summarizeXaiError(status: number, bodyText: string): string {
  let message = ''
  try {
    const json = JSON.parse(bodyText) as { error?: string; code?: string; message?: string }
    message = (json.error || json.message || '').trim()
  } catch {
    message = bodyText.trim().slice(0, 180)
  }
  if (/incorrect api key|invalid.*api key|unauthorized/i.test(message) || status === 401) {
    return 'XAI_API_KEY 無效（需 console.x.ai 的 xai-… 金鑰，不是 Cursor crsr_…）'
  }
  if (status === 403) return 'XAI_API_KEY 無權使用圖像 API（檢查 xAI 帳戶權限／帳單）'
  if (status === 429) return 'xAI 請求過於頻繁，請稍後再 GEN'
  if (status >= 500) return 'xAI 服務暫時失敗，請稍後再試'
  if (message) return `xAI：${message.slice(0, 160)}`
  return `xAI HTTP ${status}`
}

async function postImage(
  url: string,
  apiKey: string,
  body: Record<string, unknown>,
  timeoutMs: number,
): Promise<{ ok: true; data: unknown } | { ok: false; error: string }> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    })
    const text = await res.text()
    if (!res.ok) {
      return { ok: false, error: summarizeXaiError(res.status, text) }
    }
    try {
      return { ok: true, data: JSON.parse(text) as unknown }
    } catch {
      return { ok: false, error: 'xAI 回傳無法解析' }
    }
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      return { ok: false, error: 'xAI 圖像請求逾時，請再試一次' }
    }
    return { ok: false, error: '無法連線 xAI 圖像 API' }
  } finally {
    clearTimeout(timer)
  }
}

function pickImageFromResponse(data: unknown): { mime: string; bytes: Buffer } | null {
  const json = data as { data?: unknown[] }
  const first = json.data?.[0]
  const decoded = decodeImagePayload(first)
  if (decoded) return decoded
  const url = first && typeof first === 'object' ? (first as { url?: string }).url : undefined
  return null // url fetch handled by caller when needed
}

/**
 * Generate one 茶記大作戰-style story illustration with xAI Imagine.
 * Text-only generations first (reliable); optional edit with local refs afterward.
 */
export async function generateStoryImage(
  story: DailyStory,
  apiKey: string,
): Promise<GenerateStoryImageResult> {
  const prompt = buildChajiImagePrompt(story)
  const key = apiKey.trim()
  if (!key) return { ok: false, error: '缺少 XAI_API_KEY' }
  if (!/^xai-/i.test(key)) {
    return {
      ok: false,
      error: 'XAI_API_KEY 格式不像 xAI 金鑰（應以 xai- 開頭；Cursor crsr_ 金鑰不能 GEN 圖）',
    }
  }

  const baseBody = {
    model: IMAGE_MODEL,
    prompt,
    n: 1,
    aspect_ratio: '2:3',
    resolution: '1k',
    quality: 'low',
    response_format: 'b64_json',
  }

  // Primary: text-only generations (no huge ref upload; fails fast on bad keys).
  const gen = await postImage(
    'https://api.x.ai/v1/images/generations',
    key,
    baseBody,
    55_000,
  )
  if (gen.ok) {
    const json = gen.data as { data?: Array<{ b64_json?: string; url?: string }> }
    const first = json.data?.[0]
    const decoded = decodeImagePayload(first)
    if (decoded) return { ok: true, ...decoded }
    if (first?.url) {
      const fromUrl = await fetchUrlAsImage(first.url)
      if (fromUrl) return { ok: true, ...fromUrl }
    }
    return { ok: false, error: 'xAI 有回應但沒有圖像資料' }
  }

  // If generations failed for auth/billing, don't bother with edits.
  if (/無效|無權|缺少|xai-/i.test(gen.error)) {
    return gen
  }

  // Optional: style lock via edits with one poster ref (short timeout).
  const refs = await loadRefDataUrls(1)
  if (refs.length > 0) {
    const edit = await postImage(
      'https://api.x.ai/v1/images/edits',
      key,
      {
        ...baseBody,
        image: { url: refs[0], type: 'image_url' },
      },
      45_000,
    )
    if (edit.ok) {
      const decoded = pickImageFromResponse(edit.data)
      if (decoded) return { ok: true, ...decoded }
      const first = (edit.data as { data?: Array<{ url?: string }> }).data?.[0]
      if (first?.url) {
        const fromUrl = await fetchUrlAsImage(first.url)
        if (fromUrl) return { ok: true, ...fromUrl }
      }
    }
  }

  return gen
}

/** Safe for admin UI: presence + prefix check only (never the value). */
export function describeXaiKeyEnv(raw: string | undefined): {
  present: boolean
  looksLikeXai: boolean
  hint: string
} {
  const key = raw?.trim() || ''
  const present = key.length > 0
  const looksLikeXai = /^xai-/i.test(key)
  if (!present) {
    return { present: false, looksLikeXai: false, hint: '執行環境未讀到 XAI_API_KEY（請確認 App Secrets 已綁定並重新 Publish）' }
  }
  if (!looksLikeXai) {
    return {
      present: true,
      looksLikeXai: false,
      hint: '已讀到密鑰，但不是 xai- 開頭（Cursor crsr_ 金鑰無法呼叫 xAI 圖像 API）',
    }
  }
  return { present: true, looksLikeXai: true, hint: '已讀到 xai- 格式金鑰' }
}

export function storyImagePublicUrl(date: string): string {
  return `/api/daily/image?date=${encodeURIComponent(date)}`
}
