'use client'

import { useEffect, useRef, useState } from 'react'

type Props = {
  date: string
  title: string
  wisdom: string
  imageUrl?: string
}

async function loadHeroFile(imageUrl: string, date: string): Promise<File | null> {
  try {
    const res = await fetch(imageUrl)
    if (!res.ok) return null
    const blob = await res.blob()
    if (!blob.type.startsWith('image/')) return null
    const ext = blob.type.includes('png') ? 'png' : 'jpg'
    return new File([blob], `guangdao-${date}.${ext}`, { type: blob.type })
  } catch {
    return null
  }
}

export function DailyShareButton({ date, title, wisdom, imageUrl }: Props) {
  const [status, setStatus] = useState('')
  const fileRef = useRef<File | null>(null)

  useEffect(() => {
    fileRef.current = null
    if (!imageUrl) return
    let cancelled = false
    void loadHeroFile(imageUrl, date).then((file) => {
      if (!cancelled) fileRef.current = file
    })
    return () => {
      cancelled = true
    }
  }, [imageUrl, date])

  async function share() {
    const origin = typeof window !== 'undefined' ? window.location.origin : ''
    const url = `${origin}/daily?date=${encodeURIComponent(date)}`
    const text = `${title}\n「${wisdom}」\n— 光道每日繪卷\n${url}`
    setStatus('')
    const file = fileRef.current
    const withImage =
      file && typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })
        ? { title: `${title} · 光道`, text, files: [file] }
        : null
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        await navigator.share(withImage ?? { title: `${title} · 光道`, text, url })
        setStatus(withImage ? '已開啟分享（含當日插畫）' : '已開啟分享')
        return
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return
      if (withImage) {
        try {
          await navigator.share({ title: `${title} · 光道`, text, url })
          setStatus('已開啟分享')
          return
        } catch (retry) {
          if (retry instanceof DOMException && retry.name === 'AbortError') return
        }
      }
    }
    try {
      await navigator.clipboard.writeText(`${text}`)
      setStatus('連結已複製。貼到 WhatsApp／IG 時，預覽會顯示當日插畫')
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
