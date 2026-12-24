import { FW, FW_PATHS, awUrl, type FwLang, type Rich } from '@/lib/foreign-workers'
import { IconArrow } from '@/components/ui/icons'
import { PageHero } from './PageHero'

/** figures never break across lines: «11 073 грн», «30–40 днів», «7–8 осіб» (no-break space; word joiners around a range dash) */
const nb = (s: string) =>
  s
    .replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
    .replace(/(\d) (?=грн|€|дн|міс|мес|осіб|люд|чел)/g, '$1\u00a0')
    .replace(/(\d)–(?=\d)/g, '$1\u2060–\u2060')

/** text with Asia Work links (followed, new tab: the visitor keeps our page open) */
function Text({ parts, lang }: { parts: Rich; lang: FwLang }) {
  return (
    <>
      {parts.map((p, i) =>
        typeof p === 'string' ? (
          nb(p)
        ) : (
          <a key={i} href={awUrl(p.href, lang)} target="_blank" rel="noopener">
            {p.text}
          </a>
        ),
      )}
    </>
  )
}

/** «Іноземні працівники»: for employers in Ukraine — why, how it works, time and cost, how to start (→ Asia Work) */
export function ForeignWorkersPage({ lang }: { lang: FwLang }) {
  const t = FW[lang]
  const crumbs = [
    { name: t.home, path: lang === 'uk' ? '/' : '/ru' },
    { name: t.h1, path: FW_PATHS[lang] },
  ]
  return (
    <>
      <PageHero title={t.h1} text={nb(t.lead)} crumbs={crumbs} />
      <div className="container-x py-10 sm:py-14">
        <article className="prose-pw max-w-[780px] [&>h2:first-child]:mt-0 [&>h2:first-child]:border-0 [&>h2:first-child]:pt-0">
          <h2>{t.whyTitle}</h2>
          {t.why.map((p, i) => (
            <p key={i}>
              <Text parts={p} lang={lang} />
            </p>
          ))}

          <h2>{t.howTitle}</h2>
          <ol>
            {t.steps.map(([title, text]) => (
              <li key={title}>
                <strong className="font-semibold text-ink">{title}.</strong> {nb(text)}
              </li>
            ))}
          </ol>
          <p>
            <Text parts={t.howMore} lang={lang} />
          </p>

          <h2>{t.costTitle}</h2>
          <p>{nb(t.timing)}</p>
          {/* one card: rows on a phone, three columns from sm */}
          <dl className="my-6 grid divide-y divide-line rounded-[18px] bg-white ring-1 ring-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {t.costs.map(([v, l]) => (
              <div key={v} className="px-5 py-4 sm:py-5">
                <dt className="font-display text-[22px] font-semibold leading-none tracking-[-0.02em] text-ink tabular-nums sm:text-[26px]">{nb(v)}</dt>
                <dd className="mt-1.5 text-[14.5px] leading-snug text-ink-2">{nb(l)}</dd>
              </div>
            ))}
          </dl>
          {t.costNotes.map((p, i) => (
            <p key={i}>
              <Text parts={p} lang={lang} />
            </p>
          ))}

          <h2>{t.startTitle}</h2>
          {t.start.map((p, i) => (
            <p key={i}>
              <Text parts={p} lang={lang} />
            </p>
          ))}
        </article>
        <a href={awUrl('/', lang)} target="_blank" rel="noopener" className="btn-accent mt-6 !h-auto !min-h-[52px] max-w-full !px-7 !py-3.5 text-left !leading-snug">
          {t.cta} <IconArrow className="size-4 shrink-0" />
        </a>
      </div>
    </>
  )
}
