import { ArrowLeft, ArrowUpRight, CalendarDays, ExternalLink } from 'lucide-react';
import type { Project } from '../../models/Project';

interface ProjectDetailPageProps {
  project: Project | undefined;
  onBack: () => void;
}

const ProjectDetailPage = ({ project, onBack }: ProjectDetailPageProps) => {
  if (!project) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-zinc-950 px-6 text-white">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-400">
            Project not found
          </p>
          <h1 className="mt-4 text-3xl font-bold">This project is unavailable.</h1>
          <button
            type="button"
            onClick={onBack}
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-zinc-700 px-5 py-3 text-zinc-200 transition-colors hover:border-zinc-500 hover:bg-zinc-900"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to projects
          </button>
        </div>
      </main>
    );
  }

  const gallery = project.gallery?.length ? project.gallery : project.image ? [project.image] : [];
  const role = project.role ?? project.purpose.find((item) => item.toLowerCase().includes('developer')) ?? project.purpose[0];
  const projectYear = project.projectYear ?? project.createdAt.getFullYear();
  const overview = project.overview ?? project.description;
  const linkLabel = project.linkLabel
    ?? (project.link?.includes('github.com') ? 'View source on GitHub' : 'Open project');

  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-8 text-white sm:px-8 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border border-zinc-800 px-4 py-2 text-sm text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All projects
        </button>

        <header className="mt-12 border-b border-white/10 pb-10">
          <div className="flex flex-wrap gap-2">
            {project.purpose.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-zinc-700 px-3 py-1 text-xs capitalize text-zinc-300"
              >
                {tag}
              </span>
            ))}
          </div>
          <h1 className="mt-5 text-5xl font-bold tracking-tight sm:text-7xl">
            {project.detailTitle ?? project.name}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-400">
            {project.description}
          </p>
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold text-white transition-opacity hover:opacity-85"
              style={{ backgroundColor: project.color }}
            >
              {linkLabel}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </header>

        <section className="grid gap-8 border-b border-white/10 py-10 md:grid-cols-[1fr_2fr]">
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">
            Overview
          </h2>
          <p className="text-base leading-8 text-zinc-300">{overview}</p>
        </section>

        <section className="grid gap-8 border-b border-white/10 py-8 sm:grid-cols-2">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">
              Role
            </h2>
            <p className="mt-3 text-lg font-medium text-zinc-100">{role}</p>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">
              Project Year
            </h2>
            <p className="mt-3 inline-flex items-center gap-2 text-lg font-medium text-zinc-100">
              <CalendarDays className="h-4 w-4 text-zinc-500" aria-hidden="true" />
              {projectYear}
            </p>
          </div>
        </section>

        <section className="grid gap-8 border-b border-white/10 py-10 md:grid-cols-[1fr_2fr]">
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">
            What I Do
          </h2>
          {project.whatIDo?.length ? (
            <ul className="space-y-4">
              {project.whatIDo.map((item) => (
                <li key={item} className="flex gap-3 text-base leading-7 text-zinc-300">
                  <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                  {item}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-base leading-8 text-zinc-300">{project.description}</p>
          )}
        </section>

        {gallery.length > 0 && (
          <section className="border-b border-white/10 py-10">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">
                  Project Images
                </h2>
                <p className="mt-2 text-sm text-zinc-400">A closer look at the project.</p>
              </div>
              <span className="text-sm tabular-nums text-zinc-500">
                {String(gallery.length).padStart(2, '0')} images
              </span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {gallery.map((image, index) => (
                <figure
                  key={image}
                  className="aspect-video overflow-hidden rounded-2xl border border-white/10 bg-zinc-900"
                >
                  <img
                    src={image}
                    alt={`${project.name} screenshot ${index + 1}`}
                    className="h-full w-full object-contain"
                    loading={index === 0 ? 'eager' : 'lazy'}
                  />
                </figure>
              ))}
            </div>
          </section>
        )}

        <section className="py-10">
          <div className="flex items-center gap-3">
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">
              Tech Stack
            </h2>
            <ExternalLink className="h-4 w-4 text-zinc-600" aria-hidden="true" />
          </div>
          {project.techStack.length > 0 ? (
            <div className="mt-5 flex flex-wrap gap-2">
              {project.techStack.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm text-zinc-200"
                >
                  {technology}
                </span>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-zinc-400">Tech stack details coming soon.</p>
          )}
        </section>
      </div>
    </main>
  );
};

export default ProjectDetailPage;
