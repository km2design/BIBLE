export type BibleProgress = {
  bookId: string
  bookName: string
  chapter: number
  verse?: number
  updatedAt: string
}

const STORAGE_KEY = 'guangdao.bible.progress.v1'

export function readBibleProgress(): BibleProgress | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const value = JSON.parse(raw) as Partial<BibleProgress>
    if (!value.bookId || !value.bookName || !value.chapter) return null
    return {
      bookId: String(value.bookId),
      bookName: String(value.bookName),
      chapter: Number(value.chapter),
      verse: value.verse ? Number(value.verse) : undefined,
      updatedAt: value.updatedAt || new Date().toISOString(),
    }
  } catch {
    return null
  }
}

export function writeBibleProgress(next: Omit<BibleProgress, 'updatedAt'>): void {
  if (typeof window === 'undefined') return
  try {
    const payload: BibleProgress = {
      ...next,
      updatedAt: new Date().toISOString(),
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  } catch {
    /* ignore quota / private mode */
  }
}

export function bibleProgressHref(progress: BibleProgress): string {
  const base = `/bible/${encodeURIComponent(progress.bookId)}/${progress.chapter}`
  return progress.verse ? `${base}#v${progress.verse}` : base
}
