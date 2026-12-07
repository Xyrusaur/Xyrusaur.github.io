import { Braces, Code, Cpu, FileCode2, Palette, Paintbrush, Terminal } from 'lucide-react'

import { languages, site } from '../../data/site'
import { TerminalWindow } from '../components/Terminal'
import { Reveal } from '../components/motion'

const quote = (value: string) => JSON.stringify(value)

function languageIcon(name: string) {
  switch (name) {
    case 'HTML':
      return Code
    case 'CSS':
      return Palette
    case 'SCSS':
      return Paintbrush
    case 'JavaScript':
    case 'TypeScript':
      return Braces
    case 'Python':
      return FileCode2
    case 'C++':
    case 'C#':
      return Cpu
    case 'Bash':
      return Terminal
    default:
      return Braces
  }
}

export function About() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-28 sm:px-8 sm:pt-36">
      <Reveal>
        <p className="text-[10px] uppercase tracking-[0.24em] text-accent">~/about</p>
        <h1 className="mt-4 text-[clamp(46px,8vw,88px)] leading-[0.95] font-bold tracking-[-0.06em]">
          whoami<span className="text-accent">.</span>
        </h1>
      </Reveal>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14">
        <div>
          <Reveal>
            <p className="text-[clamp(18px,2.2vw,23px)] leading-[1.55] text-fg">
              I'm Xyrus, a 15-year-old student at {site.school}. I build hardware and software projects in my
              spare time — ESP32 firmware, sensor data pipelines, web dashboards and the 3D-printed parts that
              hold them together.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-6 space-y-4 text-[13.5px] leading-relaxed text-muted">
            <p>
              I like the point where a project stops being code on a screen and becomes something you can pick
              up. That has meant moving between a soldering iron, a CAD file and a code editor — and being
              comfortable being bad at all three for a while. My first deployed site was a game wiki; these
              days I move between hardware and the web.
            </p>
            <p>
              Outside of school my time goes into robotics, 3D printing and War Thunder, usually in that order.
              I'm still early in all of this, which is the fun part: there is always a smaller, faster version
              to build next.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-8">
            <p className="text-[10px] uppercase tracking-[0.22em] text-faint">currently into</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {site.hobbies.map((hobby) => (
                <li key={hobby} className="border border-line bg-surface px-3 py-1.5 text-[10.5px] text-accent">
                  {hobby}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="min-w-0">
          <TerminalWindow title={site.prompt}>
            <p className="mb-5 text-[11px] text-muted">
              <span className="text-accent">&gt;</span> cat profile.json
            </p>
            <pre
              tabIndex={0}
              aria-label="Profile JSON"
              className="max-w-full overflow-x-auto text-[11px] leading-[1.9] sm:text-[12px]"
            >
              <code>
                <span className="text-faint">{'{'}</span>
                {[
                  ['name', quote(site.name)],
                  ['age', String(site.age)],
                  ['school', quote(site.school)],
                  ['location', quote(site.location)],
                ].map(([key, value]) => (
                  <span key={key} className="block pl-4">
                    <span className="text-muted">&quot;{key}&quot;</span>
                    <span className="text-faint">: </span>
                    <span className="text-accent">{value}</span>
                    <span className="text-faint">,</span>
                  </span>
                ))}
                <span className="block pl-4">
                  <span className="text-muted">&quot;hobbies&quot;</span>
                  <span className="text-faint">: [</span>
                </span>
                {site.hobbies.map((hobby, index) => (
                  <span key={hobby} className="block pl-8">
                    <span className="text-accent">{quote(hobby)}</span>
                    {index < site.hobbies.length - 1 && <span className="text-faint">,</span>}
                  </span>
                ))}
                <span className="block pl-4 text-faint">],</span>
                <span className="block pl-4">
                  <span className="text-muted">&quot;status&quot;</span>
                  <span className="text-faint">: </span>
                  <span className="text-accent">&quot;building&quot;</span>
                </span>
                <span className="text-faint">{'}'}</span>
              </code>
            </pre>
          </TerminalWindow>
        </Reveal>
      </div>

      <section aria-labelledby="languages" className="mt-24 border-t border-line pt-14 sm:mt-32">
        <Reveal>
          <p className="text-[10px] uppercase tracking-[0.24em] text-accent">~/.languages</p>
          <h2
            id="languages"
            className="mt-3 text-[clamp(30px,5vw,48px)] leading-none font-bold tracking-[-0.05em]"
          >
            Languages I've learnt
          </h2>
          <p className="mt-4 max-w-xl text-[12.5px] leading-relaxed text-muted">
            Nine so far, from markup and styles to firmware and scripts.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {languages.map((language, index) => {
            const Icon = languageIcon(language.name)
            return (
              <Reveal key={language.name} className="h-full min-w-0" delay={index * 0.08}>
                <article className="flex h-full min-w-0 flex-col border border-line bg-surface/60 p-6">
                  <div className="flex items-center justify-between">
                    <Icon className="size-5 text-accent" aria-hidden />
                    <span className="text-[10px] tabular-nums tracking-[0.18em] text-faint">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-8 text-[22px] font-bold tracking-[-0.03em]">{language.name}</h3>
                  <p className="mt-3 text-[12px] leading-relaxed text-muted">{language.blurb}</p>

                  <pre
                    tabIndex={0}
                    aria-label={`${language.name} code sample`}
                    className="mt-6 max-w-full overflow-x-auto border border-line bg-black px-3 py-2.5 text-[10.5px] text-accent/80"
                  >
                    <code>{language.snippet}</code>
                  </pre>

                  <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1 text-[10px] uppercase tracking-[0.14em] text-faint">
                    {language.uses.map((use) => (
                      <li key={use}>+ {use}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>
      </section>
    </div>
  )
}
