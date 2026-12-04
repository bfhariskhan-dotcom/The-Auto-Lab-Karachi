import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { GalleryGrid } from '../components/GalleryGrid';

export function ProjectsPage() {
  return (
    <div className="bg-[#090909] text-white min-h-screen">
      <section className="py-16 sm:py-20 bg-[#0d0d0d] border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff4148]">
              Inside The Auto Lab
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight">
              Workshop <span className="text-[#e3262e]">Gallery</span>
            </h1>
            <p className="text-sm sm:text-base text-neutral-400 max-w-xl">
              Real workshop photos and short clips from our bays in Bagh-e-Malir, Karachi.
            </p>
          </div>
          <Link
            to="/book"
            className="inline-flex items-center gap-2 bg-[#e3262e] hover:bg-[#c81e25] text-white text-xs font-semibold uppercase tracking-wider px-5 py-3 rounded-md transition-colors self-start md:self-auto"
          >
            <span>Book Appointment</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <GalleryGrid showFilter manageable />
        </div>
      </section>
    </div>
  );
}
