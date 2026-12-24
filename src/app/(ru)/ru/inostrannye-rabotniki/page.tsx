import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import { FW, FW_PATHS } from '@/lib/foreign-workers'
import { ForeignWorkersPage } from '@/components/content/ForeignWorkersPage'

export const metadata: Metadata = pageMeta({
  title: FW.ru.metaTitle,
  absoluteTitle: true,
  description: FW.ru.metaDescription,
  path: FW_PATHS.ru,
  lang: 'ru',
})

export default function Page() {
  return <ForeignWorkersPage lang="ru" />
}
