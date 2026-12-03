import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { BrandImage } from '../components/BrandImage';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data } = useSite();

  if (!data) return null;

  const project = data.projects.find((p) => p.slug === slug);
  const related = data.projects.filter((p) => p.slug !== slug).slice(0, 3);

  if (!project) {
    return (
      <div className="bg-[#090909] text-white min-h-[60vh] flex flex-col items-center justify-center px-4 text-center space-y-4">
        <h1 className="font-display text-4xl font-bold uppercase">Project Not Found</h1>
        <Link
          to="/projects"
          className="px-5 py-2.5 rounded-md bg-[#e3262e] text-xs font-semibold uppercase tracking-wider text-white"
        >
          Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#090909] text-white">
      <section className="py-14 sm:py-20 bg-[#0d0d0d] border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-4">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-300 hover:text-white"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Projects</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-400">
            <span className="text-[#ff4148] font-semibold uppercase tracking-wider">
              {project.vehicleMake}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            {project.completedDate && (
              <>
                <span aria-hidden="true">·</span>
                <span>{project.completedDate}</span>
              </>
            )}
          </div>

          <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight [text-wrap:balance]">
            {project.title}
          </h1>
          <p className="text-sm sm:text-base text-neutral-300 max-w-2xl leading-relaxed">
            {project.summary}
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="aspect-[16/10] rounded-lg overflow-hidden border border-white/10 bg-[#121212]">
                <BrandImage
                  src={project.imageUrl}
                  alt={project.title}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>

              {project.gallery.length > 1 && (
                <div className="grid grid-cols-2 gap-4">
                  {project.gallery.map((imgUrl, i) => (
                    <div
                      key={i}
                      className="aspect-[16/10] rounded-lg overflow-hidden border border-white/10 bg-[#121212]"
                    >
                      <BrandImage
                        src={imgUrl}
                        alt={`${project.title} gallery ${i + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#121212] border border-white/10 rounded-lg p-6 space-y-4">
                <h2 className="font-display text-2xl font-bold uppercase">Workshop Scope</h2>
                <p className="text-sm text-neutral-300 leading-relaxed">{project.scope}</p>
              </div>

              {project.servicesInvolved.length > 0 && (
                <div className="bg-[#121212] border border-white/10 rounded-lg p-6 space-y-4">
                  <h2 className="font-display text-2xl font-bold uppercase">
                    Services Involved
                  </h2>
                  <ul className="space-y-2.5">
                    {project.servicesInvolved.map((s, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-sm text-neutral-200">
                        <Check className="w-4 h-4 text-[#e3262e] shrink-0" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="bg-[#161011] border border-[#e3262e]/30 rounded-lg p-6 space-y-4">
                <h3 className="font-display text-2xl font-bold uppercase">
                  Need Similar Work on Your Vehicle?
                </h3>
                <p className="text-sm text-neutral-300">
                  Book an inspection bay or request a diagnostic quote from our Karachi specialists.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/quote"
                    className="inline-flex items-center gap-2 bg-[#e3262e] hover:bg-[#c81e25] text-white text-xs font-semibold uppercase tracking-wider px-5 py-3 rounded-md transition-colors"
                  >
                    <span>Request Quote</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/book"
                    className="inline-flex items-center gap-2 border border-white/20 hover:border-white text-white text-xs font-semibold uppercase tracking-wider px-5 py-3 rounded-md transition-colors"
                  >
                    <span>Book Visit</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {project.beforeImageUrl && project.afterImageUrl && (
            <div className="pt-8 border-t border-white/10 space-y-4">
              <h2 className="font-display text-3xl font-bold uppercase">
                Inspection & Completion Comparison
              </h2>
              <div className="max-w-3xl">
                <BeforeAfterSlider
                  beforeUrl={project.beforeImageUrl}
                  afterUrl={project.afterImageUrl}
                  title={project.title}
                />
              </div>
            </div>
          )}

          {related.length > 0 && (
            <div className="pt-8 border-t border-white/10 space-y-6">
              <h2 className="font-display text-3xl font-bold uppercase">More Workshop Work</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {related.map((rel) => (
                  <Link
                    key={rel.id}
                    to={`/projects/${rel.slug}`}
                    className="group bg-[#121212] border border-white/10 hover:border-[#e3262e]/80 rounded-lg overflow-hidden transition-colors"
                  >
                    <div className="aspect-[16/10] bg-[#181818] overflow-hidden">
                      <BrandImage
                        src={rel.imageUrl}
                        alt={rel.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5 space-y-1.5">
                      <p className="text-xs text-[#ff4148]">{rel.vehicleMake}</p>
                      <h3 className="font-display text-xl font-bold uppercase text-white group-hover:text-[#ff4148]">
                        {rel.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
