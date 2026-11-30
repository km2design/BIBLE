'use client'

import { useState } from 'react'
import { SITE_ORIGIN } from '../lib/site'

type Props = {
  date: string
  title: string
  wisdom: string
}

export function DailyShareButton({ date, title, wisdom }: Props) {
  const [status, setStatus] = useState('')

  async function share() {
    const url = `${SITE_ORIGIN}/daily?date=${encodeURIComponent(date)}`
    const text = `${title}\n「${wisdom}」\n— 光道每日繪卷`
    setStatus('')
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        await navigator.share({ title: `${title} · 光道`, text, url })
        setStatus('已開啟分享')
        return
      }
    } catch (error) {
      // User cancel — ignore; other errors fall through to clipboard.
      if (error instanceof DOMException && error.name === 'AbortError') return
    }
    try {
      await navigator.clipboard.writeText(`${text}\n${url}`)
      setStatus('連結已複製，可貼到 WhatsApp／IG')
    } catch {
      setStatus('請手動複製網址列連結')
    }
  }

  return (
    <div className="daily-share">
      <button type="button" className="btn soft" onClick={() => void share()}>
        分享今日繪卷
      </button>
      {status ? <p className="daily-share-status">{status}</p> : null}
    </div>
  )
}
