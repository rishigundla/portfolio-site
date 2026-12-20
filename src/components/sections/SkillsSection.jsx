import SectionHeader from '../layout/SectionHeader'
import { skills } from '../../data/skills'
import { sectionCopy } from '../../data/sectionCopy'
import { card, label } from '../ui'

export default function SkillsSection() {
  const copy = sectionCopy.skills
  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
        <SectionHeader kicker={copy.kicker} title={copy.title} path="/skills" />
        <div role="region" aria-labelledby="core-stack" className="mb-10">
          <p id="core-stack" className={`${label} mb-3 uppercase tracking-[0.07em]`}>Core stack</p>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {skills.core.map((tool) => (
              <li key={tool.name} className={`${card} p-5`} data-reveal>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-ink">{tool.name}</h3>
                  <small className="font-bold text-accent">{tool.years}</small>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-body">{tool.use}</p>
              </li>
            ))}
          </ul>
        </div>
        <div role="region" aria-labelledby="all-skills" data-reveal>
          <p id="all-skills" className={`${label} mb-3 uppercase tracking-[0.07em]`}>All skills by area</p>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {skills.groups.map((g) => (
              <div key={g.name}>
                <h3 className="mb-2.5 text-sm font-bold text-ink">{g.name}</h3>
                <ul className="space-y-1 text-sm leading-relaxed text-body">
                  {g.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
