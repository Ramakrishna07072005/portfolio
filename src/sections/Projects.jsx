import React, { useState } from 'react';
import { projects, projectCategories } from '../data/projects';
import { 
  ChevronRight, 
  Maximize2,
  Calendar,
  Sparkles
} from 'lucide-react';
import { Github } from '../components/Icons';
import ProjectModal from '../components/ProjectModal';
import ScrollReveal from '../components/ScrollReveal';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="bg-[#F8FAFC] border-t border-[#E2E8F0] py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
              <span className="w-8 h-[2px] bg-[#2563EB] rounded-full"></span>
              <span>Hardware Prototypes</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-[-0.025em] leading-[1.15]">
              Featured Engineering Projects
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] max-w-2xl font-normal leading-relaxed">
              Hardware systems spanning adaptive BLDC motor control, indoor robotics, embedded IoT, and DC power — with tested status clearly separated from pending validation.
            </p>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-white border border-[#E2E8F0] shadow-sm">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs transition-all duration-200 active:scale-[0.97] ${
                  activeCategory === cat
                    ? 'bg-[#2563EB] text-white font-semibold shadow-sm shadow-blue-600/20'
                    : 'font-medium text-[#64748B] hover:text-[#0F172A] hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => (
            <ScrollReveal key={project.id} delay={Math.min(idx * 55, 280)} className="flex">
              <div
                className={`group w-full rounded-2xl bg-white border overflow-hidden flex flex-col shadow-card transition-all duration-300 ease-smooth hover:-translate-y-1.5 hover:shadow-card-hover ${
                  project.featured 
                    ? 'border-blue-200 hover:border-[#2563EB]/60 ring-1 ring-blue-100/70' 
                    : 'border-[#E2E8F0] hover:border-blue-300'
                }`}
              >
                {/* Card Image Banner */}
                <div 
                  className="relative aspect-video w-full overflow-hidden bg-slate-100 cursor-pointer border-b border-[#E2E8F0]"
                  onClick={() => setSelectedProject(project)}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-[1.045] transition-transform duration-300 ease-smooth"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/35 via-transparent to-transparent opacity-60 group-hover:opacity-75 transition-opacity duration-300" />
                  
                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                    <span className="px-2.5 py-1 text-[11px] font-semibold rounded-md bg-white/95 text-[#2563EB] border border-blue-200 shadow-sm backdrop-blur-sm">
                      {project.category}
                    </span>

                    {project.featured && (
                      <span className="flex items-center gap-1 px-2 py-0.5 text-[10px] font-semibold rounded-md bg-[#2563EB] text-white shadow-sm">
                        <Sparkles className="w-3 h-3" />
                        <span>Featured</span>
                      </span>
                    )}
                  </div>

                  {/* Hover Quick Overlay Prompt */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-slate-900/40 backdrop-blur-[2px] transition-opacity duration-200">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white text-[#2563EB] text-xs font-semibold shadow-lg">
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Inspect Hardware Specs</span>
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#64748B] tabular-nums">
                      <span className="flex items-center gap-1 flex-shrink-0">
                        <Calendar className="w-3 h-3" />
                        {project.year}
                      </span>
                      <span className="text-emerald-700 font-semibold text-right truncate">
                        {project.status}
                      </span>
                    </div>

                    <h3 
                      onClick={() => setSelectedProject(project)}
                      className="text-base sm:text-[17px] font-bold text-[#0F172A] leading-snug tracking-tight group-hover:text-[#2563EB] transition-colors duration-200 cursor-pointer"
                    >
                      {project.title}
                    </h3>

                    <p className="text-xs sm:text-sm font-normal text-[#475569] line-clamp-3 leading-relaxed">
                      {project.shortDescription}
                    </p>
                  </div>

                  {/* Hardware Highlights Preview */}
                  <div className="space-y-3 pt-3 border-t border-[#E2E8F0]">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 3).map((tech, i) => (
                        <span 
                          key={i} 
                          className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#EFF6FF] text-[#1D4ED8] border border-blue-100"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="px-1.5 py-0.5 rounded-md text-[10px] font-semibold text-[#64748B] bg-slate-100 border border-[#E2E8F0] tabular-nums">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Card Action Buttons */}
                    <div className="flex items-center justify-between pt-1">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors duration-200"
                      >
                        <span>View Specifications</span>
                        <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />
                      </button>

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg bg-slate-50 border border-[#E2E8F0] text-[#64748B] hover:text-[#2563EB] hover:border-blue-300 hover:bg-[#EFF6FF] active:scale-[0.95] transition-all duration-200"
                          title="View GitHub Repository"
                          aria-label={`${project.title} GitHub repo`}
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>

                </div>

              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Detail Project Modal */}
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}

      </div>
    </section>
  );
}
