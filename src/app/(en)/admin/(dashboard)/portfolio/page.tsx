export const dynamic = 'force-dynamic'

import Link from 'next/link'
import { Plus, ExternalLink } from 'lucide-react'
import dbConnect from '@/lib/mongodb'
import CaseStudyModel from '@/lib/models/CaseStudy'
import { ensureContentMigrated } from '@/lib/content-migration'
import { sortStudies, type CaseStudy } from '@/lib/portfolio'

export default async function AdminPortfolioPage() {
  await dbConnect()
  await ensureContentMigrated()
  const studies = sortStudies((await CaseStudyModel.find({}).lean()) as unknown as CaseStudy[])

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-white">Portfolio</h1>
          <p className="mt-1 text-[14px] text-white/40">
            {studies.length} {studies.length === 1 ? 'project' : 'projects'} shown on{' '}
            <a href="/work" target="_blank" className="text-teal hover:underline">/work</a> and the homepage, in the order below
          </p>
        </div>
        <Link
          href="/admin/portfolio/new"
          className="flex items-center gap-2 rounded-lg bg-teal px-4 py-2 text-[13px] font-semibold text-void hover:opacity-90"
        >
          <Plus size={15} />
          New Project
        </Link>
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border border-white/10">
        <table className="w-full text-[13px]">
          <thead>
            <tr className="border-b border-white/10 bg-white/5">
              <th className="px-4 py-3 text-left font-medium text-white/50">Client</th>
              <th className="px-4 py-3 text-left font-medium text-white/50">Title</th>
              <th className="px-4 py-3 text-left font-medium text-white/50">Completed</th>
              <th className="px-4 py-3 text-left font-medium text-white/50">English</th>
              <th className="px-4 py-3 text-left font-medium text-white/50">Arabic</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {studies.map((s) => (
              <tr key={s.slug} className="border-b border-white/5 hover:bg-white/[0.02]">
                <td className="px-4 py-3 font-medium text-white">
                  {s.client}
                  {s.pinned ? (
                    <span className="ml-2 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-white/60">
                      Pinned #{s.pinned}
                    </span>
                  ) : null}
                </td>
                <td className="max-w-xs truncate px-4 py-3 text-white/70">{s.title}</td>
                <td className="px-4 py-3 text-white/50">{s.date || s.year}</td>
                <td className="px-4 py-3"><Status on={s.published} /></td>
                <td className="px-4 py-3"><Status on={Boolean(s.publishedAr)} /></td>
                <td className="whitespace-nowrap px-4 py-3 text-right">
                  {s.published ? (
                    <a href={`/work/${s.slug}`} target="_blank" className="mr-4 inline-flex items-center gap-1 text-white/40 hover:text-teal">
                      View <ExternalLink size={11} />
                    </a>
                  ) : null}
                  <Link href={`/admin/portfolio/${s.slug}`} className="text-white/40 hover:text-teal">
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
            {studies.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-white/30">
                  No projects yet.{' '}
                  <Link href="/admin/portfolio/new" className="text-teal hover:underline">
                    Add the first one.
                  </Link>
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Status({ on }: { on: boolean }) {
  return (
    <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${on ? 'bg-teal/20 text-teal' : 'bg-white/10 text-white/40'}`}>
      {on ? 'Published' : 'Draft'}
    </span>
  )
}
