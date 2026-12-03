import { ArrowRight, PlusCircle, ShieldCheck } from 'lucide-react';
import heroPhoto from '../assets/hero-infrastructure.jpg';
import { ISSUE_CATEGORIES } from '../data/civicData';

function Hero({ onReportClick }) {
  return (
    <section id="overview" className="border-b border-white/10 bg-[#111318] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Column: Clear Public-Service Headline & Primary Actions */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-md border border-[#3E8E87]/40 bg-[#3E8E87]/15 px-3 py-1 text-xs font-semibold text-[#8DD1CA]">
            <ShieldCheck className="h-4 w-4 text-[#67B5AE]" aria-hidden="true" />
            Citizen Infrastructure Service
          </div>

          <h1
            id="main-heading"
            tabIndex={-1}
            className="mt-5 text-[clamp(2rem,1.4rem+2.1vw,3rem)] font-bold leading-[1.15] tracking-tight text-[#EEF1F5] [text-wrap:balance]"
          >
            Report Local Infrastructure Issues with Clarity and Accountability.
          </h1>

          <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-[#98A3B3] sm:text-lg [text-wrap:pretty]">
            CivicSense enables residents to log potholes, damaged streetlights, overflowing garbage
            bins, and water leakage with exact locations, descriptions, and optional photographs.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onReportClick}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md bg-[#4E7DB1] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#5E8EC2] sm:text-base"
            >
              <PlusCircle className="h-4 w-4" aria-hidden="true" />
              Report an Issue
            </button>

            <a
              href="#recent-reports"
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-white/15 bg-[#191E27] px-5 py-2.5 text-sm font-semibold text-[#EEF1F5] transition-colors hover:border-white/30 hover:bg-[#202936]"
            >
              View Reports
              <ArrowRight className="h-4 w-4 text-[#98A3B3]" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 border-t border-white/10 pt-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#98A3B3]">
              Supported Reporting Categories
            </p>
            <ul className="mt-2.5 flex flex-wrap gap-2">
              {ISSUE_CATEGORIES.map((category) => (
                <li
                  key={category.id}
                  className="rounded-md border border-white/10 bg-[#191E27] px-2.5 py-1 text-xs font-medium text-[#CBD3DF]"
                >
                  {category.title}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Authentic Indian Urban Infrastructure Photograph */}
        <div className="lg:col-span-6">
          <figure className="overflow-hidden rounded-md border border-white/10 bg-[#191E27]">
            <img
              src={heroPhoto}
              alt="Modern Indian urban concrete flyover and multi-lane arterial road with streetlamps under overcast daylight"
              fetchPriority="high"
              className="aspect-[16/10] w-full object-cover"
            />
            <figcaption className="border-t border-white/10 bg-[#191E27] px-4 py-2.5 text-xs text-[#98A3B3]">
              Urban arterial roads, street lighting, sanitation, and municipal water networks.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export default Hero;
