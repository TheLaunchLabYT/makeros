import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Play } from 'lucide-react'
import { Button, EmptyState } from '@/ui'
import { makeArt } from '../shared/art'
import { fmtTime } from '../shared/format'
import { ListButton, NETFLIX_RED, PlayButton, Row } from './parts'
import { titleById, titles } from './mock/data'

export default function TitlePage() {
  const { id = '' } = useParams()
  const nav = useNavigate()
  const t = titleById(id)
  if (!t) return <EmptyState title="Title not found" action={<Button onClick={() => nav('/netflix')}>Back to Netflix</Button>} />
  const similar = titles.filter((x) => x.id !== t.id && x.genres.some((g) => t.genres.includes(g)))
  return (
    <div className="h-full overflow-y-auto overscroll-contain pb-8">
      <div className="relative flex min-h-[16rem] items-end overflow-hidden bg-sidebar md:h-[min(46vh,22rem)]">
        <img src={makeArt(t.hue, t.variant, 'wide')} alt="" className="absolute inset-y-0 right-0 h-full w-full object-cover opacity-60 md:w-3/5" />
        <div className="absolute left-3 top-3 z-10"><Button variant="ghost" icon={<ArrowLeft size={16} />} onClick={() => nav('/netflix')}>Browse</Button></div>
        <div className="relative z-10 max-w-xl p-4 md:p-8">
          <h1 className="font-serif text-4xl md:text-5xl">{t.title}</h1>
          <div className="mt-4 flex flex-wrap gap-2"><PlayButton onClick={() => nav(`/netflix/watch/${t.id}`)} /><ListButton id={t.id} /></div>
        </div>
      </div>
      <div className="grid gap-6 px-4 py-6 md:grid-cols-[1fr_16rem] md:px-8">
        <div>
          <p className="text-sm text-text-2"><span className="text-success">{t.match}% match</span> · {t.year} · {t.rating} · {t.runtime}</p>
          <p className="mt-3 max-w-2xl text-base">{t.synopsis}</p>
          {t.episodes && (
            <section className="mt-6">
              <h2 className="mb-2 font-serif text-xl">Episodes</h2>
              <ul className="flex flex-col">
                {t.episodes.map((e) => (
                  <li key={e.id}>
                    <button onClick={() => nav(`/netflix/watch/${t.id}?ep=${e.n}`)} className="flex w-full items-center gap-4 rounded-md p-3 text-left hover:bg-surface-2">
                      <span className="w-6 text-lg text-text-2">{e.n}</span>
                      <span className="relative hidden aspect-video w-32 shrink-0 overflow-hidden rounded-sm sm:block"><img src={makeArt(t.hue + e.n * 9, e.n, 'wide')} alt="" className="h-full w-full object-cover" /><Play size={18} className="absolute inset-0 m-auto" /></span>
                      <span className="min-w-0 flex-1"><span className="block text-sm font-medium">{e.title}</span><span className="block text-xs text-text-2">{e.summary}</span></span>
                      <span className="text-xs text-text-2">{fmtTime(e.duration)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
        <dl className="space-y-2 text-sm">
          <div><dt className="text-text-2">Cast</dt><dd>{t.cast.join(', ')}</dd></div>
          <div><dt className="text-text-2">Genres</dt><dd>{t.genres.join(', ')}</dd></div>
          <div><dt className="text-text-2">Maturity</dt><dd><span className="rounded-sm border border-border px-1.5 text-xs" style={{ color: NETFLIX_RED }}>{t.rating}</span></dd></div>
        </dl>
      </div>
      {similar.length > 0 && <Row title="More like this" items={similar} />}
    </div>
  )
}
