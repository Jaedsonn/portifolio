import type { Project } from "@/lib/constants";
import { GithubIcon } from "@/components/brand-icons";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="flex flex-col rounded-lg border border-foreground/10 p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-medium">{project.name}</h3>
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          aria-label={`Repositório de ${project.name} no GitHub`}
          className="shrink-0 text-foreground/50 transition-colors hover:text-foreground"
        >
          <GithubIcon className="h-4 w-4" />
        </a>
      </div>
      <p className="mt-2 flex-1 text-sm text-foreground/70">
        {project.description}
      </p>
      <ul className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <li
            key={tech}
            className="rounded border border-foreground/10 px-2 py-0.5 text-xs text-foreground/60"
          >
            {tech}
          </li>
        ))}
      </ul>
    </div>
  );
}
