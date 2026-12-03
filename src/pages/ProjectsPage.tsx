import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { BrandImage } from '../components/BrandImage';
import { MotionReveal } from '../components/MotionReveal';

export function ProjectsPage() {
  const { data } = useSite();
  const [category, setCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(8);

  const projects = data?.projects || [];

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['All', ...unique];
  }, [projects]);

  const filtered = useMemo(() => {
    if (category === 'All') return projects;
    return projects.filter((p) => p.category === category);
  }, [projects, category]);

  const shown = filtered.slice(0, visibleCount);

  return (
    <div className="bg-[#090909] text-white min-h-screen">
      <section className="py-16 sm:py-20 bg-[#0d0d0d] border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff4148]">
            Workshop Portfolio
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight">
            Completed <span className="text-[#e3262e]">Workshop</span> Projects
          </h1>
          <p className="text-sm sm:text-base text-neutral-400 max-w-2xl">
            Real bay diagnostics, mechanical servicing, electrical troubleshooting, and European car repairs completed at The Auto Lab Karachi.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setVisibleCount(8);
                }}
                className={`px-4 py-2 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                  category === cat
                    ? 'bg-[#e3262e] text-white'
                    : 'bg-[#141414] border border-white/10 text-neutral-300 hover:border-white/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {shown.map((project, idx) => (
              <MotionReveal key={project.id} delay={idx * 0.04}>
                <Link
                  to={`/projects/${project.slug}`}
                  className="group block h-full bg-[#121212] border border-white/10 hover:border-[#e3262e]/80 rounded-lg overflow-hidden transition-all duration-200 hover:-translate-y-1"
                >
                  <div className="aspect-[16/11] bg-[#181818] overflow-hidden">
                    <BrandImage
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2 text-xs text-neutral-400">
                      <span className="text-[#ff4148]">{project.vehicleMake}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                    </div>
                    <h2 className="font-display text-2xl font-bold uppercase text-white group-hover:text-[#ff4148] transition-colors">
                      {project.title}
                    </h2>
                    <p className="text-sm text-neutral-400 line-clamp-2 leading-relaxed">
                      {project.summary}
                    </p>
                    <div className="pt-1 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white/90 group-hover:text-[#ff4148]">
                      <span>View Project</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </Link>
              </MotionReveal>
            ))}
          </div>

          {filtered.length > visibleCount && (
            <div className="text-center pt-4">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 6)}
                className="px-6 py-3 rounded-md border border-white/20 hover:border-[#e3262e] text-xs font-semibold uppercase tracking-wider text-white transition-colors cursor-pointer"
              >
                Load More Projects
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
