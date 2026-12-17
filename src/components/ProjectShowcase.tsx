import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { LongTailArrowRight } from './LongTailArrow';

interface ProjectShowcaseProps {
  onOpenBooking?: () => void;
  onSelectCaseStudy?: (idx: number) => void;
}

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({ onOpenBooking, onSelectCaseStudy }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const handleIndicatorClick = (idx: number) => {
    setActiveSlide(idx);
    if (onSelectCaseStudy) {
      onSelectCaseStudy(idx);
    } else {
      const target = document.getElementById('featured-case-studies') || document.getElementById('projects-section');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const projects = [
    {
      id: '01',
      title: 'Discover Modern Living At Magarpatta Residence.',
      desc: 'Magarpatta City SEZ Towers B5 & B6 takes advantage of multi-zone Daikin VRV inverter systems across 3,40,000 sq. ft., delivering 99.8% cooling reliability.',
      image: '/magarpatta-cybercity-tower.jpg',
      specs: '3,40,000 Sq. Ft. • Daikin VRV'
    },
    {
      id: '02',
      title: 'Precision Climate Engineering At Vulcan Tech.',
      desc: 'Braze-free Lokring piping deployment across 85,000 sq. ft. precision manufacturing cleanrooms in Pirangut, eliminating open-flame hazards.',
      image: '/vulcan-technologies-plant.png',
      specs: '85,000 Sq. Ft. • Cleanroom Class 10k'
    },
    {
      id: '03',
      title: 'High-Efficiency Cooling At Solitaire Business Hub.',
      desc: 'Central water-cooled screw chillers with smart variable pumping and building management automation for 45 enterprise corporate suites.',
      image: '/assets/central-chiller-plant-systems.jpg',
      specs: '550 TR Chillers • 18% Energy Savings'
    }
  ];

  const notableProjects = [
    { name: 'Catensys', category: 'Commercial', logo: '/projects/catensys.png' },
    { name: 'Alfa Laval', category: 'Industrial', logo: '/projects/alfa-laval.png' },
    { name: 'D Y Patil Hospital', category: 'Healthcare', logo: '/projects/dy-patil-hospital.png' },
    { name: 'D Y Patil Akurdi', category: 'Education', logo: '/projects/dy-patil-akurdi.jpg' },
    { name: 'MIT WPU', category: 'Education', logo: '/projects/mit-wpu.jpg' },
    { name: 'MIT ADT', category: 'Education', logo: '/projects/mit-adt.jpg' },
    { name: 'Dhone Mobility', category: 'Commercial', logo: '/projects/dhone-mobility.png' },
    { name: 'Gold Gym', category: 'Fitness', logo: '/projects/gold-gym.png' },
  ];

  const categories = ['All', 'Commercial', 'Industrial', 'Healthcare', 'Education', 'Fitness'];
  const filteredProjects =
    activeFilter === 'All'
      ? notableProjects
      : notableProjects.filter((p) => p.category === activeFilter);

  return (
    <>
    <section data-theme="light" className="relative py-20 lg:py-28 bg-[#dce3ea] overflow-hidden text-[#0f172a] border-t border-b border-slate-300">
      
      {/* Background Watermark Typography */}
      <div className="watermark-text-light">
        PROJECTS
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column matching Realar template */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0f172a] font-['Outfit'] tracking-tight leading-[1.15] mb-4">
              {projects[activeSlide].title}
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4 max-w-md">
              {projects[activeSlide].desc}
            </p>
          </div>

          {/* Right Column: 2 Cards with individual indicator directly under each image */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {projects.slice(0, 2).map((item, idx) => {
                const isSelected = activeSlide === idx;
                return (
                  <div key={idx} className="flex flex-col gap-3">
                    {/* Image Card (2px radius, no brass border, hover dropshadow) */}
                    <div
                      onClick={() => setActiveSlide(idx)}
                      className={`group relative rounded-[2px] overflow-hidden aspect-[4/3] bg-white border border-slate-200/60 shadow-md hover:shadow-2xl hover:shadow-slate-950/30 cursor-pointer transition-all duration-300 hover:-translate-y-1 ${
                        isSelected
                          ? 'shadow-xl ring-1 ring-slate-400/50'
                          : ''
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover rounded-[2px] group-hover:scale-105 transition-transform duration-500"
                      />
                      {/* Bottom subtle shadow overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />
                    </div>

                    {/* Details Link with Long Tail Arrow directly under this image */}
                    <div className="flex items-center pt-1">
                      <button
                        type="button"
                        onClick={() => handleIndicatorClick(idx)}
                        className={`inline-flex items-center gap-2 text-sm font-semibold transition-all duration-200 cursor-pointer group/btn ${
                          isSelected
                            ? 'text-[#c05e32]'
                            : 'text-slate-600 hover:text-[#c05e32]'
                        }`}
                        aria-label={`View ${item.title} Details`}
                      >
                        <span className="font-['Outfit']">Details</span>
                        <LongTailArrowRight className="w-5 h-2.5 stroke-[1.2] group-hover/btn:translate-x-1 transition-transform" strokeWidth={1.2} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>

    </section>

    {/* Ultra-Modern Minimal Editorial Index: Key Installations (Pure White Background, Real Logos, No Box Style) */}
    <section data-theme="light" className="relative py-20 lg:py-24 bg-white overflow-hidden text-[#0f172a] border-b border-slate-200">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 z-10">
        {/* Minimal Header + Hairline Text Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#c05e32] font-['Outfit'] block mb-2">
              Key Installations
            </span>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-[#00153f] font-['Outfit'] tracking-tight leading-tight">
              Landmark Projects Across Pune
            </h3>
          </div>

          {/* Minimal Underline Filter Links (No Boxes) */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {categories.map((cat) => {
              const isActive = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveFilter(cat)}
                  className={`relative pb-1.5 text-xs uppercase tracking-[0.16em] font-['Outfit'] font-bold transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'text-[#00153f]'
                      : 'text-slate-500 hover:text-[#00153f]'
                  }`}
                >
                  {cat}
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#c05e32] transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Editorial Hairline List with Real Company Logos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 lg:gap-x-20 border-t border-slate-200">
          {filteredProjects.map((project) => (
            <div
              key={project.name}
              onClick={() => onOpenBooking && onOpenBooking()}
              className="group relative flex items-center justify-between gap-4 py-5 sm:py-6 border-b border-slate-200 cursor-pointer transition-colors duration-300"
            >
              {/* Sweeping Copper Hairline on Hover */}
              <span
                className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#c05e32] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
                aria-hidden="true"
              />

              <div className="flex items-center gap-4 sm:gap-5 min-w-0">
                <img
                  src={project.logo}
                  alt={`${project.name} logo`}
                  loading="lazy"
                  className="w-10 h-10 sm:w-11 sm:h-11 object-contain rounded-lg shrink-0 transition-transform duration-300 group-hover:scale-105"
                />
                <h4 className="text-xl sm:text-2xl lg:text-[26px] font-extrabold text-[#00153f] group-hover:text-[#c05e32] group-hover:translate-x-1.5 transition-all duration-300 font-['Outfit'] tracking-tight truncate">
                  {project.name}
                </h4>
              </div>

              <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 group-hover:text-[#00153f] font-['Outfit'] transition-colors">
                  {project.category}
                </span>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#c05e32] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    </>
  );
};
