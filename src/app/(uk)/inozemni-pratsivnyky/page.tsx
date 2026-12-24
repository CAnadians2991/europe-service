import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import { FW, FW_PATHS } from '@/lib/foreign-workers'
import { ForeignWorkersPage } from '@/components/content/ForeignWorkersPage'

export const metadata: Metadata = pageMeta({
  title: FW.uk.metaTitle,
  absoluteTitle: true,
  description: FW.uk.metaDescription,
  path: FW_PATHS.uk,
})

export default function Page() {
  return <ForeignWorkersPage lang="uk" />
}
