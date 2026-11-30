import { NextResponse } from 'next/server'
import { sql } from '../../../../../lib/db'
import { clientIp, takeRateLimit } from '../../../../../lib/rateLimit'

export const dynamic = 'force-dynamic'

const REASONS = new Set(['不當用語', '人身攻擊', '廣告／騷擾', '其他'])

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params
  if (!/^\d+$/.test(id) || id === '0') {
    return NextResponse.json({ error: '留言不存在' }, { status: 404 })
  }

  const ip = clientIp(request)
  const allowed = await takeRateLimit(`comment-report:${ip}`, 8, 60 * 60 * 1000)
  if (!allowed) {
    return NextResponse.json({ error: '檢舉太頻繁，請稍後再試' }, { status: 429 })
  }
  const perComment = await takeRateLimit(`comment-report:${ip}:${id}`, 1, 24 * 60 * 60 * 1000)
  if (!perComment) {
    return NextResponse.json({ error: '你已檢舉過這則留言' }, { status: 429 })
  }

  let payload: { reason?: string } = {}
  try {
    payload = (await request.json()) as { reason?: string }
  } catch {
    payload = {}
  }
  const reason = (payload.reason || '其他').trim().slice(0, 40)
  if (!REASONS.has(reason)) {
    return NextResponse.json({ error: '請選擇有效原因' }, { status: 400 })
  }

  try {
    const existing = await sql<{ id: string; hidden: boolean }>(
      `select id::text, hidden from comments where id = $1::bigint`,
      [id],
    )
    if (!existing[0] || existing[0].hidden) {
      return NextResponse.json({ error: '留言不存在' }, { status: 404 })
    }

    await sql(
      `insert into comment_reports (comment_id, reason, reporter_ip)
       values ($1::bigint, $2, $3)`,
      [id, reason, ip.slice(0, 64)],
    )

    const counted = await sql<{ c: number }>(
      `select count(*)::int as c from comment_reports where comment_id = $1::bigint`,
      [id],
    )
    const reports = counted[0]?.c ?? 1
    // Soft-hide after several independent reports (IP-capped above).
    if (reports >= 3) {
      await sql(`update comments set hidden = true where id = $1::bigint and hidden = false`, [
        id,
      ])
    }

    return NextResponse.json({
      ok: true,
      message:
        reports >= 3
          ? '已收到檢舉；此留言已暫時隱藏，待版主覆核。'
          : '已收到檢舉，謝謝你的提醒。版主會盡快查看。',
      hidden: reports >= 3,
    })
  } catch {
    return NextResponse.json({ error: '暫時無法送出檢舉' }, { status: 503 })
  }
}
