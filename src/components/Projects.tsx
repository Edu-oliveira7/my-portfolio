import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, Clock, LayoutDashboard, ListTodo, X } from 'lucide-react';
import { PROJECTS_CONTENT, type ProjectItem } from '../data/portfolio';
import { Eyebrow } from './ui/Eyebrow';
import { SectionHeader } from './ui/SectionHeader';
import { SplitWords } from './ui/SplitWords';

function SeOrganizePreview() {
  const tasks = [
    { title: 'Arquitetura da API REST', tag: 'Backend', status: 'done', priority: 'Alta' },
    { title: 'Fluxo de filtros por prioridade', tag: 'UI/UX', status: 'active', priority: 'Alta' },
    { title: 'Testes de persistência PostgreSQL', tag: 'Banco', status: 'pending', priority: 'Média' },
  ];

  return (
    <span className="w-full h-full bg-canvas-alt p-3 sm:p-4 flex flex-col justify-between gap-2.5 text-left select-none">
      {/* Mini App Header */}
      <span className="flex items-center justify-between gap-2 bg-surface rounded-[10px] border border-line px-3 py-2">
        <span className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-[7px] bg-cobalt text-lime flex items-center justify-center">
            <LayoutDashboard className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
          <span className="block">
            <span className="block font-display font-bold text-[12px] text-ink leading-none">
              SeOrganize
            </span>
            <span className="block font-mono text-[9px] text-ink-soft mt-0.5">
              Painel de Produtividade
            </span>
          </span>
        </span>
        <span className="px-2 py-0.5 rounded-[5px] bg-lime text-on-lime font-mono text-[9px] font-medium">
          + Nova tarefa
        </span>
      </span>

      {/* Summary Metrics Row */}
      <span className="grid grid-cols-3 gap-2">
        <span className="block rounded-[8px] bg-surface border border-line p-2">
          <span className="block font-mono text-[9px] text-ink-soft uppercase">Andamento</span>
          <span className="block font-display font-bold text-[15px] text-cobalt mt-0.5">08</span>
        </span>
        <span className="block rounded-[8px] bg-surface border border-line p-2">
          <span className="block font-mono text-[9px] text-ink-soft uppercase">Concluídas</span>
          <span className="block font-display font-bold text-[15px] text-ink mt-0.5">24</span>
        </span>
        <span className="block rounded-[8px] bg-cobalt border border-cobalt p-2 text-on-cobalt">
          <span className="block font-mono text-[9px] text-lime uppercase">Progresso</span>
          <span className="block font-display font-bold text-[15px] mt-0.5">75%</span>
        </span>
      </span>

      {/* Task List Preview */}
      <span className="rounded-[10px] bg-surface border border-line p-2.5 flex flex-col gap-1.5">
        <span className="flex items-center justify-between pb-1 border-b border-line">
          <span className="inline-flex items-center gap-1 font-mono text-[9px] font-medium uppercase text-cobalt">
            <ListTodo className="w-3 h-3" aria-hidden="true" />
            Prioridades de hoje
          </span>
          <span className="font-mono text-[9px] text-ink-soft">3 itens</span>
        </span>

        {tasks.map((task) => (
          <span
            key={task.title}
            className="flex items-center justify-between gap-2 rounded-[6px] bg-canvas px-2 py-1 border border-line/70"
          >
            <span className="flex items-center gap-1.5 min-w-0">
              {task.status === 'done' ? (
                <CheckCircle2 className="w-3 h-3 text-cobalt shrink-0" aria-hidden="true" />
              ) : (
                <Clock className="w-3 h-3 text-ink-soft shrink-0" aria-hidden="true" />
              )}
              <span className="font-body text-[10.5px] font-medium text-ink truncate">
                {task.title}
              </span>
            </span>
            <span
              className={`px-1.5 py-0.5 rounded-[4px] font-mono text-[8.5px] font-medium shrink-0 ${
                task.priority === 'Alta'
                  ? 'bg-lime text-on-lime'
                  : 'bg-canvas-alt text-ink-soft'
              }`}
            >
              {task.priority}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}

function getScreenshotDimensions(id: string): { width: number; height: number } {
  if (id === 'avengers-doomsday') return { width: 1365, height: 637 };
  if (id === 'f1-react') return { width: 1366, height: 636 };
  return { width: 1600, height: 900 };
}

function ProjectVisual({ project }: { project: ProjectItem }) {
  if (project.screenshotUrl) {
    const { width, height } = getScreenshotDimensions(project.id);
    return (
      <img
        src={project.screenshotUrl}
        alt={project.screenshotAlt ?? `Imagem do projeto ${project.title}`}
        width={width}
        height={height}
        decoding="async"
        loading="lazy"
        className="project-preview-image w-full h-full object-cover object-top"
      />
    );
  }

  return <SeOrganizePreview />;
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const modalCloseButtonRef = useRef<HTMLButtonElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    modalCloseButtonRef.current?.focus();

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
        return;
      }

      if (event.key !== 'Tab') return;
      const dialog = modalRef.current;
      if (!dialog) return;
      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);
      if (focusable.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [selectedProject]);

  const [featuredProject, ...gridProjects] = PROJECTS_CONTENT.items;

  return (
    <section
      id="projetos"
      className="relative overflow-hidden bg-canvas-alt border-b border-line py-20 sm:py-24 lg:py-32"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="reveal-up flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
          <SectionHeader
            eyebrow={<Eyebrow>{PROJECTS_CONTENT.eyebrow}</Eyebrow>}
            title={<SplitWords text={PROJECTS_CONTENT.title} />}
            className="max-w-3xl"
            titleClassName="text-cobalt"
          />
          <p className="font-body text-[16px] leading-[1.6] sm:text-[18px] text-ink-soft max-w-md text-pretty">
            {PROJECTS_CONTENT.subtitle}
          </p>
        </div>

        <div className="flex flex-col gap-8">
          {/* Featured Project Card */}
          {featuredProject && (
            <article className="reveal-up rounded-[24px] bg-surface border border-line shadow-card-float p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="order-2 flex flex-col gap-5 lg:order-1 lg:col-span-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-2.5 py-1 rounded-[6px] bg-cobalt text-on-cobalt font-mono text-[11px] font-medium uppercase tracking-wide">
                    {featuredProject.category}
                  </span>
                  <span className="font-mono text-[12px] font-medium text-ink-soft">
                    {featuredProject.role}
                  </span>
                </div>

                <h3 className="font-display font-bold text-[32px] sm:text-[38px] leading-[1.08] tracking-[-0.03em] text-ink">
                  {featuredProject.title}
                </h3>

                <p className="font-body text-[15.5px] sm:text-[16px] leading-[1.6] text-ink-soft text-pretty">
                  {featuredProject.description}
                </p>

                <ul className="flex flex-col gap-2 pt-1 border-t border-line">
                  {featuredProject.highlights.slice(0, 2).map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 font-body text-[14px] text-ink"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-cobalt mt-2 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <ul
                  aria-label={`Tecnologias utilizadas em ${featuredProject.title}`}
                  className="flex flex-wrap gap-2"
                >
                  {featuredProject.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="px-2.5 py-1 rounded-[8px] bg-cobalt-tint text-cobalt font-mono text-[11.5px] font-medium"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(featuredProject)}
                    className="group inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-[8px] bg-lime text-on-lime font-display text-[14.5px] font-bold hover:bg-cobalt hover:text-on-cobalt transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                  >
                    <span>Ver detalhes</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>

                  {featuredProject.liveUrl && (
                    <a
                      href={featuredProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-[8px] border border-line bg-canvas text-ink font-display text-[14.5px] font-semibold hover:border-cobalt hover:text-cobalt transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                    >
                      <span>Visitar site</span>
                      <ArrowUpRight
                        className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                </div>
              </div>

              <div className="order-1 lg:order-2 lg:col-span-7">
                <button
                  type="button"
                  data-cursor="view"
                  onClick={() => setSelectedProject(featuredProject)}
                  aria-label={`Abrir detalhes do projeto ${featuredProject.title}`}
                  className="group w-full text-left rounded-[18px] bg-canvas border border-line shadow-editorial overflow-hidden transition-transform duration-300 ease-out hover:-translate-y-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-4 focus-visible:ring-offset-surface"
                >
                  <span className="flex items-center justify-between gap-4 px-4 py-3 bg-surface border-b border-line">
                    <span className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-line" />
                      <span className="w-2.5 h-2.5 rounded-full bg-cobalt" />
                      <span className="w-2.5 h-2.5 rounded-full bg-lime" />
                    </span>
                    <span className="flex-1 max-w-xs mx-auto px-3 py-1 rounded-[6px] bg-canvas border border-line text-center truncate">
                      <span className="font-mono text-[11px] text-ink-soft">
                        {featuredProject.urlLabel}
                      </span>
                    </span>
                  </span>

                  <span className="block aspect-[16/10] w-full bg-canvas overflow-hidden">
                    <span className="flex h-full w-full items-center justify-center transition-transform duration-300 ease-out group-hover:scale-[1.02]">
                      <ProjectVisual project={featuredProject} />
                    </span>
                  </span>
                </button>
              </div>
            </article>
          )}

          {/* 3-Column Grid for Remaining Projects */}
          <div className="reveal-stagger grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {gridProjects.map((project) => (
              <article
                key={project.id}
                className="reveal-card rounded-[22px] bg-surface border border-line shadow-card-float p-5 sm:p-6 flex flex-col justify-between gap-5 transition-all duration-200 hover:-translate-y-1 hover:border-cobalt/50"
              >
                <div className="flex flex-col gap-4">
                  <button
                    type="button"
                    data-cursor="view"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Abrir detalhes do projeto ${project.title}`}
                    className="group w-full text-left rounded-[14px] bg-canvas border border-line overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                  >
                    <span className="flex items-center justify-between gap-3 px-3 py-2 bg-canvas border-b border-line">
                      <span className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="w-2 h-2 rounded-full bg-line" />
                        <span className="w-2 h-2 rounded-full bg-cobalt" />
                        <span className="w-2 h-2 rounded-full bg-lime" />
                      </span>
                      <span className="flex-1 max-w-[200px] mx-auto px-2 py-0.5 rounded-[5px] bg-surface border border-line text-center truncate">
                        <span className="font-mono text-[10px] text-ink-soft">
                          {project.urlLabel}
                        </span>
                      </span>
                    </span>

                    <span className="block aspect-[16/10] w-full bg-canvas overflow-hidden">
                      <span className="flex h-full w-full items-center justify-center transition-transform duration-300 ease-out group-hover:scale-[1.03]">
                        <ProjectVisual project={project} />
                      </span>
                    </span>
                  </button>

                  <div className="flex flex-col gap-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-[6px] bg-cobalt-tint font-mono text-[11px] font-medium text-cobalt uppercase tracking-wide">
                        {project.category}
                      </span>
                      <span className="font-mono text-[10.5px] text-ink-soft">
                        {project.role}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-[24px] sm:text-[26px] leading-[1.12] tracking-[-0.02em] text-ink">
                      {project.title}
                    </h3>

                    <p className="font-body text-[14.5px] leading-[1.55] text-ink-soft text-pretty line-clamp-3">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-4 pt-3.5 border-t border-line">
                  <ul
                    aria-label={`Tecnologias utilizadas em ${project.title}`}
                    className="flex flex-wrap gap-1.5"
                  >
                    {project.technologies.slice(0, 4).map((tech) => (
                      <li
                        key={tech}
                        className="px-2 py-0.5 rounded-[6px] bg-cobalt-tint text-cobalt font-mono text-[10.5px] font-medium"
                      >
                        {tech}
                      </li>
                    ))}
                    {project.technologies.length > 4 && (
                      <li className="px-2 py-0.5 rounded-[6px] bg-canvas-alt text-ink-soft font-mono text-[10.5px] font-medium">
                        +{project.technologies.length - 4}
                      </li>
                    )}
                  </ul>

                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="group inline-flex items-center gap-1.5 font-display text-[14px] font-bold text-cobalt hover:text-ink transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt rounded-[6px] px-1 py-0.5"
                    >
                      <span>Ver detalhes</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[12px] font-medium text-ink-soft hover:text-cobalt transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt rounded-[6px] px-1.5 py-0.5"
                      >
                        <span>Site ao vivo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Case Study Detail Modal */}
      {selectedProject &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 bg-ink/70 backdrop-blur-xs"
            onClick={() => setSelectedProject(null)}
          >
          <div
            ref={modalRef}
            tabIndex={-1}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[24px] bg-surface border border-line shadow-editorial p-6 sm:p-8 flex flex-col gap-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
              <div className="flex flex-col gap-1">
                <Eyebrow>
                  {selectedProject.category} · {selectedProject.role}
                </Eyebrow>
                <h3
                  id="project-modal-title"
                  className="font-display font-bold text-[28px] sm:text-[36px] leading-[1.1] text-ink"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                ref={modalCloseButtonRef}
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Fechar detalhes do projeto"
                className="w-11 h-11 rounded-[8px] bg-canvas-alt text-ink hover:bg-lime hover:text-on-lime flex items-center justify-center transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="aspect-[16/10] w-full rounded-[16px] border border-line bg-canvas flex items-center justify-center overflow-hidden">
              <ProjectVisual project={selectedProject} />
            </div>

            <p className="font-body text-[16px] leading-[1.65] text-ink-soft">
              {selectedProject.fullSummary}
            </p>

            <div className="flex flex-col gap-2.5">
              <h4 className="font-display font-bold text-[18px] text-ink">
                Destaques da entrega
              </h4>
              <ul className="flex flex-col gap-2">
                {selectedProject.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 font-body text-[16px] text-ink-soft"
                  >
                    <span
                      className="w-2 h-2 rounded-full bg-cobalt mt-2.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-line">
              <ul className="flex flex-wrap gap-2">
                {selectedProject.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="px-3 py-1 rounded-[8px] bg-cobalt-tint text-cobalt font-mono text-[12px] font-medium"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[8px] border border-line bg-canvas text-ink font-display text-[15px] font-semibold hover:border-cobalt hover:text-cobalt transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                  >
                    <span>Visitar site</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}

                <a
                  href="#contato"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-[8px] bg-lime text-on-lime font-display text-[15px] font-bold hover:bg-cobalt hover:text-on-cobalt transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                >
                  Quero algo parecido
                </a>
              </div>
            </div>
          </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
