import Image from 'next/image'

import { Link } from '@/i18n/client'

const CARD_SIZES = '(min-width: 1024px) 25vw, 50vw'

/** Poza și numele (mirii, copilul), fără alt text: așa a cerut studioul. */
export default function ProjectCard({ project, t, eager = false, high = false, sizes = CARD_SIZES }) {
  return (
    <Link href={`/portofoliu/${project.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-line">
        <Image
          src={project.coverImage}
          alt={t.common.projectPhotoAlt(project.title, project.category.name)}
          fill
          sizes={sizes}
          quality={85}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={high ? 'high' : undefined}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <h3 className="mt-3 text-center font-sans text-xs font-medium tracking-[0.16em] text-ink uppercase">
        {project.title}
      </h3>
    </Link>
  )
}
