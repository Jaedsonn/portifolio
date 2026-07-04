import type { Project } from "@/lib/constants";
import { GithubIcon } from "@/components/brand-icons";

/**
 * Larger project card (spec §3 Section 5): the whole card links to the repo.
 * The feature project spans both columns; hover lifts and brightens the card.
 */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <a
      data-reveal
      href={project.github}
      target="_blank"
      rel="noreferrer"
      className={`group flex min-h-[200px] flex-col justify-between rounded-2xl border border-foreground/10 bg-foreground/[0.015] p-[26px] no-underline transition-[background,border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-foreground/[0.24] hover:bg-foreground/[0.045] ${
        project.span === 2 ? "nav:col-span-2" : "nav:col-span-1"
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <h3 className="m-0 text-[19px] font-semibold tracking-[-0.01em]">
            {project.name}
          </h3>
          <GithubIcon className="h-[18px] w-[18px] shrink-0 text-foreground/50" />
        </div>
        <p className="mt-3 max-w-[440px] text-sm leading-[1.55] text-foreground/[0.66]">
          {project.description}
        </p>
      </div>
      <ul className="mt-[22px] flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <li
            key={tech}
            className="rounded-[7px] border border-foreground/[0.12] px-2.5 py-1 font-mono text-[11.5px] text-foreground/60"
          >
            {tech}
          </li>
        ))}
      </ul>
    </a>
  );
}
