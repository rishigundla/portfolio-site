import PageHeader from '../layout/PageHeader'
import { skills } from '../../data/skills'
import { chip, label, panel } from '../ui'

export default function SkillsPage({ route }) {
  return (
    <>
      <PageHeader title="Skills" intro={route.intro} />

      <section aria-labelledby="core-stack" className="mb-8">
        <h2 id="core-stack" className={`${label} mb-2`}>Core stack</h2>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {skills.core.map((tool) => (
            <li key={tool.name} className={`${panel} flex flex-col p-4`}>
              <div className="mb-2 flex items-baseline justify-between gap-2">
                <h3 className="font-bold text-ink">{tool.name}</h3>
                <span className={`${chip} px-2 py-0.5 text-xs font-semibold text-accent`}>{tool.years}</span>
              </div>
              <p className="text-[13px] leading-relaxed text-body">{tool.use}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="all-skills">
        <h2 id="all-skills" className={`${label} mb-2`}>All skills by area</h2>
        <div className={`${panel} grid grid-cols-1 md:grid-cols-5`}>
          {skills.groups.map((g) => (
            <div key={g.name} className="border-b border-line p-4 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0">
              <h3 className="mb-3 min-h-9 text-[13.5px] font-semibold leading-snug text-accent">{g.name}</h3>
              <ul className="space-y-1 text-[13.5px] text-body">
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
