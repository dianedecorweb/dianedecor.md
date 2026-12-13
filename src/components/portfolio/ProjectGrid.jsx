import ProjectCard from '@/components/portfolio/ProjectCard'

/**
 * Două coloane pe telefon, patru pe ecran mare, ca într-un album. Doar prima
 * poză primește `priority`; următoarele câteva pornesc devreme fără să
 * concureze cu ea.
 */
const EAGER_COUNT = 4

export default function ProjectGrid({ projects, t, priorityCount = 1 }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-6 lg:grid-cols-4">
      {projects.map((project, index) => (
        <li key={project.slug}>
          <ProjectCard
            project={project}
            t={t}
            priority={index < priorityCount}
            eager={index < EAGER_COUNT}
          />
        </li>
      ))}
    </ul>
  )
}
