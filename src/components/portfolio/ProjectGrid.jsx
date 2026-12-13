import ProjectCard from '@/components/portfolio/ProjectCard'

/**
 * Două coloane pe telefon, patru pe ecran mare, ca într-un album.
 * `eagerCount` = câte poze se cer imediat (rândul vizibil pe telefon); prima
 * primește și prioritate mare, fiind de obicei LCP. Restul se
 * încarcă la derulare: o poză „eager" e și preîncărcată în <head>, iar pe 4G
 * lent fiecare în plus întârzia afișarea paginii. O grilă aflată sub ecranul
 * de start (pagina principală, categoriile 2+ din portofoliu) primește 0.
 */
export default function ProjectGrid({ projects, t, eagerCount = 2 }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-6 lg:grid-cols-4">
      {projects.map((project, index) => (
        <li key={project.slug}>
          <ProjectCard
            project={project}
            t={t}
            eager={index < eagerCount}
            high={index === 0 && eagerCount > 0}
          />
        </li>
      ))}
    </ul>
  )
}
