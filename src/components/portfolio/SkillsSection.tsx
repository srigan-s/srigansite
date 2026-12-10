'use client';

import { skillGroups } from '@/data/portfolio';
import { SectionReveal } from './SectionReveal';

export function SkillsSection() {
  return (
    <SectionReveal className="section-shell" id="skills">
      <div className="content-shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Technical Skills</p>
            <h2 className="section-title mt-3">A concise stack for systems that touch the real world.</h2>
          </div>
          <p className="max-w-sm text-sm leading-6 muted-copy">
            Hands-on experience across robotics software, simulation, embedded systems, and hardware
            validation.
          </p>
        </div>

        <div className="skills-grid grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-4">
          {skillGroups.map((group) => (
            <article className="quiet-panel interactive min-w-0 p-3 sm:p-4" data-cursor="hover" key={group.title}>
              <group.icon className="h-5 w-5" style={{ color: 'var(--accent)' }} />
              <h3 className="mt-3 text-lg font-semibold">{group.title}</h3>
              <ul className="mt-3 space-y-1.5 text-sm muted-copy">
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </SectionReveal>
  );
}
