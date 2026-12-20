import SectionHeader from '../layout/SectionHeader'
import ToolLogo from '../ToolLogo'
import { ChartIcon, DatabaseIcon, GearIcon, ShieldIcon, SparkleIcon } from '../icons'
import { skills } from '../../data/skills'
import { sectionCopy } from '../../data/sectionCopy'
import { card, container, label } from '../ui'

// Icons for the five resume groups, in resume order.
const AREA_ICON = [DatabaseIcon, ShieldIcon, GearIcon, ChartIcon, SparkleIcon]
const CORE = skills.core.map((t) => t.name)
const LONGEST = Math.max(...skills.core.map((t) => parseInt(t.years, 10)))

// The longest bar fills 78 percent of its column, leaving room for the label.
function barWidth(years) {
  return `${Math.round((years / LONGEST) * 78 * 10) / 10}%`
}

export default function SkillsSection() {
  const copy = sectionCopy.skills
  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className={container}>
        <SectionHeader kicker={copy.kicker} title={copy.title} />
        <div role="region" aria-labelledby="core-stack" className="mb-12" data-reveal>
          <p id="core-stack" className={`${label} mb-3 uppercase tracking-[0.07em]`}>Core stack</p>
          <ul className={`${card} px-5 py-2 sm:px-6`}>
            {skills.core.map((tool) => {
              const years = parseInt(tool.years, 10)
              return (
                <li
                  key={tool.name}
                  className="grid gap-2.5 border-t border-[#eef1f4] py-4 first:border-t-0 md:grid-cols-[170px_1fr_1.25fr] md:items-center md:gap-6"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-8 w-8 flex-none place-items-center rounded-lg bg-band">
                      <ToolLogo name={tool.name} className="h-[19px] w-[19px]" />
                    </span>
                    <h3 className="text-[15.5px] font-bold text-ink">{tool.name}</h3>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <i
                      data-bar
                      style={{ width: barWidth(years) }}
                      className="block h-3 rounded-md bg-gradient-to-r from-accent to-[#14a394]"
                      aria-hidden="true"
                    />
                    <b className="whitespace-nowrap text-[15px] font-extrabold text-ink">{years}+ years</b>
                  </div>
                  <p className="text-sm leading-relaxed text-body">{tool.use}</p>
                </li>
              )
            })}
          </ul>
        </div>
        <div role="region" aria-labelledby="all-skills" data-reveal>
          <p id="all-skills" className={`${label} mb-3 uppercase tracking-[0.07em]`}>All skills by area</p>
          <div className={`${card} px-5 py-1.5 sm:px-6`}>
            {skills.groups.map((g, i) => {
              const Icon = AREA_ICON[i] ?? SparkleIcon
              return (
                <div
                  key={g.name}
                  className="grid gap-3 border-t border-[#eef1f4] py-5 first:border-t-0 md:grid-cols-[250px_1fr] md:gap-6"
                >
                  <div className="flex items-start gap-3">
                    <span className="grid h-9 w-9 flex-none place-items-center rounded-[10px] bg-tint text-accent">
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <div>
                      <h3 className="text-[15px] font-bold leading-snug text-ink">{g.name}</h3>
                      <span className="text-[12.5px] text-muted">{g.items.length} skills</span>
                    </div>
                  </div>
                  <ul className="flex flex-wrap content-start gap-1.5">
                    {g.items.map((item) => (
                      <li
                        key={item}
                        className={`rounded-lg border px-2.5 py-1 text-[13px] font-semibold ${
                          CORE.includes(item)
                            ? 'border-accent bg-accent text-white'
                            : 'border-line bg-band text-body'
                        }`}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
