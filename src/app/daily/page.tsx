import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { dateKey } from '../../data/dailyStories'
import { getDailyStory } from '../../lib/grokDaily'
import { originFromHost } from '../../lib/site'
import { DailyClient } from './DailyClient'

type Props = {
  searchParams?: Promise<{ date?: string }>
}

function resolveDate(raw: string | undefined): string {
  if (raw && /^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw
  return dateKey()
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = (await searchParams) || {}
  const date = resolveDate(params.date)
  const { story } = await getDailyStory(date)

  const headerList = await headers()
  const origin = originFromHost(
    headerList.get('x-forwarded-host') || headerList.get('host'),
    headerList.get('x-forwarded-proto'),
  )
  const title = story ? `${story.title} · 光道每日繪卷` : '每日智慧繪卷 · 光道'
  const description =
    story?.wisdom ||
    (story?.story ? story.story.slice(0, 140) : '每日插畫與短篇故事，附靈修與留言。')
  const path = `/daily?date=${encodeURIComponent(date)}`
  const imagePath =
    story?.imageUrl && story.imageUrl.startsWith('/api/')
      ? `/api/daily/image?date=${encodeURIComponent(date)}`
      : story?.imageUrl || '/daily/default-hero.jpg'
  const imageUrl = imagePath.startsWith('http') ? imagePath : `${origin}${imagePath}`

  return {
    title,
    description,
    alternates: { canonical: `${origin}${path}` },
    openGraph: {
      title,
      description,
      url: `${origin}${path}`,
      siteName: '光道',
      locale: 'zh_HK',
      type: 'article',
      images: [
        {
          url: imageUrl,
          width: 784,
          height: 1168,
          alt: story?.title || '光道每日繪卷',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  }
}

export default function DailyPage() {
  return <DailyClient />
}
