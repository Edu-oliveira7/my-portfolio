import { useEffect, useState } from 'react';
import { ArrowRight, Image as ImageIcon, X } from 'lucide-react';
import { PROJECTS_CONTENT, type ProjectItem } from '../data/portfolio';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedProject]);

  return (
    <section
      id="projetos"
      className="relative overflow-hidden bg-[#EFF3F8] border-b border-[#D5DCE8] py-20 sm:py-28 lg:py-36"
    >
      <span
        aria-hidden="true"
        className="parallax-num pointer-events-none select-none font-['Space_Grotesk'] font-bold text-[160px] sm:text-[240px] lg:text-[320px] leading-none text-[#E8EDFB] absolute -top-6 right-4 lg:right-12"
      >
        {PROJECTS_CONTENT.sectionNumber}
      </span>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="reveal-up flex flex-col gap-3 max-w-4xl mb-14 lg:mb-20">
          <span className="font-['JetBrains_Mono'] text-[12px] sm:text-[13px] font-medium text-[#1D3FBF] uppercase tracking-wide">
            {PROJECTS_CONTENT.eyebrow}
          </span>
          <h2 className="font-['Space_Grotesk'] font-bold text-[clamp(2.5rem,5.5vw,5.5rem)] leading-[0.98] tracking-[-0.03em] text-[#1D3FBF] text-balance">
            {PROJECTS_CONTENT.title}
          </h2>
          <p className="font-['Inter'] text-[16px] leading-[1.6] sm:text-[18px] text-[#475569] max-w-2xl text-pretty">
            {PROJECTS_CONTENT.subtitle}
          </p>
        </div>

        <div className="flex flex-col gap-20 lg:gap-28">
          {PROJECTS_CONTENT.items.map((project, index) => {
            const isMockupLeft = index % 2 === 1;
            const tiltClass = isMockupLeft
              ? 'lg:[transform:perspective(1200px)_rotateY(4deg)_rotateX(1.5deg)] lg:hover:[transform:perspective(1200px)_rotateY(0deg)_rotateX(0deg)]'
              : 'lg:[transform:perspective(1200px)_rotateY(-4deg)_rotateX(1.5deg)] lg:hover:[transform:perspective(1200px)_rotateY(0deg)_rotateX(0deg)]';

            return (
              <article
                key={project.id}
                className="reveal-up min-h-[auto] lg:min-h-[72vh] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                {/* Text & Giant Number Column */}
                <div
                  className={`lg:col-span-5 flex flex-col gap-5 ${
                    isMockupLeft ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      aria-hidden="true"
                      className="font-['Space_Grotesk'] font-bold text-[72px] sm:text-[96px] leading-none tracking-[-0.04em] text-[#E8EDFB] select-none"
                      style={{ WebkitTextStroke: '1.5px #1D3FBF' }}
                    >
                      {project.number}
                    </span>
                    <span className="font-['JetBrains_Mono'] text-[12px] sm:text-[13px] font-medium text-[#1D3FBF] uppercase tracking-wide">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="font-['Space_Grotesk'] font-bold text-[36px] sm:text-[48px] leading-[1.05] tracking-[-0.03em] text-[#0A2540]">
                    {project.title}
                  </h3>

                  <p className="font-['Inter'] text-[16px] leading-[1.6] sm:text-[18px] text-[#475569] text-pretty">
                    {project.description}
                  </p>

                  <ul
                    aria-label={`Tecnologias utilizadas em ${project.title}`}
                    className="flex flex-wrap gap-2 pt-1"
                  >
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="px-3 py-1.5 rounded-[8px] bg-[#E8EDFB] text-[#1D3FBF] font-['JetBrains_Mono'] text-[12px] font-medium"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="group inline-flex items-center justify-center gap-2.5 min-h-[50px] px-6 py-3 rounded-[8px] bg-[#D9F24A] text-[#0F172A] font-['Space_Grotesk'] text-[15px] font-bold hover:bg-[#1D3FBF] hover:text-[#F8FAFC] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D3FBF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EFF3F8]"
                    >
                      <span>Ver projeto</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>

                {/* Browser Mockup Column with 3D Tilt & 16:10 Real Screenshot Slot */}
                <div
                  className={`lg:col-span-7 ${
                    isMockupLeft ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <button
                    type="button"
                    data-cursor="view"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Abrir detalhes do projeto ${project.title}`}
                    className={`group w-full text-left rounded-[20px] bg-[#FFFFFF] border border-[#D5DCE8] shadow-editorial overflow-hidden transition-transform duration-300 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D3FBF] focus-visible:ring-offset-4 focus-visible:ring-offset-[#EFF3F8] ${tiltClass}`}
                  >
                    {/* Browser Top Bar */}
                    <div className="flex items-center justify-between gap-4 px-4 sm:px-5 py-3.5 bg-[#F8FAFC] border-b border-[#D5DCE8]">
                      <div className="flex items-center gap-2" aria-hidden="true">
                        <span className="w-3 h-3 rounded-full bg-[#D5DCE8]" />
                        <span className="w-3 h-3 rounded-full bg-[#1D3FBF]" />
                        <span className="w-3 h-3 rounded-full bg-[#D9F24A]" />
                      </div>
                      <div className="flex-1 max-w-xs mx-auto px-3 py-1 rounded-[6px] bg-[#FFFFFF] border border-[#D5DCE8] text-center truncate">
                        <span className="font-['JetBrains_Mono'] text-[12px] text-[#475569]">
                          {project.urlLabel}
                        </span>
                      </div>
                      <span className="font-['JetBrains_Mono'] text-[12px] font-medium text-[#1D3FBF] hidden sm:inline">
                        16:10
                      </span>
                    </div>

                    {/* Large 16:10 Screenshot Container (scales 3% on hover) */}
                    <div className="aspect-[16/10] w-full bg-[#F8FAFC] overflow-hidden">
                      <div className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.03] flex items-center justify-center">
                        {project.screenshotUrl ? (
                          <img
                            src={project.screenshotUrl}
                            alt={`Print real do projeto ${project.title}`}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 sm:p-10 text-center bg-[#FFFFFF]">
                            <div className="w-14 h-14 rounded-[16px] bg-[#E8EDFB] text-[#1D3FBF] flex items-center justify-center">
                              <ImageIcon className="w-7 h-7" aria-hidden="true" />
                            </div>
                            <p className="font-['Space_Grotesk'] font-bold text-[18px] sm:text-[20px] text-[#0A2540]">
                              Print real — {project.title}
                            </p>
                            <p className="font-['JetBrains_Mono'] text-[12px] text-[#475569] max-w-md">
                              {project.screenshotHint}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0A2540]/70 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[24px] bg-[#FFFFFF] border border-[#D5DCE8] shadow-editorial p-6 sm:p-8 flex flex-col gap-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#D5DCE8] pb-4">
              <div className="flex flex-col gap-1">
                <span className="font-['JetBrains_Mono'] text-[12px] font-medium text-[#1D3FBF] uppercase tracking-wide">
                  {selectedProject.number} · {selectedProject.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="font-['Space_Grotesk'] font-bold text-[28px] sm:text-[36px] leading-[1.1] text-[#0A2540]"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Fechar detalhes do projeto"
                className="w-11 h-11 rounded-[8px] bg-[#EFF3F8] text-[#0A2540] hover:bg-[#D9F24A] hover:text-[#0F172A] flex items-center justify-center transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D3FBF]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="aspect-[16/10] w-full rounded-[16px] border border-dashed border-[#D5DCE8] bg-[#F8FAFC] flex items-center justify-center overflow-hidden">
              {selectedProject.screenshotUrl ? (
                <img
                  src={selectedProject.screenshotUrl}
                  alt={`Print real do projeto ${selectedProject.title}`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center gap-2.5 p-6 text-center">
                  <div className="w-12 h-12 rounded-[12px] bg-[#E8EDFB] text-[#1D3FBF] flex items-center justify-center">
                    <ImageIcon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <span className="font-['Inter'] text-[16px] font-medium text-[#0A2540]">
                    Espaço para print real — {selectedProject.title}
                  </span>
                  <span className="font-['JetBrains_Mono'] text-[12px] text-[#475569]">
                    {selectedProject.urlLabel}
                  </span>
                </div>
              )}
            </div>

            <p className="font-['Inter'] text-[16px] leading-[1.65] text-[#475569]">
              {selectedProject.fullSummary}
            </p>

            <div className="flex flex-col gap-2.5">
              <h4 className="font-['Space_Grotesk'] font-bold text-[18px] text-[#0A2540]">
                Destaques da entrega
              </h4>
              <ul className="flex flex-col gap-2">
                {selectedProject.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 font-['Inter'] text-[16px] text-[#475569]"
                  >
                    <span
                      className="w-2 h-2 rounded-full bg-[#1D3FBF] mt-2.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#D5DCE8]">
              <ul className="flex flex-wrap gap-2">
                {selectedProject.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="px-3 py-1 rounded-[8px] bg-[#E8EDFB] text-[#1D3FBF] font-['JetBrains_Mono'] text-[12px] font-medium"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <a
                href="#contato"
                onClick={() => setSelectedProject(null)}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-[8px] bg-[#D9F24A] text-[#0F172A] font-['Space_Grotesk'] text-[15px] font-bold hover:bg-[#1D3FBF] hover:text-[#F8FAFC] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D3FBF]"
              >
                Quero algo parecido
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
