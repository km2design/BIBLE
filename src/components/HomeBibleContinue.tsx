'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { bibleProgressHref, readBibleProgress, type BibleProgress } from '../lib/bibleProgress'

export function HomeBibleContinue() {
  const [progress, setProgress] = useState<BibleProgress | null>(null)

  useEffect(() => {
    setProgress(readBibleProgress())
  }, [])

  if (!progress) return null

  return (
    <p className="home-continue">
      <Link className="btn soft" href={bibleProgressHref(progress)}>
        繼續閱讀 · {progress.bookName} {progress.chapter}章
        {progress.verse ? `:${progress.verse}` : ''}
      </Link>
    </p>
  )
}
